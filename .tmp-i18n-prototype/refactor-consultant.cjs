// One-off prototype refactor; abort on unexpected source structure.
const fs = require('node:fs');
const path = 'src/app/(pt)/consultores/[slug]/page.tsx';
const content = fs.readFileSync(path, 'utf8').replace(/\r\n/g, '\n');
const marker = 'export default async function ConsultantPage({ params }: { params: Promise<{ slug: string }> }) {';
if (content.split(marker).length !== 2 || fs.existsSync('src/components/consultant-page-content.tsx')) throw new Error('Unexpected consultant source');
const helper = content.slice(content.indexOf('function getMember('), content.indexOf('export async function generateMetadata'));
const metadata = content.slice(content.indexOf('export async function generateMetadata'), content.indexOf(marker));
const imports = content.slice(0, content.indexOf('function getMember(')).replace(/import type \{ Metadata \} from "next";\r?\n/, '');
let component = content.slice(content.indexOf(marker)).replace(marker, 'export async function ConsultantPageContent({ params, locale = "pt" }: { params: Promise<{ slug: string }>; locale?: "pt" | "en" | "fr" }) {\n  const prefix = locale === "pt" ? "" : `/${locale}`;');
component = component.replace('  const member = getMember((await params).slug);\n  if (!member) notFound();', '  const original = getMember((await params).slug);\n  if (!original) notFound();\n  const localized = locale === "pt" ? { member:original, translated:false } : (await getLocalizedTeam([original], locale, "v1"))[0];\n  const { member, translated } = localized;');
component = component.replace('  const directContact =', '  const localizedProperties = locale === "pt" ? properties.map((property) => ({ property, translated:false })) : (await getLocalizedProperties(properties, locale, "v1")).filter((item) => item !== null);\n  const directContact =');
component = component.replace(' : "/contacto";', ' : `${prefix}/contacto`;')
  .replace('href="/quem-somos#equipa"', 'href={`${prefix}/quem-somos#equipa`}')
  .replace('href="/imoveis"', 'href={`${prefix}/imoveis`}')
  .replace('translate="no">{member.role}', 'lang={translated ? (locale === "en" ? "en-GB" : "fr-FR") : "pt-PT"}>{member.role}')
  .replace('{profileBio.map((paragraph) => <p key={paragraph}>', '{profileBio.map((paragraph) => <p lang={translated ? (locale === "en" ? "en-GB" : "fr-FR") : "pt-PT"} key={paragraph}>')
  .replace('{properties.map((property) => <PropertyCard key={property.id} property={property} />)}', '{localizedProperties.map((item) => <PropertyCard key={item.property.id} property={item.property} locale={locale} translated={item.translated} />)}');
if (!component.includes('const { member, translated } = localized;') || !component.includes('localizedProperties.map')) throw new Error('Could not adapt consultant content');
fs.writeFileSync('src/components/consultant-page-content.tsx', imports + 'import { getLocalizedTeam } from "@/lib/translation-team-server";\nimport { getLocalizedProperties } from "@/lib/translation-property-server";\n' + helper + component);
fs.writeFileSync(path, 'import type { Metadata } from "next";\nimport { figueiraTeam } from "@/lib/team";\nimport { ConsultantPageContent } from "@/components/consultant-page-content";\n\n' + helper + metadata + 'export default function ConsultantPage({ params }: { params:Promise<{slug:string}> }) { return <ConsultantPageContent params={params} />; }\n');
for (const locale of ['en','fr']) {
  const page = `src/app/${locale}/consultores/[slug]/page.tsx`;
  const original = fs.readFileSync(page, 'utf8');
  fs.writeFileSync(page, original.replace('import PageContent from "../../../(pt)/consultores/[slug]/page";', 'import { ConsultantPageContent } from "@/components/consultant-page-content";').replace('<PageContent params={params} />', `<ConsultantPageContent params={params} locale="${locale}" />`));
}
