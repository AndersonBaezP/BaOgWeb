import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Precios | BaOgsystems",
  description:
    "Conoce nuestros planes y ofertas en desarrollo web, servicios digitales y soporte técnico.",
  alternates: {
    canonical: "/precios",
  },
};

export default function PreciosLayout({ children }: { children: ReactNode }) {
  return children;
}
