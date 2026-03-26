"use client";

import React from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/shared/Container";
import { Section } from "@/components/shared/Section";
import { TypingText } from "@/components/shared/TypingText";
import Link from "next/link";
import Image from "next/image";

const Hero = () => {
  const { scrollY } = useScroll();
  const backgroundOffsetY = useTransform(scrollY, [0, 500], [0, 60]);
  const contentOffsetY = useTransform(scrollY, [0, 500], [0, -20]);

  return (
    <Section className="relative min-h-[calc(100vh-5rem)] flex items-center justify-center text-center overflow-hidden">
      <motion.div
        className="absolute inset-0 z-0 opacity-20"
        style={{
          y: backgroundOffsetY,
          background:
            "radial-gradient(circle at center, var(--primary), transparent 50%), radial-gradient(circle at top left, var(--secondary), transparent 50%), radial-gradient(circle at bottom right, var(--accent), transparent 50%)",
        }}
      />

      <motion.div
        className="pointer-events-none absolute -left-24 top-20 h-64 w-64 rounded-full bg-primary/10 blur-3xl"
        style={{ y: backgroundOffsetY }}
      />
      <motion.div
        className="pointer-events-none absolute -right-20 bottom-16 h-72 w-72 rounded-full bg-secondary/10 blur-3xl"
        style={{ y: backgroundOffsetY }}
      />

      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-[1] flex items-start justify-center pt-3 md:pt-5"
        style={{ y: backgroundOffsetY }}
      >
        <div className="relative h-[18rem] w-[32rem] opacity-100 md:h-[28rem] md:w-[52rem]">
          <Image
            src="/images/logo1.svg"
            alt=""
            fill
            sizes="(max-width: 768px) 32rem, 52rem"
            className="object-contain [filter:drop-shadow(0_0_38px_rgba(0,240,255,0.34))]"
            priority
          />
        </div>
      </motion.div>

      <motion.div className="relative z-10 w-full" style={{ y: contentOffsetY }}>
        <Container className="pb-16 pt-56 md:pb-16 md:pt-72">
          <motion.h1
            className="text-5xl md:text-7xl font-bold tracking-tight text-foreground drop-shadow-lg"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Soluciones Digitales de <span className="text-primary">Vanguardia</span>
          </motion.h1>
          <motion.p
            className="mt-6 text-xl md:text-2xl text-foreground/80 max-w-3xl mx-auto"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Creamos experiencias digitales impactantes que transforman tu visión en realidad.
          </motion.p>
          <motion.p
            className="mt-4 text-base md:text-lg text-foreground/70"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.55 }}
          >
            <TypingText
              phrases={[
                "Sitios web de alto impacto",
                "Experiencias UX/UI modernas",
                "Automatizaciones inteligentes",
              ]}
            />
          </motion.p>
          <motion.div
            className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="border-primary bg-transparent px-8 py-3 text-lg font-semibold text-primary shadow-neon-cyan/25 transition-all duration-300 hover:bg-primary hover:text-background"
              >
                <Link href="/contacto">Solicitar propuesta</Link>
              </Button>
            </motion.div>
            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="border-secondary bg-transparent px-8 py-3 text-lg font-semibold text-secondary shadow-neon-magenta/25 transition-all duration-300 hover:bg-secondary hover:text-background"
              >
                <Link href="/portafolio">Ver portafolio</Link>
              </Button>
            </motion.div>
          </motion.div>
        </Container>
      </motion.div>
    </Section>
  );
};

export { Hero };
