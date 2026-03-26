import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Contacto | BaOgsystems",
  description:
    "Contáctanos para solicitar una propuesta de desarrollo web, automatización y soluciones digitales.",
  alternates: {
    canonical: "/contacto",
  },
};

export default function ContactoLayout({ children }: { children: ReactNode }) {
  return children;
}
