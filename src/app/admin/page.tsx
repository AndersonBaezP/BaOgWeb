"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AdminShell } from "@/components/admin/AdminShell";
import { isSupabaseConfigured, supabase } from "@/lib/supabaseClient";

type Counts = {
  services: number;
  plans: number;
  portfolio: number;
  leads: number;
};

export default function AdminDashboardPage() {
  const [counts, setCounts] = useState<Counts>({ services: 0, plans: 0, portfolio: 0, leads: 0 });
  const [connectionError, setConnectionError] = useState<string | null>(null);

  useEffect(() => {
    const load = async () => {
      if (!isSupabaseConfigured) {
        setConnectionError(
          "Supabase no está configurado. Crea .env.local con NEXT_PUBLIC_SUPABASE_URL y NEXT_PUBLIC_SUPABASE_ANON_KEY."
        );
        return;
      }

      const [services, plans, portfolio, leads] = await Promise.all([
        supabase.from("services").select("id", { count: "exact", head: true }),
        supabase.from("plans").select("id", { count: "exact", head: true }),
        supabase.from("portfolio").select("id", { count: "exact", head: true }),
        supabase.from("leads").select("id", { count: "exact", head: true }),
      ]);

      const firstError = services.error ?? plans.error ?? portfolio.error ?? leads.error;
      if (firstError) {
        setConnectionError(firstError.message);
        return;
      }

      setCounts({
        services: services.count ?? 0,
        plans: plans.count ?? 0,
        portfolio: portfolio.count ?? 0,
        leads: leads.count ?? 0,
      });

      setConnectionError(null);
    };

    load();
  }, []);

  const cards = [
    { title: "Servicios", value: counts.services, href: "/admin/services" },
    { title: "Planes", value: counts.plans, href: "/admin/plans" },
    { title: "Portafolio", value: counts.portfolio, href: "/admin/portfolio" },
    { title: "Prospectos", value: counts.leads, href: "/admin/leads" },
  ];
  const accents = ["#00f0ff", "#ff2bd6", "#8bff3d", "#ffb703"];

  return (
    <AdminShell>
      <h2 className="mb-3 bg-[linear-gradient(100deg,#00f0ff,#ff2bd6,#8bff3d)] bg-clip-text text-2xl font-semibold text-transparent">
        Resumen
      </h2>
      <p className="mb-2 text-sm text-foreground/90">
        Supabase: {isSupabaseConfigured ? "configurado" : "sin configurar"}
      </p>
      {connectionError && (
        <p className="mb-4 rounded-md border border-[#ff2bd6]/35 bg-[#ff2bd6]/10 px-3 py-2 text-sm text-foreground/90">
          {connectionError}
        </p>
      )}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
        {cards.map((card, index) => (
          <Link key={card.title} href={card.href}>
            <Card
              className="border-white/15 bg-[linear-gradient(150deg,rgba(255,255,255,0.07),rgba(255,255,255,0.02))] transition duration-300 hover:-translate-y-0.5"
              style={{ boxShadow: `0 0 24px ${accents[index]}33` }}
            >
              <CardHeader>
                <CardTitle className="text-sm text-foreground/80">{card.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold" style={{ color: accents[index] }}>
                  {card.value}
                </p>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </AdminShell>
  );
}
