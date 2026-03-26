"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Section } from "@/components/shared/Section";
import { Container } from "@/components/shared/Container";
import { GlowDivider } from "@/components/shared/GlowDivider";
import { PortfolioCard } from "@/components/shared/PortfolioCard";
import { AnimatedHeading } from "@/components/shared/AnimatedHeading";
import { supabase } from "@/lib/supabaseClient";
import type { PortfolioRow } from "@/lib/db.types";
import Link from "next/link";

const portfolioColors = ["primary", "secondary", "accent", "purple"] as const;

export default function PortafolioPage() {
  const [portfolioProjects, setPortfolioProjects] = useState<PortfolioRow[]>([]);

  useEffect(() => {
    const load = async () => {
      const { data } = await supabase
        .from("portfolio")
        .select("*")
        .eq("is_active", true)
        .order("sort_order", { ascending: true })
        .order("created_at", { ascending: false });

      setPortfolioProjects((data ?? []) as PortfolioRow[]);
    };

    load();
  }, []);

  const hasProjects = portfolioProjects.length > 0;

  return (
    <>
      <Section className="py-16 md:py-24">
        <div aria-hidden className="neon-haze">
          <div className="absolute left-[-5rem] top-20 h-64 w-64 rounded-full bg-secondary/10 blur-3xl" />
          <div className="absolute bottom-10 right-[-5rem] h-72 w-72 rounded-full bg-primary/10 blur-3xl" />
        </div>
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 z-0 flex items-start justify-end pr-0 pt-6 md:pr-4 md:pt-8"
        >
          <div className="relative -mr-20 h-[12rem] w-[20rem] opacity-[0.16] md:-mr-24 md:h-[18rem] md:w-[30rem]">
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
            title="Nuestro Portafolio"
            subtitle="Descubre los proyectos que hemos transformado con creatividad y tecnología."
          />

          {!hasProjects && (
            <p className="mt-4 text-sm text-foreground/70">
              Aún no hay proyectos activos. Puedes cargarlos desde el panel admin en{" "}
              <Link href="/admin/portfolio" className="text-primary hover:text-accent">
                /admin/portfolio
              </Link>
              .
            </p>
          )}

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8 lg:grid-cols-3 xl:grid-cols-4">
            {portfolioProjects.map((project, index) => (
              <PortfolioCard
                key={project.id}
                project={{
                  title: project.title,
                  description: project.description,
                  image: project.image_url,
                  tags: project.tags,
                  link: project.project_url || "#",
                }}
                delay={index * 0.1}
                color={portfolioColors[index % portfolioColors.length]}
              />
            ))}
          </div>
        </Container>
      </Section>
      <GlowDivider color="primary" />
    </>
  );
}
