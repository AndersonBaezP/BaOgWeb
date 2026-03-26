"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Section } from "@/components/shared/Section";
import { Container } from "@/components/shared/Container";
import { GlowDivider } from "@/components/shared/GlowDivider";
import { PricingCard } from "@/components/shared/PricingCard";
import { AnimatedHeading } from "@/components/shared/AnimatedHeading";
import { supabase } from "@/lib/supabaseClient";
import type { PlanRow, ServiceRow } from "@/lib/db.types";

const fallbackPlans: PlanRow[] = [
  {
    id: "fallback-plan-1",
    name: "Básico",
    price: 299,
    billing_period: "mes",
    features: [
      "Diseño Responsivo",
      "Hasta 5 Páginas",
      "Optimización SEO Básica",
      "Soporte por Email",
      "Dominio Personalizado",
    ],
    is_basic: true,
    is_standard: false,
    is_premium: false,
    is_popular: false,
    sort_order: 0,
    is_active: true,
    created_at: new Date().toISOString(),
  },
  {
    id: "fallback-plan-2",
    name: "Estándar",
    price: 599,
    billing_period: "mes",
    features: [
      "Diseño Personalizado",
      "Hasta 10 Páginas",
      "Optimización SEO Avanzada",
      "Integración de Blog",
      "Soporte Prioritario",
      "Integración con Redes Sociales",
    ],
    is_basic: false,
    is_standard: true,
    is_premium: false,
    is_popular: true,
    sort_order: 1,
    is_active: true,
    created_at: new Date().toISOString(),
  },
  {
    id: "fallback-plan-3",
    name: "Premium",
    price: 999,
    billing_period: "mes",
    features: [
      "Diseño Exclusivo",
      "Páginas Ilimitadas",
      "Estrategia SEO Completa",
      "E-commerce Integrado",
      "Soporte 24/7",
      "Capacitación Personalizada",
      "Análisis de Rendimiento Mensual",
    ],
    is_basic: false,
    is_standard: false,
    is_premium: true,
    is_popular: false,
    sort_order: 2,
    is_active: true,
    created_at: new Date().toISOString(),
  },
  {
    id: "fallback-plan-4",
    name: "Elite",
    price: 1499,
    billing_period: "mes",
    features: [
      "Consultoría Estratégica 1:1",
      "Automatizaciones Avanzadas",
      "Optimización de Conversión (CRO)",
      "Integraciones API Personalizadas",
      "Monitoreo y Soporte Prioritario 24/7",
      "Roadmap de Escalamiento Digital",
    ],
    is_basic: false,
    is_standard: false,
    is_premium: false,
    is_popular: false,
    sort_order: 3,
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
const accentPalette = [
  "cyan",
  "gold",
  "rose",
  "lime",
  "purple",
  "mint",
  "sunset",
  "ocean",
] as const;

type PricingSectionId =
  | "ofertas"
  | "paginas-web"
  | "tesis"
  | "canva-educativo"
  | "help-desk"
  | "driver-booster"
  | "streaming"
  | "antivirus"
  | "otros-planes";
const validPricingSections = new Set<PricingSectionId>([
  "ofertas",
  "paginas-web",
  "tesis",
  "canva-educativo",
  "help-desk",
  "driver-booster",
  "streaming",
  "antivirus",
  "otros-planes",
]);

const normalizeText = (value: string) =>
  value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();

const containsAny = (source: string, terms: string[]) =>
  terms.some((term) => source.includes(normalizeText(term)));

const webTerms = ["web", "pagina", "página", "landing", "ecommerce", "e-commerce", "tienda", "seo"];
const streamingTerms = ["streaming", "iptv", "ott", "tv", "canales", "canal"];
const antivirusTerms = [
  "antivirus",
  "ciberseguridad",
  "seguridad",
  "proteccion",
  "protección",
  "endpoint",
  "malware",
];

const sectionPathByKey: Record<string, PricingSectionId> = {
  ofertas: "ofertas",
  "paginas-web": "paginas-web",
  tesis: "tesis",
  "canva-educativo": "canva-educativo",
  "help-desk": "help-desk",
  "driver-booster": "driver-booster",
  streaming: "streaming",
  antivirus: "antivirus",
  "otros-servicios": "otros-planes",
  "otros-planes": "otros-planes",
};

const resolveServicePricingSection = (
  serviceTitle: string,
  serviceSection?: ServiceRow["service_section"]
): PricingSectionId | null => {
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
    return "tesis";
  }

  if (
    ["canva educativo", "canva", "diseno educativo", "diseño educativo"].some((term) =>
      text.includes(term)
    )
  ) {
    return "canva-educativo";
  }

  if (
    ["help desk", "helpdesk", "mesa de ayuda", "soporte tecnico", "soporte técnico"].some((term) =>
      text.includes(term)
    )
  ) {
    return "help-desk";
  }

  if (["driver booster", "drivers", "controladores"].some((term) => text.includes(term))) {
    return "driver-booster";
  }

  if (["streaming", "iptv", "ott", "tv", "canal"].some((term) => text.includes(term))) {
    return "streaming";
  }

  if (
    ["antivirus", "seguridad", "ciberseguridad", "proteccion", "protección"].some((term) =>
      text.includes(term)
    )
  ) {
    return "antivirus";
  }

  if (
    ["web", "pagina", "página", "pagina web", "landing", "seo", "tienda", "ecommerce"].some(
      (term) => text.includes(term)
    )
  ) {
    return "paginas-web";
  }

  return null;
};

export default function PreciosPage() {
  const [pricingPlans, setPricingPlans] = useState<PlanRow[]>([]);
  const [servicesData, setServicesData] = useState<ServiceRow[]>([]);
  const [isLoadingPlans, setIsLoadingPlans] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  useEffect(() => {
    const load = async () => {
      const { data: services } = await supabase
        .from("services")
        .select("*")
        .eq("is_active", true)
        .order("sort_order", { ascending: true })
        .order("created_at", { ascending: false });

      const { data, error } = await supabase
        .from("plans")
        .select("*")
        .eq("is_active", true)
        .order("sort_order", { ascending: true })
        .order("created_at", { ascending: false });

      if ((services ?? []).length > 0) {
        setServicesData((services ?? []) as ServiceRow[]);
      }

      if (error) {
        setLoadError(error.message);
        setIsLoadingPlans(false);
        return;
      }

      setPricingPlans((data ?? []) as PlanRow[]);
      setLoadError(null);
      setIsLoadingPlans(false);
    };

    void load();
  }, []);

  const sourcePlans = isLoadingPlans ? [] : pricingPlans.length > 0 ? pricingPlans : fallbackPlans;

  const preparedPlans = sourcePlans.map((plan, index) => {
    const basePrice = Number(plan.price);
    const hasOfferPrice = plan.offer_price !== null && plan.offer_price !== undefined;
    const hasDiscountPercentage =
      plan.discount_percentage !== null &&
      plan.discount_percentage !== undefined &&
      Number(plan.discount_percentage) > 0;
    const hasOriginalPrice = plan.original_price !== null && plan.original_price !== undefined;

    const calculatedOfferPrice = hasOfferPrice
      ? Number(plan.offer_price)
      : hasDiscountPercentage
        ? basePrice - basePrice * (Number(plan.discount_percentage) / 100)
        : basePrice;

    const originalPriceValue = hasOriginalPrice
      ? Number(plan.original_price)
      : hasOfferPrice || hasDiscountPercentage
        ? basePrice
        : null;
    const hasEffectiveDiscount =
      originalPriceValue !== null &&
      originalPriceValue > 0 &&
      calculatedOfferPrice < originalPriceValue;

    const formattedPrice = `$${calculatedOfferPrice.toFixed(2)}`;
    const formattedOriginalPrice =
      hasEffectiveDiscount && originalPriceValue !== null
        ? `$${originalPriceValue.toFixed(2)}`
        : undefined;

    const normalizedFeatures = plan.features.slice(0, 5);
    const whatsappMessage = encodeURIComponent(
      `Hola BaOgsystems, quiero este plan:\n- Plan: ${plan.name}\n- Precio: ${formattedPrice}/${plan.billing_period ?? "mes"}${formattedOriginalPrice ? `\n- Precio anterior: ${formattedOriginalPrice}` : ""}`
    );
    const buttonLink = whatsappPhone
      ? `https://wa.me/${whatsappPhone}?text=${whatsappMessage}`
      : `/contacto?plan=${encodeURIComponent(plan.name)}`;
    const tierBadgeText = plan.is_premium
      ? "Premium"
      : plan.is_standard
        ? "Estándar"
        : plan.is_basic
          ? "Básico"
          : undefined;

    const rawSection = String(plan.pricing_section ?? "");
    const explicitSection = validPricingSections.has(rawSection as PricingSectionId)
      ? (rawSection as PricingSectionId)
      : null;

    return {
      id: plan.id,
      searchableText: normalizeText(`${plan.name} ${plan.features.join(" ")}`),
      hasEffectiveDiscount,
      explicitSection,
      accentVariant: accentPalette[index % accentPalette.length],
      cardPlan: {
        title: plan.name,
        price: formattedPrice,
        originalPrice: formattedOriginalPrice,
        billingPeriod: plan.billing_period,
        features: normalizedFeatures,
        isFeatured: plan.is_popular,
        badgeText: hasEffectiveDiscount
          ? "Oferta"
          : plan.is_popular
            ? "Más popular"
            : tierBadgeText,
        buttonText: "Quiero este plan",
        buttonLink,
      },
    };
  });

  const offerPlans = preparedPlans.filter(
    (plan) =>
      plan.explicitSection === "ofertas" || (!plan.explicitSection && plan.hasEffectiveDiscount)
  );
  const usedPlanIds = new Set(offerPlans.map((plan) => plan.id));

  const webPlans = preparedPlans.filter(
    (plan) =>
      !usedPlanIds.has(plan.id) &&
      (plan.explicitSection === "paginas-web" ||
        (!plan.explicitSection && containsAny(plan.searchableText, webTerms)))
  );
  webPlans.forEach((plan) => usedPlanIds.add(plan.id));

  const streamingPlans = preparedPlans.filter(
    (plan) =>
      !usedPlanIds.has(plan.id) &&
      (plan.explicitSection === "streaming" ||
        (!plan.explicitSection && containsAny(plan.searchableText, streamingTerms)))
  );
  streamingPlans.forEach((plan) => usedPlanIds.add(plan.id));

  const tesisPlans = preparedPlans.filter(
    (plan) => !usedPlanIds.has(plan.id) && plan.explicitSection === "tesis"
  );
  tesisPlans.forEach((plan) => usedPlanIds.add(plan.id));

  const helpDeskPlans = preparedPlans.filter(
    (plan) => !usedPlanIds.has(plan.id) && plan.explicitSection === "help-desk"
  );
  helpDeskPlans.forEach((plan) => usedPlanIds.add(plan.id));

  const canvaEducativoPlans = preparedPlans.filter(
    (plan) => !usedPlanIds.has(plan.id) && plan.explicitSection === "canva-educativo"
  );
  canvaEducativoPlans.forEach((plan) => usedPlanIds.add(plan.id));

  const driverBoosterPlans = preparedPlans.filter(
    (plan) => !usedPlanIds.has(plan.id) && plan.explicitSection === "driver-booster"
  );
  driverBoosterPlans.forEach((plan) => usedPlanIds.add(plan.id));

  const antivirusPlans = preparedPlans.filter(
    (plan) =>
      !usedPlanIds.has(plan.id) &&
      (plan.explicitSection === "antivirus" ||
        (!plan.explicitSection && containsAny(plan.searchableText, antivirusTerms)))
  );
  antivirusPlans.forEach((plan) => usedPlanIds.add(plan.id));

  const otherPlans = preparedPlans.filter(
    (plan) =>
      !usedPlanIds.has(plan.id) &&
      (plan.explicitSection === "otros-planes" || !plan.explicitSection)
  );

  const planSections = [
    {
      id: "ofertas",
      title: "Ofertas",
      subtitle: "Promociones activas con precio especial.",
      plans: offerPlans,
    },
    {
      id: "paginas-web",
      title: "Páginas Web",
      subtitle: "Planes para sitios web, landing pages y tiendas online.",
      plans: webPlans,
    },
    {
      id: "tesis",
      title: "Tesis",
      subtitle: "Planes y servicios orientados a tesis y trabajos académicos.",
      plans: tesisPlans,
    },
    {
      id: "help-desk",
      title: "Help Desk",
      subtitle: "Planes de soporte técnico y asistencia especializada.",
      plans: helpDeskPlans,
    },
    {
      id: "canva-educativo",
      title: "Canva Educativo",
      subtitle: "Planes y recursos para contenido y diseño educativo.",
      plans: canvaEducativoPlans,
    },
    {
      id: "driver-booster",
      title: "Driver Booster",
      subtitle: "Planes para optimización y actualización de controladores.",
      plans: driverBoosterPlans,
    },
    {
      id: "streaming",
      title: "Streaming",
      subtitle: "Opciones para soluciones de transmisión y TV digital.",
      plans: streamingPlans,
    },
    {
      id: "antivirus",
      title: "Antivirus",
      subtitle: "Paquetes enfocados en seguridad y protección digital.",
      plans: antivirusPlans,
    },
    {
      id: "otros-planes",
      title: "Otros Servicios",
      subtitle: "Servicios adicionales disponibles para tu negocio.",
      plans: otherPlans,
    },
  ] as const;

  const sectionById = Object.fromEntries(
    planSections.map((section) => [section.id, section])
  ) as Record<PricingSectionId, (typeof planSections)[number]>;

  const servicePriorityIds = servicesData
    .map((service) => resolveServicePricingSection(service.title, service.service_section))
    .filter((sectionId): sectionId is PricingSectionId => sectionId !== null)
    .filter((sectionId, index, array) => array.indexOf(sectionId) === index);

  const defaultOrder = planSections.map((section) => section.id as PricingSectionId);
  const servicePriorityWithoutOffers = servicePriorityIds.filter(
    (sectionId) => sectionId !== "ofertas"
  );
  const orderedSectionIds = [
    "ofertas" as PricingSectionId,
    ...servicePriorityWithoutOffers,
    ...defaultOrder.filter(
      (sectionId) => sectionId !== "ofertas" && !servicePriorityWithoutOffers.includes(sectionId)
    ),
  ];
  const orderedPlanSections = orderedSectionIds.map((sectionId) => sectionById[sectionId]);

  useEffect(() => {
    if (typeof window === "undefined" || isLoadingPlans) {
      return;
    }

    const rawHash = window.location.hash;
    if (!rawHash) {
      return;
    }

    const sectionId = decodeURIComponent(rawHash.slice(1));
    if (!sectionId) {
      return;
    }

    const scrollToTarget = () => {
      const target = document.getElementById(sectionId);
      if (!target) {
        return;
      }

      target.scrollIntoView({ behavior: "smooth", block: "start" });
    };

    const rafId = window.requestAnimationFrame(scrollToTarget);

    return () => {
      window.cancelAnimationFrame(rafId);
    };
  }, [isLoadingPlans, sourcePlans.length]);

  return (
    <>
      <Section className="py-16 md:py-24">
        <div aria-hidden className="neon-haze">
          <div className="absolute left-1/2 top-12 h-72 w-[34rem] -translate-x-1/2 rounded-full bg-primary/10 blur-3xl" />
          <div className="absolute bottom-10 right-8 h-56 w-56 rounded-full bg-purple/10 blur-3xl" />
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
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 z-0 flex items-end justify-end pb-4 pr-0 md:pb-6 md:pr-4"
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
            title="Precios de Planes"
            subtitle="Encuentra la solución perfecta para tu proyecto con nuestros planes flexibles."
          />

          {isLoadingPlans && <p className="mb-6 text-sm text-foreground/70">Cargando planes...</p>}
          {loadError && <p className="mb-6 text-sm text-foreground/75">{loadError}</p>}

          <div className="mt-12 space-y-14">
            {orderedPlanSections.map((section) => {
              if (section.plans.length === 0) {
                return null;
              }

              return (
                <div key={section.id} id={section.id} className="scroll-mt-28">
                  <div className="mb-5 text-left">
                    <h3 className="text-2xl font-bold text-primary">{section.title}</h3>
                    <p className="mt-1 text-sm text-foreground/75">{section.subtitle}</p>
                  </div>
                  <div className="pricing__grid">
                    {section.plans.map((planItem, cardIndex) => (
                      <PricingCard
                        key={planItem.id}
                        accentVariant={planItem.accentVariant}
                        plan={planItem.cardPlan}
                        delay={cardIndex * 0.08}
                      />
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </Container>
      </Section>
      <GlowDivider color="primary" />
    </>
  );
}
