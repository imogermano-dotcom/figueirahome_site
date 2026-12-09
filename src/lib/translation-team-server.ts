import "server-only";
import type { TeamMember } from "./team";
import type { StoredTranslation, TranslationLocale } from "./translation-contract";
import { applyTeamTranslation } from "./translation-team";

/** Small per-language dictionaries are loaded only on team/profile pages. */
export async function getLocalizedTeam(members:readonly TeamMember[], locale:TranslationLocale, glossaryVersion:string) {
  try {
    const raw:unknown = locale === "en" ? (await import("@/content/team-translations/en.json")).default : (await import("@/content/team-translations/fr.json")).default;
    if (!raw || typeof raw !== "object" || Array.isArray(raw)) throw new Error("Invalid team dictionary");
    const entries = raw as Record<string,unknown>;
    return await Promise.all(members.map(async (member) => {
      const value = entries[member.id];
      if (!value || typeof value !== "object" || Array.isArray(value)) return { member, translated:false, reviewed:false };
      const candidate = value as Record<string,unknown>;
      if (candidate.locale !== locale || typeof candidate.sourceHash !== "string" || typeof candidate.glossaryVersion !== "string" || typeof candidate.reviewed !== "boolean" || !Array.isArray(candidate.segments)) return { member, translated:false, reviewed:false };
      const result = await applyTeamTranslation(member, locale, glossaryVersion, candidate as StoredTranslation);
      return { ...result, reviewed:result.translated && candidate.reviewed };
    }));
  } catch { return members.map((member) => ({ member, translated:false, reviewed:false })); }
}
