// URLs sem rota (há mais de um root layout a partir da fatia 1): mesmo documento e conteúdo do 404 português.
import type { Metadata } from "next";
import RootLayout, { metadata as rootMetadata } from "./(pt)/layout";
import NotFound from "./(pt)/not-found";

// Título sem template, como no 404 atual.
export const metadata: Metadata = { ...rootMetadata, title: "Figueira Home - Imobiliária na Figueira da Foz" };

export default function GlobalNotFound() {
  return (
    <RootLayout>
      <NotFound />
    </RootLayout>
  );
}
