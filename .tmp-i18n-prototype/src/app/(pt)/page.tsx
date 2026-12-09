import type { Metadata } from "next";
import HomePage from "@/components/home-page-content";

export const metadata: Metadata = { alternates: { canonical: "/" } };
export default function Page() { return <HomePage />; }
