"use client";

import Image from "next/image";
import { Section } from "@/components/shared/Section";
import { Container } from "@/components/shared/Container";
import { GlowDivider } from "@/components/shared/GlowDivider";
import { ContactForm } from "@/components/shared/ContactForm";
import { AnimatedHeading } from "@/components/shared/AnimatedHeading";
import { motion } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { FaWhatsapp } from "react-icons/fa";

export default function ContactoPage() {
  const whatsappPhone = process.env.NEXT_PUBLIC_WHATSAPP_PHONE ?? "";
  const whatsappMessage = encodeURIComponent(
    "Hola BaOgsystems, me gustaría solicitar una propuesta para mi proyecto."
  );
  const whatsappLink = `https://wa.me/${whatsappPhone}?text=${whatsappMessage}`;

  return (
    <>
      <Section className="py-16 md:py-24">
        <div aria-hidden className="neon-haze">
          <div className="absolute left-8 top-16 h-56 w-56 rounded-full bg-primary/10 blur-3xl" />
          <div className="absolute bottom-8 right-10 h-56 w-56 rounded-full bg-secondary/10 blur-3xl" />
        </div>
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 z-0 flex items-start justify-start pl-0 pt-6 md:pl-4 md:pt-8"
        >
          <div className="relative -ml-20 h-[12rem] w-[20rem] opacity-[0.16] md:-ml-24 md:h-[18rem] md:w-[30rem]">
            <Image
              src="/images/logo1.svg"
              alt=""
              fill
              sizes="(max-width: 768px) 20rem, 30rem"
              className="object-contain [filter:drop-shadow(0_0_20px_rgba(0,240,255,0.2))]"
            />
          </div>
        </div>
        <Container className="relative z-10 text-center">
          <AnimatedHeading
            title="Contáctanos"
            subtitle="¿Listo para llevar tu proyecto al siguiente nivel? Envíanos un mensaje."
          />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mt-12">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <ContactForm />
            </motion.div>
            <motion.div
              className="neon-surface neon-surface-magenta flex flex-col items-center justify-center rounded-2xl p-6"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
            >
              <h3 className="text-3xl font-bold text-secondary mb-6">¿Prefieres WhatsApp?</h3>
              <p className="text-lg text-foreground/70 mb-8">
                Haz clic abajo para iniciar una conversación directa.
              </p>
              <Button
                asChild
                size="lg"
                className="bg-accent text-accent-foreground shadow-neon-green hover:bg-accent/90"
              >
                <Link href={whatsappLink} target="_blank">
                  <FaWhatsapp className="mr-3 h-6 w-6" /> Chatear por WhatsApp
                </Link>
              </Button>
            </motion.div>
          </div>
        </Container>
      </Section>
      <GlowDivider color="primary" />
    </>
  );
}
