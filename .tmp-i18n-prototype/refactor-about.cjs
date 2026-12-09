// One-off prototype refactor; abort if the expected source changes.
const fs = require('node:fs');
const path = 'src/app/(pt)/quem-somos/page.tsx';
const content = fs.readFileSync(path, 'utf8');
const marker = 'export default function AboutPage() {';
if (content.split(marker).length !== 2 || fs.existsSync('src/components/about-page-content.tsx')) throw new Error('Unexpected about source');
const imports = content.slice(0, content.indexOf('export const metadata')).replace(/import type \{ Metadata \} from "next";\r?\n/, '');
const principlesStart = content.indexOf('const principles =');
const principles = content.slice(principlesStart, content.indexOf(marker));
let component = content.slice(content.indexOf(marker)).replace(marker, 'export async function AboutPageContent({ locale = "pt" }: { locale?: "pt" | "en" | "fr" }) {\n  const localizedTeam = locale === "pt" ? figueiraTeam.map((member) => ({ member, translated:false })) : await getLocalizedTeam(figueiraTeam, locale, "v1");\n  const prefix = locale === "pt" ? "" : `/${locale}`;');
component = component.replace('{figueiraTeam.map((member) => (', '{localizedTeam.map(({ member, translated }) => (')
  .replace('href={`/consultores/${member.id}`}', 'href={`${prefix}/consultores/${member.id}`}')
  .replaceAll('href="/contacto"', 'href={`${prefix}/contacto`}')
  .replace('translate="no">{member.role}', 'lang={translated ? (locale === "en" ? "en-GB" : "fr-FR") : "pt-PT"}>{member.role}')
  .replace('>{member.bio}</p>', ' lang={translated ? (locale === "en" ? "en-GB" : "fr-FR") : "pt-PT"}>{member.bio}</p>');
if (!component.includes('localizedTeam.map') || component.includes('{figueiraTeam.map((member) => (')) throw new Error('Could not adapt team section');
fs.writeFileSync('src/components/about-page-content.tsx', imports + 'import { getLocalizedTeam } from "@/lib/translation-team-server";\n' + principles + component);
const metadata = content.slice(content.indexOf('export const metadata'), principlesStart);
fs.writeFileSync(path, 'import type { Metadata } from "next";\nimport { AboutPageContent } from "@/components/about-page-content";\n\n' + metadata + 'export default function AboutPage() { return <AboutPageContent />; }\n');
for (const locale of ['en','fr']) {
  const page = `src/app/${locale}/quem-somos/page.tsx`;
  const original = fs.readFileSync(page, 'utf8');
  fs.writeFileSync(page, original.replace('import PageContent from "../../(pt)/quem-somos/page";', 'import { AboutPageContent } from "@/components/about-page-content";').replace('<PageContent />', `<AboutPageContent locale="${locale}" />`));
}
