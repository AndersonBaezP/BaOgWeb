import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Servicios | BaOgsystems",
  description:
    "Explora nuestros servicios de desarrollo web, UX/UI, automatización, marketing digital y ciberseguridad.",
  alternates: {
    canonical: "/servicios",
  },
};

export default function ServiciosLayout({ children }: { children: ReactNode }) {
  return children;
}
