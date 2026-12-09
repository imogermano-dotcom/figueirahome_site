/** Minimal public fields needed to reproduce the catalogue's source text. */
export type PublicPropertyTextRow = {
  natureza: string | null;
  quartos: number | null;
  zona: string | null;
  freguesia: string | null;
  concelho: string | null;
  titulo: string | null;
  descricao: string | null;
};

export function propertyPublicText(row: PublicPropertyTextRow) {
  const natureza = row.natureza || "Imóvel";
  const type = row.quartos && /apartamento|moradia|andar/i.test(natureza) ? `${natureza} T${row.quartos}` : natureza;
  const location = [row.zona, row.freguesia, row.concelho].filter(Boolean).join(" - ") || "Figueira da Foz";
  const title = row.titulo?.trim() || `${type} em ${location}`;
  const description = row.descricao?.trim() || `${type} localizado em ${location}.`;
  return { type, location, title, description };
}
