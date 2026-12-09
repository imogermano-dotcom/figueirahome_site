import type { ReactNode } from "react";
import type { LegalParagraph, LegalPart } from "@/lib/translation-legal-generator";

// Text nodes are escaped by React; attributes come from the trusted source.
function renderParts(parts: LegalPart[]): ReactNode[] {
  return parts.map((part, index) => {
    if (part.kind === "text") return part.text;
    const children = renderParts(part.children);
    if (part.element.tag === "strong") return <strong key={index}>{children}</strong>;
    const { href, target, rel } = part.element.attrs;
    return <a key={index} href={href} target={target} rel={rel}>{children}</a>;
  });
}

export function LegalTranslatedContent({ paragraphs }: { paragraphs: LegalParagraph[] }) {
  return <>{paragraphs.map(({ tag, parts }, index) => {
    const children = renderParts(parts);
    if (tag === "h1") return <h1 key={index}>{children}</h1>;
    if (tag === "h2") return <h2 key={index}>{children}</h2>;
    return <p key={index}>{children}</p>;
  })}</>;
}
