"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Section } from "@/components/shared/Section";
import { Container } from "@/components/shared/Container";
import { GlowDivider } from "@/components/shared/GlowDivider";
import { ServiceCard } from "@/components/shared/ServiceCard";
import { AnimatedHeading } from "@/components/shared/AnimatedHeading";
import { supabase } from "@/lib/supabaseClient";
import { resolveLucideIcon } from "@/lib/lucideIcons";
import type { ServiceRow } from "@/lib/db.types";

const colors = [
  "cyan",
  "gold",
  "rose",
  "lime",
  "purple",
  "mint",
  "sunset",
  "ocean",
  "cobalt",
  "coral",
  "emerald",
  "violet",
] as const;

type ServiceSectionId = "paginas-web" | "streaming" | "antivirus" | "otros-servicios";
const validServiceSections = new Set<ServiceSectionId>([
  "paginas-web",
  "streaming",
  "antivirus",
  "otros-servicios",
]);

const normalizeText = (value: string) =>
  value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();

const containsAny = (source: string, terms: string[]) =>
  terms.some((term) => source.includes(normalizeText(term)));

const webTerms = ["web", "pagina", "página", "landing", "ecommerce", "tienda", "seo"];
const streamingTerms = ["streaming", "iptv", "ott", "tv", "canal", "canales"];
const antivirusTerms = [
  "antivirus",
  "seguridad",
  "ciberseguridad",
  "proteccion",
  "protección",
  "malware",
  "endpoint",
];

const fallbackServices: ServiceRow[] = [
  {
    id: "fallback-1",
    title: "Desarrollo Web Personalizado",
    description: "Creamos sitios web y aplicaciones a medida, robustos y escalables.",
    icon: "Code",
    sort_order: 0,
    is_active: true,
    created_at: new Date().toISOString(),
  },
  {
    id: "fallback-2",
    title: "Consultoría UX/UI",
    description: "Diseñamos experiencias de usuario intuitivas y atractivas.",
    icon: "Lightbulb",
    sort_order: 1,
    is_active: true,
    created_at: new Date().toISOString(),
  },
  {
    id: "fallback-3",
    title: "Marketing Digital",
    description: "Impulsamos tu presencia online con estrategias SEO y SEM.",
    icon: "LineChart",
    sort_order: 2,
    is_active: true,
    created_at: new Date().toISOString(),
  },
  {
    id: "fallback-4",
    title: "Automatización",
    description: "Optimiza tus operaciones con soluciones de automatización.",
    icon: "Zap",
    sort_order: 3,
    is_active: true,
    created_at: new Date().toISOString(),
  },
  {
    id: "fallback-5",
    title: "Ciberseguridad",
    description: "Protegemos tus activos digitales con soluciones avanzadas.",
    icon: "ShieldCheck",
    sort_order: 4,
    is_active: true,
    created_at: new Date().toISOString(),
  },
  {
    id: "fallback-6",
    title: "Analítica",
    description: "Convertimos datos en decisiones para un crecimiento continuo.",
    icon: "TrendingUp",
    sort_order: 5,
    is_active: true,
    created_at: new Date().toISOString(),
  },
];

export default function ServiciosPage() {
  const [servicesData, setServicesData] = useState<ServiceRow[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      const { data } = await supabase
        .from("services")
        .select("*")
        .eq("is_active", true)
        .order("sort_order", { ascending: true })
        .order("created_at", { ascending: false });

      setServicesData((data ?? []) as ServiceRow[]);
      setIsLoading(false);
    };

    void load();
  }, []);

  const displayServices = isLoading
    ? []
    : servicesData.length > 0
      ? servicesData
      : fallbackServices;

  const preparedServices = displayServices.map((service, index) => {
    const searchableText = normalizeText(`${service.title} ${service.description}`);
    const explicitSection =
      service.service_section && validServiceSections.has(service.service_section)
        ? service.service_section
        : null;

    return {
      id: service.id,
      title: service.title,
      description: service.description,
      icon: resolveLucideIcon(service.icon),
      color: colors[index % colors.length],
      searchableText,
      explicitSection,
    };
  });

  const getPricingHref = (service: (typeof preparedServices)[number]) => {
    if (service.explicitSection === "paginas-web") {
      return "/precios#paginas-web";
    }
    if (service.explicitSection === "streaming") {
      return "/precios#streaming";
    }
    if (service.explicitSection === "antivirus") {
      return "/precios#antivirus";
    }
    if (service.explicitSection === "otros-servicios") {
      return "/precios#otros-planes";
    }

    if (containsAny(service.searchableText, streamingTerms)) {
      return "/precios#streaming";
    }
    if (containsAny(service.searchableText, antivirusTerms)) {
      return "/precios#antivirus";
    }
    if (containsAny(service.searchableText, webTerms)) {
      return "/precios#paginas-web";
    }

    return "/precios#otros-planes";
  };

  return (
    <>
      <Section className="py-16 md:py-24">
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute left-1/2 top-20 h-64 w-[36rem] -translate-x-1/2 rounded-full bg-primary/10 blur-3xl" />
          <div className="absolute right-[-8rem] top-1/3 h-64 w-64 rounded-full bg-secondary/10 blur-3xl" />
          <div className="absolute left-[-8rem] bottom-8 h-64 w-64 rounded-full bg-accent/10 blur-3xl" />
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
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 z-0 flex items-end justify-start pb-4 pl-0 md:pb-6 md:pl-4"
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
            title="Nuestros Servicios"
            subtitle="Impulsamos tu éxito digital con soluciones innovadoras."
          />
          {isLoading && <p className="mb-6 text-sm text-foreground/70">Cargando servicios...</p>}
          <div className="mt-8 grid grid-cols-1 gap-6 text-left md:grid-cols-2 md:gap-8 lg:grid-cols-4">
            {preparedServices.map((service, index) => (
              <ServiceCard
                key={service.id}
                title={service.title}
                description={service.description}
                icon={service.icon}
                delay={index * 0.1}
                color={service.color}
                href={getPricingHref(service)}
              />
            ))}
          </div>
        </Container>
      </Section>
      <GlowDivider color="purple" />
    </>
  );
}
