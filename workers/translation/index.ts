import type { SupabaseClient } from "@supabase/supabase-js";
import { propertyPublicText, type PublicPropertyTextRow } from "../../src/lib/property-public-text";
import type { Property } from "../../src/lib/types";
import { propertyTranslationSegments } from "../../src/lib/translation-property";
import { validateTranslationOutput } from "../../src/lib/translation-contract";
import { generatePropertyTranslation } from "../../src/lib/translation-property-generator";
import { savePropertyTranslation } from "../../src/lib/translation-property-save";
import { runPropertyTranslationPass, type PropertyTranslationTask } from "../../src/lib/translation-property-runner";

type Env = { SUPABASE_URL: string; SUPABASE_SERVICE_ROLE_KEY: string; ANTHROPIC_API_KEY: string; TRANSLATION_GLOSSARY_VERSION: string };
type Row = PublicPropertyTextRow & { imovel_ref: string | null; publicado: boolean | null; disponibilidade: string | null; venda_preco: number | string | null; arrendamento_preco: number | string | null };
type Lease = { token: string; cursor_value: string | null };
const columns = "imovel_ref,publicado,disponibilidade,natureza,quartos,zona,freguesia,concelho,titulo,descricao,venda_preco,arrendamento_preco";

/** Dedicated backend REST client: service key is sent only as apikey. */
class TranslationDatabase {
  private origin: string;
  constructor(url: string, private key: string) {
    const parsed = new URL(url);
    if (parsed.protocol !== "https:" || parsed.username || parsed.password || !key.startsWith("sb_secret_")) throw new Error("Invalid translation database configuration");
    this.origin = parsed.origin;
  }
  private async request(path: string, options: RequestInit = {}): Promise<unknown> {
    const response = await fetch(`${this.origin}/rest/v1/${path}`, {
      ...options,
      headers: { apikey: this.key, "content-type": "application/json", ...options.headers },
      signal: AbortSignal.timeout(20_000),
    });
    if (!response.ok) throw new Error("Translation database request failed");
    if (response.status === 204) return null;
    const body = await response.text();
    return body ? JSON.parse(body) : null;
  }
  async rpc(name: string, params: Record<string, unknown>) {
    try { return { data: await this.request(`rpc/${name}`, { method: "POST", body: JSON.stringify(params) }), error: null }; }
    catch { return { data: null, error: { message: "Database RPC failed" } }; }
  }
  async rows(table: string, params: URLSearchParams): Promise<unknown[]> {
    const result = await this.request(`${table}?${params.toString()}`);
    if (!Array.isArray(result)) throw new Error("Invalid database result");
    return result;
  }
  from(table: string) {
    if (table !== "property_translations" && table !== "property_translation_progress") throw new Error("Invalid table");
    return { upsert: async (row: unknown, options: { onConflict: string }) => {
      try {
        const query = new URLSearchParams({ on_conflict: options.onConflict });
        await this.request(`${table}?${query}`, { method: "POST", headers: { Prefer: "resolution=merge-duplicates,return=minimal" }, body: JSON.stringify(row) });
        return { error: null };
      } catch { return { error: { message: "Database write failed" } }; }
    } };
  }
  async deleteProgress(task: Pick<PropertyTranslationTask, "property" | "locale" | "sourceHash">, version: string) {
    const query = new URLSearchParams({ property_ref:`eq.${task.property.id}`, locale:`eq.${task.locale}`, source_hash:`eq.${task.sourceHash}`, glossary_version:`eq.${version}`, scope:"eq.production" });
    await this.request(`property_translation_progress?${query}`, { method:"DELETE", headers:{ Prefer:"return=minimal" } });
  }
}

function sourceRow(input: unknown): Row {
  if (!input || typeof input !== "object" || Array.isArray(input)) throw new Error("Invalid property source");
  const row = input as Record<string, unknown>;
  for (const field of ["imovel_ref", "disponibilidade", "natureza", "zona", "freguesia", "concelho", "titulo", "descricao"]) {
    if (row[field] !== null && typeof row[field] !== "string") throw new Error("Invalid property source");
  }
  if (row.publicado !== null && typeof row.publicado !== "boolean") throw new Error("Invalid property source");
  if (row.quartos !== null && (typeof row.quartos !== "number" || !Number.isFinite(row.quartos))) throw new Error("Invalid property source");
  for (const field of ["venda_preco", "arrendamento_preco"]) {
    if (row[field] !== null && (typeof row[field] !== "number" && typeof row[field] !== "string" || !Number.isFinite(Number(row[field])))) throw new Error("Invalid property source");
  }
  return row as Row;
}

function publicProperty(row: Row): Property | null {
  const ref = typeof row.imovel_ref === "string" ? row.imovel_ref.trim() : "";
  const rent = Number(row.arrendamento_preco) || 0;
  const sale = Number(row.venda_preco) || 0;
  const price = rent > 0 && !(sale > 0) ? Number(row.arrendamento_preco || 0) : Number(row.venda_preco || row.arrendamento_preco || 0);
  if (!ref || row.publicado !== true || row.disponibilidade !== "Disponível" || price <= 0) return null;
  const text = propertyPublicText(row);
  // Only fields required by the processor; never send contact data to the model.
  return { id: ref, title: text.title, description: text.description, published: true } as Property;
}

async function publicRows(db: TranslationDatabase, ref?: string): Promise<Property[]> {
  const query = new URLSearchParams({ select: columns, publicado: "eq.true", disponibilidade: "eq.Disponível", limit: "501" });
  if (ref) query.set("imovel_ref", `eq.${ref}`); else query.set("order", "data_criacao.desc");
  const rows = await db.rows("imoveis", query);
  // The site currently limits its catalogue to 500. Stop rather than silently
  // ignore the remainder if the source grows beyond that limit.
  if (rows.length > 500) throw new Error("Catalogue exceeds processing limit");
  return rows.map((row) => publicProperty(sourceRow(row))).filter((row): row is Property => row !== null);
}

async function currentKeys(db: TranslationDatabase, tasks: readonly PropertyTranslationTask[], version: string): Promise<Set<string>> {
  const current = new Set<string>();
  const byKey = new Map(tasks.map((task) => [task.key, task]));
  const response = await db.rpc("find_property_translations", { p_glossary_version:version, p_keys:tasks.map((task) => ({ property_ref:task.property.id, locale:task.locale, source_hash:task.sourceHash })) });
  if (response.error || !Array.isArray(response.data) || response.data.length > tasks.length) throw new Error("Translation lookup failed");
  for (const row of response.data) {
    if (row && typeof row === "object" && "property_ref" in row && "source_hash" in row && "locale" in row && "segments" in row) {
      const key = JSON.stringify([row.property_ref, row.source_hash, row.locale]);
      const task = byKey.get(key);
      if (task && validateTranslationOutput(propertyTranslationSegments(task.property), row.segments, "end_turn")) current.add(key);
    }
  }
  return current;
}

async function progressSegments(db: TranslationDatabase, task: PropertyTranslationTask, version: string): Promise<unknown[]> {
  const query = new URLSearchParams({ select:"segments", property_ref:`eq.${task.property.id}`, locale:`eq.${task.locale}`, source_hash:`eq.${task.sourceHash}`, glossary_version:`eq.${version}`, scope:"eq.production", limit:"2" });
  const rows = await db.rows("property_translation_progress", query);
  if (rows.length === 0) return [];
  if (rows.length !== 1 || !rows[0] || typeof rows[0] !== "object" || !("segments" in rows[0]) || !Array.isArray(rows[0].segments)) throw new Error("Invalid property progress");
  return rows[0].segments;
}

export async function runScheduledTranslation(env: Env): Promise<void> {
  if (!env.TRANSLATION_GLOSSARY_VERSION?.trim() || !env.ANTHROPIC_API_KEY) throw new Error("Translation configuration unavailable");
  const db = new TranslationDatabase(env.SUPABASE_URL, env.SUPABASE_SERVICE_ROLE_KEY);
  const claimed = await db.rpc("claim_translation_job", {});
  if (claimed.error || !Array.isArray(claimed.data)) throw new Error("Translation job claim failed");
  if (!claimed.data.length) return;
  const lease = claimed.data[0] as Lease;
  if (!lease || typeof lease.token !== "string" || !(lease.cursor_value === null || typeof lease.cursor_value === "string")) throw new Error("Invalid translation job claim");
  let cursor = lease.cursor_value;
  try {
    const properties = await publicRows(db);
    const result = await runPropertyTranslationPass(properties, env.TRANSLATION_GLOSSARY_VERSION, cursor, 2, {
      loadCurrent: (tasks, version) => currentKeys(db, tasks, version),
      generate: async (task, version) => {
        const previous = await progressSegments(db, task, version);
        return generatePropertyTranslation(db, "production", task.locale, version, task.property, env.ANTHROPIC_API_KEY, {
          sourceHash:task.sourceHash, locale:task.locale, scope:"production", glossaryVersion:version,
          segments:previous as { id:string; text:string }[], maxBatches:2,
          onProgress:async (segments) => {
            const result = await db.from("property_translation_progress").upsert({ property_ref:task.property.id, locale:task.locale, scope:"production", source_hash:task.sourceHash, glossary_version:version, segments, updated_at:new Date().toISOString() }, { onConflict:"property_ref,locale,source_hash,glossary_version" });
            if (result.error) throw new Error("Could not save property progress");
          },
        });
      },
      save: async (candidate) => {
        const result = await savePropertyTranslation(db as unknown as SupabaseClient, candidate, (ref) => publicRows(db, ref));
        if (result !== "stale") {
          try { await db.deleteProgress({ property:{ id:candidate.propertyRef } as Property, locale:candidate.locale, sourceHash:candidate.sourceHash }, candidate.glossaryVersion); }
          catch { console.warn("Property progress cleanup failed"); }
        }
        return result;
      },
    });
    cursor = result.nextCursor;
    console.info("Translation pass", { attempted: result.attempted, saved: result.saved, review: result.review, partial: result.partial, stale: result.stale, failed: result.failed, invalid: result.invalid, budgetUnavailable: result.budgetUnavailable });
  } finally {
    const finished = await db.rpc("finish_translation_job", { p_token: lease.token, p_cursor: cursor });
    if (finished.error || finished.data !== true) throw new Error("Translation job finish failed");
  }
}

// No HTTP handler or public endpoint. Deployment and cron activation require review.
const worker = { scheduled(_controller: unknown, env: Env, ctx: { waitUntil(promise: Promise<unknown>): void }) { ctx.waitUntil(runScheduledTranslation(env)); } };
export default worker;
