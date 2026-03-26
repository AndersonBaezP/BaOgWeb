"use client";

import { useEffect, useState } from "react";
import { Hero } from "@/components/sections/Hero";
import { GlowDivider } from "@/components/shared/GlowDivider";
import { Section } from "@/components/shared/Section";
import { Container } from "@/components/shared/Container";
import {
  motion,
  type Variants,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { supabase } from "@/lib/supabaseClient";
import { resolveLucideIcon } from "@/lib/lucideIcons";
import type { PlanRow, PortfolioRow, ServiceRow } from "@/lib/db.types";

const staggerContainerVariants: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const staggerItemVariants: Variants = {
  hidden: { opacity: 0, y: 22, scale: 0.97 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
  },
};

const fallbackPortfolio: PortfolioRow[] = [
  {
    id: "home-portfolio-fallback-1",
    title: "Proyecto 1",
    description: "Descripción breve del proyecto y tecnologías usadas.",
    image_url: "",
    tags: ["Next.js", "UI/UX"],
    project_url: "https://tu-proyecto-1.com",
    sort_order: 0,
    is_active: true,
    created_at: new Date().toISOString(),
  },
  {
    id: "home-portfolio-fallback-2",
    title: "Proyecto 2",
    description: "Descripción breve del proyecto y tecnologías usadas.",
    image_url: "",
    tags: ["E-commerce", "SEO"],
    project_url: "https://tu-proyecto-2.com",
    sort_order: 1,
    is_active: true,
    created_at: new Date().toISOString(),
  },
  {
    id: "home-portfolio-fallback-3",
    title: "Proyecto 3",
    description: "Descripción breve del proyecto y tecnologías usadas.",
    image_url: "",
    tags: ["Automatización", "Integración"],
    project_url: "https://tu-proyecto-3.com",
    sort_order: 2,
    is_active: true,
    created_at: new Date().toISOString(),
  },
  {
    id: "home-portfolio-fallback-4",
    title: "Proyecto 4",
    description: "Descripción breve del proyecto y tecnologías usadas.",
    image_url: "",
    tags: ["Performance", "Escalabilidad"],
    project_url: "https://tu-proyecto-4.com",
    sort_order: 3,
    is_active: true,
    created_at: new Date().toISOString(),
  },
];

const fallbackServices: ServiceRow[] = [
  {
    id: "home-fallback-1",
    title: "Desarrollo Web",
    description: "Creamos sitios web modernos y escalables.",
    icon: "Code",
    sort_order: 0,
    is_active: true,
    created_at: new Date().toISOString(),
  },
  {
    id: "home-fallback-2",
    title: "Consultoría UX/UI",
    description: "Diseños intuitivos y experiencias de usuario excepcionales.",
    icon: "Lightbulb",
    sort_order: 1,
    is_active: true,
    created_at: new Date().toISOString(),
  },
  {
    id: "home-fallback-3",
    title: "Marketing Digital",
    description: "Estrategias para aumentar tu visibilidad online.",
    icon: "LineChart",
    sort_order: 2,
    is_active: true,
    created_at: new Date().toISOString(),
  },
  {
    id: "home-fallback-4",
    title: "Automatización",
    description: "Optimizamos procesos para ahorrar tiempo y costos.",
    icon: "Zap",
    sort_order: 3,
    is_active: true,
    created_at: new Date().toISOString(),
  },
  {
    id: "home-fallback-5",
    title: "Ciberseguridad",
    description: "Protegemos tus activos digitales y datos sensibles.",
    icon: "ShieldCheck",
    sort_order: 4,
    is_active: true,
    created_at: new Date().toISOString(),
  },
  {
    id: "home-fallback-6",
    title: "Analítica",
    description: "Transformamos datos en decisiones de crecimiento.",
    icon: "TrendingUp",
    sort_order: 5,
    is_active: true,
    created_at: new Date().toISOString(),
  },
];

const rawPhone = process.env.NEXT_PUBLIC_WHATSAPP_PHONE ?? "";
const cleanDisplayPhone = rawPhone.replace(/ecuador/gi, "").trim();
const cleanDialPhone = cleanDisplayPhone.replace(/[^\d+]/g, "");
const phoneForHref = cleanDialPhone
  ? cleanDialPhone.startsWith("+")
    ? cleanDialPhone
    : `+${cleanDialPhone}`
  : "";
const whatsappPhone = phoneForHref.replace("+", "");

const serviceCardStyles = [
  {
    surface: "neon-surface-cyan",
    icon: "text-primary",
    title: "text-primary",
    ring: "focus-visible:ring-primary/60",
    cta: "text-primary/90",
  },
  {
    surface: "neon-surface-gold",
    icon: "text-[#ffd35e]",
    title: "text-[#ffd35e]",
    ring: "focus-visible:ring-[#ffd35e]/60",
    cta: "text-[#ffd35e]/90",
  },
  {
    surface: "neon-surface-rose",
    icon: "text-[#ff5ebf]",
    title: "text-[#ff5ebf]",
    ring: "focus-visible:ring-[#ff5ebf]/60",
    cta: "text-[#ff5ebf]/90",
  },
  {
    surface: "neon-surface-green",
    icon: "text-accent",
    title: "text-accent",
    ring: "focus-visible:ring-accent/60",
    cta: "text-accent/90",
  },
  {
    surface: "neon-surface-purple",
    icon: "text-purple",
    title: "text-purple",
    ring: "focus-visible:ring-purple/60",
    cta: "text-purple/90",
  },
  {
    surface: "neon-surface-mint",
    icon: "text-[#53ffcb]",
    title: "text-[#53ffcb]",
    ring: "focus-visible:ring-[#53ffcb]/60",
    cta: "text-[#53ffcb]/90",
  },
  {
    surface: "neon-surface-sunset",
    icon: "text-[#ff9b2f]",
    title: "text-[#ff9b2f]",
    ring: "focus-visible:ring-[#ff9b2f]/60",
    cta: "text-[#ff9b2f]/90",
  },
  {
    surface: "neon-surface-ocean",
    icon: "text-[#3ec7ff]",
    title: "text-[#3ec7ff]",
    ring: "focus-visible:ring-[#3ec7ff]/60",
    cta: "text-[#3ec7ff]/90",
  },
  {
    surface: "neon-surface-cobalt",
    icon: "text-[#6fa8ff]",
    title: "text-[#6fa8ff]",
    ring: "focus-visible:ring-[#6fa8ff]/60",
    cta: "text-[#6fa8ff]/90",
  },
  {
    surface: "neon-surface-coral",
    icon: "text-[#ff7f6b]",
    title: "text-[#ff7f6b]",
    ring: "focus-visible:ring-[#ff7f6b]/60",
    cta: "text-[#ff7f6b]/90",
  },
  {
    surface: "neon-surface-emerald",
    icon: "text-[#44f58a]",
    title: "text-[#44f58a]",
    ring: "focus-visible:ring-[#44f58a]/60",
    cta: "text-[#44f58a]/90",
  },
  {
    surface: "neon-surface-violet",
    icon: "text-[#b87cff]",
    title: "text-[#b87cff]",
    ring: "focus-visible:ring-[#b87cff]/60",
    cta: "text-[#b87cff]/90",
  },
] as const;

const portfolioCardStyles = [
  {
    surface: "neon-surface-cyan",
    title: "text-primary",
    description: "text-primary/80",
    link: "text-primary hover:text-accent",
    tag: "border-primary/40 bg-primary/10 text-primary",
    muted: "text-primary/65",
  },
  {
    surface: "neon-surface-rose",
    title: "text-[#ff5ebf]",
    description: "text-[#ff5ebf]/80",
    link: "text-[#ff5ebf] hover:text-primary",
    tag: "border-[#ff5ebf]/40 bg-[#ff5ebf]/10 text-[#ff5ebf]",
    muted: "text-[#ff5ebf]/65",
  },
  {
    surface: "neon-surface-gold",
    title: "text-[#ffd35e]",
    description: "text-[#ffd35e]/80",
    link: "text-[#ffd35e] hover:text-primary",
    tag: "border-[#ffd35e]/40 bg-[#ffd35e]/10 text-[#ffd35e]",
    muted: "text-[#ffd35e]/65",
  },
  {
    surface: "neon-surface-ocean",
    title: "text-[#3ec7ff]",
    description: "text-[#3ec7ff]/80",
    link: "text-[#3ec7ff] hover:text-accent",
    tag: "border-[#3ec7ff]/40 bg-[#3ec7ff]/10 text-[#3ec7ff]",
    muted: "text-[#3ec7ff]/65",
  },
] as const;

const normalizeText = (value: string) =>
  value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();

const serviceToPricingSection = (
  serviceTitle: string,
  serviceSection?: ServiceRow["service_section"]
) => {
  const sectionPathByKey: Record<string, string> = {
    ofertas: "/precios#ofertas",
    "paginas-web": "/precios#paginas-web",
    tesis: "/precios#tesis",
    "canva-educativo": "/precios#canva-educativo",
    "help-desk": "/precios#help-desk",
    "driver-booster": "/precios#driver-booster",
    streaming: "/precios#streaming",
    antivirus: "/precios#antivirus",
    "otros-servicios": "/precios#otros-planes",
    "otros-planes": "/precios#otros-planes",
  };

  const explicitSectionKey = normalizeText(String(serviceSection ?? ""))
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");

  if (explicitSectionKey && sectionPathByKey[explicitSectionKey]) {
    return sectionPathByKey[explicitSectionKey];
  }

  const text = normalizeText(serviceTitle);

  if (
    ["tesis", "trabajo de grado", "trabajos academicos", "monografia"].some((term) =>
      text.includes(term)
    )
  ) {
    return "/precios#tesis";
  }

  if (
    ["canva educativo", "canva", "diseno educativo", "diseño educativo"].some((term) =>
      text.includes(term)
    )
  ) {
    return "/precios#canva-educativo";
  }

  if (
    ["help desk", "helpdesk", "mesa de ayuda", "soporte tecnico", "soporte técnico"].some((term) =>
      text.includes(term)
    )
  ) {
    return "/precios#help-desk";
  }

  if (["driver booster", "drivers", "controladores"].some((term) => text.includes(term))) {
    return "/precios#driver-booster";
  }

  if (["streaming", "iptv", "ott", "tv", "canal"].some((term) => text.includes(term))) {
    return "/precios#streaming";
  }

  if (
    ["antivirus", "seguridad", "ciberseguridad", "proteccion"].some((term) => text.includes(term))
  ) {
    return "/precios#antivirus";
  }

  if (
    ["web", "pagina", "pagina web", "landing", "seo", "tienda", "ecommerce"].some((term) =>
      text.includes(term)
    )
  ) {
    return "/precios#paginas-web";
  }

  return "/precios#ofertas";
};

const getServiceDetailItems = (rawDescription: string) => {
  const lineItems = rawDescription
    .split(/\n|•|\||;|,/)
    .map((item) => item.trim())
    .filter(Boolean);

  if (lineItems.length >= 2) {
    return lineItems;
  }

  const dashItems = rawDescription
    .split(/\s+-\s+/)
    .map((item) => item.trim())
    .filter(Boolean);

  if (dashItems.length >= 2) {
    return dashItems;
  }

  const durationMatches = rawDescription.match(/\d+\s*(?:mes|meses|año|años)/gi);
  if (durationMatches && durationMatches.length >= 2) {
    return durationMatches.map((item) => item.trim());
  }

  return null;
};

const resolveProjectLink = (projectUrl?: string | null) => {
  const rawLink = (projectUrl ?? "").trim();
  if (!rawLink || rawLink === "#") {
    return null;
  }
  if (rawLink.startsWith("/")) {
    return rawLink;
  }
  if (/^[a-z]+:\/\//i.test(rawLink)) {
    return rawLink;
  }
  if (/^www\./i.test(rawLink) || rawLink.includes(".")) {
    return `https://${rawLink}`;
  }
  return null;
};

export default function HomePage() {
  const shouldReduceMotion = useReducedMotion();
  const [servicesData, setServicesData] = useState<ServiceRow[]>(fallbackServices);
  const [pricingPlans, setPricingPlans] = useState<PlanRow[]>([]);
  const [portfolioProjects, setPortfolioProjects] = useState<PortfolioRow[]>([]);
  const [isOffersHovered, setIsOffersHovered] = useState(false);

  const offersMouseX = useMotionValue(50);
  const offersMouseY = useMotionValue(50);
  const offersSmoothX = useSpring(offersMouseX, { stiffness: 240, damping: 26, mass: 0.36 });
  const offersSmoothY = useSpring(offersMouseY, { stiffness: 240, damping: 26, mass: 0.36 });
  const offersSpotlight = useMotionTemplate`radial-gradient(380px circle at ${offersSmoothX}% ${offersSmoothY}%, rgba(255, 0, 234, 0.24), transparent 66%)`;
  const offersSideFocusTop = useMotionTemplate`calc(${offersSmoothY}% - 56px)`;

  const handleOffersPointerMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (shouldReduceMotion) {
      return;
    }

    const bounds = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - bounds.left) / bounds.width) * 100;
    const y = ((event.clientY - bounds.top) / bounds.height) * 100;

    offersMouseX.set(x);
    offersMouseY.set(y);
  };

  useEffect(() => {
    const load = async () => {
      const { data: services } = await supabase
        .from("services")
        .select("*")
        .eq("is_active", true)
        .order("sort_order", { ascending: true })
        .order("created_at", { ascending: false });

      const { data: plans } = await supabase
        .from("plans")
        .select("*")
        .eq("is_active", true)
        .order("sort_order", { ascending: true })
        .order("created_at", { ascending: false });

      const { data: portfolio } = await supabase
        .from("portfolio")
        .select("*")
        .eq("is_active", true)
        .order("sort_order", { ascending: true })
        .order("created_at", { ascending: false });

      if ((services ?? []).length > 0) {
        setServicesData((services ?? []) as ServiceRow[]);
      }

      if ((plans ?? []).length > 0) {
        setPricingPlans((plans ?? []) as PlanRow[]);
      }

      if ((portfolio ?? []).length > 0) {
        setPortfolioProjects((portfolio ?? []) as PortfolioRow[]);
      }
    };

    void load();
  }, []);

  const discountedPlans = pricingPlans
    .map((plan) => {
      const basePrice = Number(plan.price);
      const hasOfferPrice = plan.offer_price !== null && plan.offer_price !== undefined;
      const hasDiscountPercentage =
        plan.discount_percentage !== null &&
        plan.discount_percentage !== undefined &&
        Number(plan.discount_percentage) > 0;
      const hasOriginalPrice = plan.original_price !== null && plan.original_price !== undefined;

      const offerPrice = hasOfferPrice
        ? Number(plan.offer_price)
        : hasDiscountPercentage
          ? basePrice - basePrice * (Number(plan.discount_percentage) / 100)
          : basePrice;

      const originalPrice = hasOriginalPrice
        ? Number(plan.original_price)
        : hasOfferPrice || hasDiscountPercentage
          ? basePrice
          : null;

      const hasEffectiveDiscount =
        originalPrice !== null && originalPrice > 0 && offerPrice < originalPrice;

      if (!hasEffectiveDiscount) {
        return null;
      }

      const effectiveDiscountPercentage = hasDiscountPercentage
        ? Number(plan.discount_percentage)
        : ((originalPrice - offerPrice) / originalPrice) * 100;
      const offerMessage = encodeURIComponent(
        `Hola BaOgsystems, vi su oferta premium y quiero este plan:\n- Plan: ${plan.name}\n- Precio oferta: $${offerPrice.toFixed(2)}/${plan.billing_period ?? "mes"}\n- Precio anterior: $${originalPrice.toFixed(2)}`
      );
      const offerLink = whatsappPhone
        ? `https://wa.me/${whatsappPhone}?text=${offerMessage}`
        : `/contacto?plan=${encodeURIComponent(plan.name)}`;

      return {
        id: plan.id,
        name: plan.name,
        offerPrice,
        originalPrice,
        discountPercentage: Math.round(effectiveDiscountPercentage),
        billingPeriod: plan.billing_period ?? "mes",
        offerLink,
      };
    })
    .filter((plan): plan is NonNullable<typeof plan> => plan !== null)
    .sort((a, b) => b.discountPercentage - a.discountPercentage)
    .slice(0, 3);

  const displayPortfolio = portfolioProjects.length > 0 ? portfolioProjects : fallbackPortfolio;

  return (
    <>
      <Hero />
      <GlowDivider color="secondary" />

      <Section id="ofertas" className="pt-0 pb-16 md:pb-24">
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
        <Container className="relative z-10">
          <motion.div
            className="group relative isolate overflow-hidden rounded-2xl border border-secondary/55 bg-gradient-to-br from-slate-950/95 via-slate-900/90 to-slate-950/95 p-6 transition-[transform,box-shadow,border-color] duration-300 hover:shadow-neon-magenta focus-visible:shadow-neon-magenta md:p-10"
            onMouseEnter={() => setIsOffersHovered(true)}
            onMouseMove={handleOffersPointerMove}
            onMouseLeave={() => setIsOffersHovered(false)}
            onFocus={() => setIsOffersHovered(true)}
            onBlur={() => setIsOffersHovered(false)}
          >
            <motion.div
              aria-hidden
              className="pointer-events-none absolute inset-0 z-[1] rounded-2xl"
              style={{
                background: offersSpotlight,
                opacity: isOffersHovered ? 1 : 0,
              }}
              transition={{ duration: 0.24 }}
            />
            <div
              aria-hidden
              className={`pointer-events-none absolute inset-0 z-[1] rounded-2xl border-2 border-secondary/80 transition-opacity duration-300 ${isOffersHovered ? "opacity-100" : "opacity-75"}`}
            />
            <div
              aria-hidden
              className="pointer-events-none absolute bottom-4 left-0 top-4 z-[2] w-[2px] rounded-full transition-opacity duration-300"
              style={{
                background:
                  "linear-gradient(to bottom, transparent, rgba(255, 0, 234, 0.95), transparent)",
                opacity: isOffersHovered ? 1 : 0.9,
              }}
            />
            <div
              aria-hidden
              className="pointer-events-none absolute bottom-4 right-0 top-4 z-[2] w-[2px] rounded-full transition-opacity duration-300"
              style={{
                background:
                  "linear-gradient(to bottom, transparent, rgba(255, 0, 234, 0.95), transparent)",
                opacity: isOffersHovered ? 1 : 0.9,
              }}
            />
            <div
              aria-hidden
              className="pointer-events-none absolute bottom-6 left-0 top-6 z-[1] w-5 blur-md"
              style={{
                background: "linear-gradient(to right, rgba(255, 0, 234, 0.36), transparent 72%)",
                opacity: isOffersHovered ? 1 : 0.75,
              }}
            />
            <div
              aria-hidden
              className="pointer-events-none absolute bottom-6 right-0 top-6 z-[1] w-5 blur-md"
              style={{
                background: "linear-gradient(to left, rgba(255, 0, 234, 0.36), transparent 72%)",
                opacity: isOffersHovered ? 1 : 0.75,
              }}
            />
            <motion.div
              aria-hidden
              className="pointer-events-none absolute left-0 z-[3] h-28 w-7 blur-md"
              style={{
                top: offersSideFocusTop,
                background:
                  "radial-gradient(closest-side, rgba(255, 255, 255, 0.82), rgba(255, 0, 234, 0.5) 45%, transparent 92%)",
                opacity: isOffersHovered ? 0.95 : 0.2,
              }}
              transition={{ duration: 0.2 }}
            />
            <motion.div
              aria-hidden
              className="pointer-events-none absolute right-0 z-[3] h-28 w-7 blur-md"
              style={{
                top: offersSideFocusTop,
                background:
                  "radial-gradient(closest-side, rgba(255, 255, 255, 0.82), rgba(255, 0, 234, 0.5) 45%, transparent 92%)",
                opacity: isOffersHovered ? 0.95 : 0.2,
              }}
              transition={{ duration: 0.2 }}
            />
            <motion.div
              aria-hidden
              className="pointer-events-none absolute inset-0 z-[2] rounded-2xl p-[1.5px]"
              style={{
                background:
                  "conic-gradient(from 0deg at 50% 50%, transparent 0deg, rgba(255, 0, 234, 0.95) 56deg, transparent 112deg, transparent 360deg)",
                opacity: isOffersHovered ? 0.95 : 0,
                WebkitMask: "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
                WebkitMaskComposite: "xor",
                maskComposite: "exclude",
              }}
              animate={
                shouldReduceMotion
                  ? undefined
                  : {
                      rotate: isOffersHovered ? 360 : 0,
                    }
              }
              transition={{ duration: 6.5, ease: "linear", repeat: Infinity }}
            />
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 z-0 bg-gradient-to-br from-secondary/35 via-secondary/10 to-transparent opacity-65"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 z-0 opacity-[0.22] [background-image:linear-gradient(130deg,rgba(255,255,255,0.06)_0%,transparent_55%),repeating-linear-gradient(120deg,rgba(255,255,255,0.03)_0_1px,transparent_1px_8px)] [background-size:100%_100%,12px_12px]"
            />

            <div className="relative z-10 mb-8">
              <p className="mb-2 inline-flex rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-primary">
                Ofertas especiales
              </p>
              <h3 className="text-2xl font-extrabold text-foreground md:text-3xl">
                Lanzamiento Premium por tiempo limitado
              </h3>
              <p className="mt-2 max-w-2xl text-sm text-foreground/75 md:text-base">
                Aprovecha descuentos exclusivos para publicar tu proyecto con una presencia más
                profesional, mayor confianza y mejor conversión desde el primer día.
              </p>
            </div>

            <div className="relative z-10">
              {discountedPlans.length > 0 ? (
                <div className="grid gap-4 md:grid-cols-3">
                  {discountedPlans.map((offer) => {
                    const isExternalLink = /^https?:\/\//i.test(offer.offerLink);
                    const offerDetailsLink = "/precios#ofertas";

                    return (
                      <motion.div
                        key={offer.id}
                        whileHover={{ y: -6, scale: 1.015 }}
                        whileTap={{ scale: 0.99 }}
                        transition={{ duration: 0.22 }}
                      >
                        <div className="neon-blob-card group block rounded-xl border border-primary/25 bg-background/65 p-4 backdrop-blur-sm transition-all duration-250 hover:border-primary/40 hover:shadow-[0_0_24px_rgba(0,240,255,0.16)]">
                          <p className="mb-2 inline-flex rounded-full border border-secondary/35 bg-secondary/15 px-2.5 py-1 text-xs font-bold text-secondary">
                            Oferta
                          </p>
                          <h4 className="text-lg font-bold text-foreground group-hover:text-primary">
                            {offer.name}
                          </h4>
                          <div className="mt-2 flex items-end gap-2">
                            <span className="relative inline-flex items-center">
                              <span className="absolute left-1/2 top-[-0.28rem] -translate-x-1/2 -translate-y-full whitespace-nowrap text-[0.62rem] font-extrabold uppercase tracking-wide text-foreground/60">
                                Antes
                              </span>
                              <span className="text-sm text-foreground/55 line-through">
                                ${offer.originalPrice.toFixed(2)}
                              </span>
                            </span>
                            <span className="text-2xl font-extrabold text-primary">
                              ${offer.offerPrice.toFixed(2)}
                            </span>
                            <span className="pb-1 text-xs font-semibold text-accent">
                              /{offer.billingPeriod}
                            </span>
                          </div>
                          <p className="mt-2 text-sm text-accent">
                            Oferta activa por tiempo limitado
                          </p>
                          <div className="mt-3 flex flex-col gap-2">
                            <Link
                              href={offerDetailsLink}
                              className="inline-flex items-center justify-center rounded-full border border-primary/35 bg-gradient-to-r from-primary/10 via-primary/15 to-secondary/30 px-3 py-1.5 text-sm font-semibold text-primary shadow-[0_0_16px_rgba(0,240,255,0.2)] transition-all duration-300 hover:border-primary/55 hover:shadow-[0_0_22px_rgba(0,240,255,0.28)]"
                            >
                              Ver plan
                            </Link>
                            <Link
                              href={offer.offerLink}
                              target={isExternalLink ? "_blank" : undefined}
                              rel={isExternalLink ? "noopener noreferrer" : undefined}
                              className="inline-flex items-center justify-center gap-2 rounded-full border border-primary/35 bg-gradient-to-r from-primary/10 via-primary/15 to-secondary/30 px-3 py-1.5 text-sm font-semibold text-primary shadow-[0_0_16px_rgba(0,240,255,0.2)] transition-all duration-300 hover:border-primary/55 hover:shadow-[0_0_22px_rgba(0,240,255,0.28)]"
                            >
                              <svg
                                viewBox="0 0 32 32"
                                aria-hidden="true"
                                focusable="false"
                                className="h-4 w-4"
                              >
                                <path
                                  fill="currentColor"
                                  d="M19.11 17.25c-.28-.14-1.66-.82-1.92-.91-.26-.09-.45-.14-.63.14-.19.28-.73.91-.89 1.1-.16.19-.33.21-.61.07-.28-.14-1.19-.44-2.27-1.41-.84-.75-1.4-1.68-1.56-1.96-.16-.28-.02-.43.12-.57.12-.12.28-.33.42-.49.14-.16.19-.28.28-.47.09-.19.05-.35-.02-.49-.07-.14-.63-1.53-.86-2.1-.23-.55-.47-.47-.63-.48h-.54c-.19 0-.49.07-.75.35-.26.28-.98.96-.98 2.34s1 2.71 1.14 2.9c.14.19 1.96 2.99 4.75 4.19.66.28 1.17.45 1.57.57.66.21 1.26.18 1.73.11.53-.08 1.66-.68 1.89-1.34.23-.66.23-1.23.16-1.35-.07-.12-.26-.19-.54-.33z"
                                />
                                <path
                                  fill="currentColor"
                                  d="M16.03 5.33c-5.86 0-10.62 4.76-10.62 10.62 0 1.87.49 3.69 1.42 5.29L5.33 26.7l5.58-1.46a10.56 10.56 0 0 0 5.12 1.31c5.86 0 10.62-4.76 10.62-10.62S21.89 5.33 16.03 5.33zm0 19.48c-1.62 0-3.21-.44-4.59-1.28l-.33-.2-3.31.87.88-3.23-.22-.33a8.86 8.86 0 0 1-1.36-4.71c0-4.9 3.99-8.89 8.89-8.89s8.89 3.99 8.89 8.89-3.99 8.88-8.86 8.88z"
                                />
                              </svg>
                              Reservar esta oferta
                            </Link>
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              ) : (
                <div className="rounded-xl border border-primary/20 bg-background/60 p-5 text-center text-sm text-foreground/75">
                  Activa un descuento en Admin &gt; Planes para publicar aquí tus ofertas premium.
                </div>
              )}
            </div>
          </motion.div>
        </Container>
      </Section>

      <GlowDivider color="primary" />

      <Section id="services">
        <div aria-hidden className="neon-haze">
          <div className="absolute left-1/2 top-10 h-72 w-[32rem] -translate-x-1/2 rounded-full bg-primary/10 blur-3xl" />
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
        <Container className="relative z-10">
          <motion.h2
            className="text-4xl font-bold text-center text-primary mb-12"
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8 }}
          >
            Nuestros Servicios
          </motion.h2>
          <motion.p
            className="text-lg text-foreground/80 text-center max-w-2xl mx-auto"
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Ofrecemos soluciones digitales innovadoras adaptadas a tus necesidades.
          </motion.p>
          <motion.div
            className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8 lg:grid-cols-4"
            variants={staggerContainerVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
          >
            {servicesData.map((service, index) => {
              const style = serviceCardStyles[index % serviceCardStyles.length];
              const IconComponent = resolveLucideIcon(service.icon);
              const pricingLink = serviceToPricingSection(service.title, service.service_section);
              const detailItems = getServiceDetailItems(service.description);

              return (
                <motion.div
                  key={service.id}
                  variants={staggerItemVariants}
                  whileHover={{ y: -6, scale: 1.015 }}
                  whileTap={{ scale: 0.99 }}
                  className={`neon-surface neon-sweep-card ${style.surface} min-h-[206px] rounded-xl p-4.5 transition-all duration-300 md:min-h-[222px] md:p-5`}
                >
                  <Link
                    href={pricingLink}
                    className={`flex h-full flex-col rounded-lg text-center focus-visible:outline-none focus-visible:ring-2 ${style.ring} focus-visible:ring-offset-2 focus-visible:ring-offset-background`}
                    aria-label={`Ir a precios para ${service.title}`}
                  >
                    <div className={`mb-2.5 flex justify-center ${style.icon}`}>
                      <IconComponent className="h-11 w-11" />
                    </div>
                    <h3 className={`mb-2.5 text-[1.15rem] font-semibold ${style.title}`}>
                      {service.title}
                    </h3>
                    {detailItems ? (
                      <ul className="space-y-2 pl-2 text-left md:pl-3">
                        {detailItems.map((item) => (
                          <li key={item} className={`flex items-center gap-2 ${style.title}`}>
                            <span
                              aria-hidden
                              className={`inline-block h-1.5 w-1.5 rounded-full shadow-[0_0_10px_currentColor] ${style.icon}`}
                            />
                            <span className={`text-sm font-medium ${style.title}`}>{item}</span>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className={style.title}>{service.description}</p>
                    )}
                    <p
                      className={`mt-auto pt-4 text-sm font-medium transition-all duration-300 ${style.cta} hover:text-accent hover:[text-shadow:0_0_14px_rgba(57,255,20,0.55)]`}
                    >
                      Ver planes y comprar →
                    </p>
                  </Link>
                </motion.div>
              );
            })}
          </motion.div>
        </Container>
      </Section>

      <GlowDivider color="accent" />

      <Section id="portfolio">
        <div aria-hidden className="neon-haze">
          <div className="absolute left-[-4rem] top-20 h-60 w-60 rounded-full bg-secondary/10 blur-3xl" />
          <div className="absolute bottom-8 right-[-5rem] h-64 w-64 rounded-full bg-accent/10 blur-3xl" />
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
        <Container className="relative z-10">
          <motion.h2
            className="text-4xl font-bold text-center text-primary mb-12"
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8 }}
          >
            Nuestro Portafolio
          </motion.h2>
          <motion.p
            className="text-lg text-foreground/80 text-center max-w-2xl mx-auto"
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Descubre los proyectos que hemos transformado con creatividad y tecnología.
          </motion.p>
          <motion.div
            className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8 lg:grid-cols-4"
            variants={staggerContainerVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
          >
            {displayPortfolio.map((project, index) => {
              const finalLink = resolveProjectLink(project.project_url);
              const isExternal = !!finalLink && !finalLink.startsWith("/");
              const style = portfolioCardStyles[index % portfolioCardStyles.length];

              return (
                <motion.div
                  key={project.id}
                  variants={staggerItemVariants}
                  whileHover={{ y: -6, scale: 1.015 }}
                  whileTap={{ scale: 0.99 }}
                  className={`neon-surface neon-sweep-card ${style.surface} group rounded-xl p-6 transition-all duration-300`}
                >
                  <h3 className={`mb-2 text-center text-xl font-semibold ${style.title}`}>
                    {project.title}
                  </h3>
                  <p className={`text-center text-sm ${style.description}`}>
                    {project.description}
                  </p>

                  <div className="mt-4 flex flex-wrap justify-center gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={`${project.id}-${tag}`}
                        className={`rounded-full border px-2 py-1 text-xs ${style.tag}`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {finalLink ? (
                    <Link
                      href={finalLink}
                      target={isExternal ? "_blank" : undefined}
                      rel={isExternal ? "noopener noreferrer" : undefined}
                      className={`mt-4 inline-flex w-full justify-center text-sm transition-colors duration-300 ${style.link}`}
                    >
                      Ir al proyecto →
                    </Link>
                  ) : (
                    <span
                      className={`mt-4 inline-flex w-full justify-center text-sm ${style.muted}`}
                    >
                      Proyecto sin URL
                    </span>
                  )}
                </motion.div>
              );
            })}
          </motion.div>
        </Container>
      </Section>
    </>
  );
}
