import type { Metadata } from "next";
import ServicosPage from "@/components/servicos/page-content";

export const metadata: Metadata = {
  title: "Quero Vender",
  description: "Figueira Home · AMI 7968 · Desde 2009. Pré-venda nas redes sociais com minifilmes e IA: 97% do valor pedido obtido e imóveis vendidos sem chegarem aos portais.",
  alternates: { canonical: "/servicos" }
};

export default function Page() { return <ServicosPage />; }
