import { Section } from "@/components/shared/Section";
import { Container } from "@/components/shared/Container";
import { GlowDivider } from "@/components/shared/GlowDivider";
import { FAQItem } from "@/components/shared/FAQItem";
import { AnimatedHeading } from "@/components/shared/AnimatedHeading";
import type { Metadata } from "next";
import fs from "fs";
import path from "path";

export const metadata: Metadata = {
  title: "FAQ | BaOgsystems",
  description:
    "Respuestas rápidas a preguntas frecuentes sobre nuestros servicios, procesos y soporte.",
  alternates: {
    canonical: "/faq",
  },
};

interface FAQ {
  question: string;
  answer: string;
}

async function getFaqs(): Promise<FAQ[]> {
  const filePath = path.join(process.cwd(), "content", "data", "faq.json");
  const fileContents = await fs.promises.readFile(filePath, "utf8");
  return JSON.parse(fileContents);
}

export default async function FAQPage() {
  const faqs = await getFaqs();

  return (
    <>
      <Section className="py-16 md:py-24">
        <div aria-hidden className="neon-haze">
          <div className="absolute left-1/2 top-10 h-64 w-[30rem] -translate-x-1/2 rounded-full bg-primary/10 blur-3xl" />
          <div className="absolute bottom-10 left-8 h-56 w-56 rounded-full bg-accent/10 blur-3xl" />
        </div>
        <Container className="text-center">
          <AnimatedHeading
            title="Preguntas Frecuentes"
            subtitle="Resolvemos tus dudas sobre nuestros servicios."
          />
          <div className="mx-auto mt-12 max-w-3xl space-y-6">
            {faqs.map((faq, index) => (
              <FAQItem key={index} question={faq.question} answer={faq.answer} index={index} />
            ))}
          </div>
        </Container>
      </Section>
      <GlowDivider color="secondary" />
    </>
  );
}
