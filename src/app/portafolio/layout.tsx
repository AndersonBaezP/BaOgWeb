import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Portafolio | BaOgsystems",
  description:
    "Revisa proyectos y casos reales desarrollados por BaOgsystems para clientes y negocios digitales.",
  alternates: {
    canonical: "/portafolio",
  },
};

export default function PortafolioLayout({ children }: { children: ReactNode }) {
  return children;
}
