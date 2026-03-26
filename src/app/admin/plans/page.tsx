"use client";

import { FormEvent, useEffect, useState } from "react";
import { AdminShell } from "@/components/admin/AdminShell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { supabase } from "@/lib/supabaseClient";
import type { PlanRow } from "@/lib/db.types";

type PlanForm = {
  id?: string;
  name: string;
  price: string;
  offer_price: string;
  discount_percentage: string;
  pricing_section:
    | "auto"
    | "ofertas"
    | "paginas-web"
    | "tesis"
    | "canva-educativo"
    | "help-desk"
    | "driver-booster"
    | "streaming"
    | "antivirus"
    | "otros-planes";
  billing_period: string;
  featuresText: string;
  is_basic: boolean;
  is_standard: boolean;
  is_premium: boolean;
  is_popular: boolean;
  sort_order: number;
  is_active: boolean;
};

type PlanSectionId =
  | "paginas-web"
  | "ofertas"
  | "tesis"
  | "help-desk"
  | "canva-educativo"
  | "driver-booster"
  | "streaming"
  | "antivirus"
  | "otros-planes"
  | "sin-seccion";

const adminSectionOrder: PlanSectionId[] = [
  "paginas-web",
  "ofertas",
  "tesis",
  "help-desk",
  "canva-educativo",
  "driver-booster",
  "streaming",
  "antivirus",
  "otros-planes",
  "sin-seccion",
];

const sectionLabels: Record<PlanSectionId, string> = {
  "paginas-web": "Páginas Web",
  ofertas: "Ofertas",
  tesis: "Tesis",
  "help-desk": "Help Desk",
  "canva-educativo": "Canva Educativo",
  "driver-booster": "Driver Booster",
  streaming: "Streaming",
  antivirus: "Antivirus",
  "otros-planes": "Otros Servicios",
  "sin-seccion": "Sin sección",
};

const normalizeText = (value: string) =>
  value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();

const containsAny = (source: string, terms: string[]) =>
  terms.some((term) => source.includes(normalizeText(term)));

const resolvePlanSectionForAdmin = (plan: PlanRow): PlanSectionId => {
  const explicitSection = String(plan.pricing_section ?? "").trim() as PlanSectionId;
  if (adminSectionOrder.includes(explicitSection) && explicitSection !== "sin-seccion") {
    return explicitSection;
  }

  const searchableText = normalizeText(`${plan.name} ${plan.features.join(" ")}`);
  const discount = Number(plan.discount_percentage ?? 0);
  const hasOfferPrice = plan.offer_price !== null && plan.offer_price !== undefined;
  const hasOriginalPrice = plan.original_price !== null && plan.original_price !== undefined;
  const hasOffer = discount > 0 || hasOfferPrice || hasOriginalPrice;

  if (hasOffer) {
    return "ofertas";
  }

  if (
    containsAny(searchableText, [
      "web",
      "pagina",
      "página",
      "landing",
      "ecommerce",
      "e-commerce",
      "tienda",
      "seo",
    ])
  ) {
    return "paginas-web";
  }

  if (containsAny(searchableText, ["tesis", "trabajo de grado", "monografia"])) {
    return "tesis";
  }

  if (containsAny(searchableText, ["help desk", "helpdesk", "mesa de ayuda", "soporte"])) {
    return "help-desk";
  }

  if (containsAny(searchableText, ["canva educativo", "canva", "diseno educativo"])) {
    return "canva-educativo";
  }

  if (containsAny(searchableText, ["driver booster", "drivers", "controladores"])) {
    return "driver-booster";
  }

  if (containsAny(searchableText, ["streaming", "iptv", "ott", "tv", "canales"])) {
    return "streaming";
  }

  if (containsAny(searchableText, ["antivirus", "ciberseguridad", "seguridad", "proteccion"])) {
    return "antivirus";
  }

  return "otros-planes";
};

const initialForm: PlanForm = {
  name: "",
  price: "",
  offer_price: "",
  discount_percentage: "",
  pricing_section: "auto",
  billing_period: "mes",
  featuresText: "",
  is_basic: false,
  is_standard: false,
  is_premium: false,
  is_popular: false,
  sort_order: 0,
  is_active: true,
};

const toInputDecimal = (value: number | null | undefined) => {
  if (value === null || value === undefined || Number.isNaN(Number(value))) {
    return "";
  }

  return Number(value).toFixed(2);
};

const parseDecimalInput = (value: string) => {
  const normalized = value.replace(/\s/g, "").replace(/,/g, ".").trim();

  if (!normalized) {
    return null;
  }

  const parsed = Number(normalized);
  return Number.isFinite(parsed) ? parsed : null;
};

export default function AdminPlansPage() {
  const [items, setItems] = useState<PlanRow[]>([]);
  const [form, setForm] = useState<PlanForm>(initialForm);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadItems = async () => {
    const { data, error: loadError } = await supabase
      .from("plans")
      .select("*")
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: false });

    if (loadError) {
      setError(loadError.message);
      return;
    }

    setItems((data ?? []) as PlanRow[]);
  };

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      void loadItems();
    }, 0);

    return () => window.clearTimeout(timeoutId);
  }, []);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    setError(null);

    const parsedBasePrice = parseDecimalInput(form.price);
    if (parsedBasePrice === null || parsedBasePrice <= 0) {
      setError("Ingresa un precio base válido. Puedes usar coma o punto (ej: 30,00 o 30.00).");
      setLoading(false);
      return;
    }

    const parsedOfferPrice = parseDecimalInput(form.offer_price);
    const parsedDiscount = parseDecimalInput(form.discount_percentage);

    const features = form.featuresText
      .split("\n")
      .map((item) => item.trim())
      .filter(Boolean);
    const normalizedDiscount =
      parsedDiscount !== null ? Math.min(100, Math.max(0, parsedDiscount)) : null;

    const payload = {
      name: form.name,
      price: parsedBasePrice,
      original_price: parsedOfferPrice !== null ? parsedBasePrice : null,
      offer_price: parsedOfferPrice,
      discount_percentage: normalizedDiscount && normalizedDiscount > 0 ? normalizedDiscount : null,
      pricing_section: form.pricing_section === "auto" ? null : form.pricing_section,
      billing_period: form.billing_period,
      features,
      is_basic: form.is_basic,
      is_standard: form.is_standard,
      is_premium: form.is_premium,
      is_popular: form.is_popular,
      sort_order: form.sort_order,
      is_active: form.is_active,
    };

    const firstQuery = form.id
      ? supabase.from("plans").update(payload).eq("id", form.id)
      : supabase.from("plans").insert(payload);

    const { error: saveError } = await firstQuery;

    if (saveError) {
      const fullErrorText = `${saveError.message} ${saveError.details ?? ""} ${saveError.hint ?? ""}`;
      const hasMissingColumns =
        saveError.code === "42703" || /column\s+.+\s+does not exist/i.test(fullErrorText);
      const hasSchemaCacheMissingColumns =
        saveError.code === "PGRST204" ||
        /schema cache/i.test(fullErrorText) ||
        /could not find the 'offer_price' column of 'plans'/i.test(fullErrorText) ||
        /could not find the 'original_price' column of 'plans'/i.test(fullErrorText);

      if (hasMissingColumns || hasSchemaCacheMissingColumns) {
        setError(
          "Tu tabla plans aún no tiene columnas nuevas (o PostgREST no recargó el schema). Ejecuta en Supabase SQL Editor:\n\n" +
            "alter table public.plans add column if not exists is_standard boolean not null default false;\n" +
            "alter table public.plans add column if not exists original_price numeric(10,2);\n" +
            "alter table public.plans add column if not exists offer_price numeric(10,2);\n" +
            "alter table public.plans add column if not exists discount_percentage numeric(5,2);\n" +
            "alter table public.plans add column if not exists pricing_section text;\n\n" +
            "Luego refresca la página /admin/plans (si persiste, espera 10-30s y vuelve a intentar)."
        );
        setLoading(false);
        return;
      }

      const hasPricingSectionConstraintError =
        saveError.code === "23514" &&
        /pricing_section|plans_pricing_section_check/i.test(fullErrorText);

      if (hasPricingSectionConstraintError) {
        setError(
          "La sección seleccionada no está permitida por la constraint de Supabase. Actualiza plans_pricing_section_check con los nuevos valores de sección."
        );
        setLoading(false);
        return;
      }

      setError(saveError.message || "No se pudo guardar el plan.");
      setLoading(false);
      return;
    }

    setForm(initialForm);
    await loadItems();
    setLoading(false);
  };

  const handleEdit = (item: PlanRow) => {
    setForm({
      id: item.id,
      name: item.name,
      price: toInputDecimal(Number(item.price)),
      offer_price: toInputDecimal(item.offer_price),
      discount_percentage:
        item.discount_percentage !== null && item.discount_percentage !== undefined
          ? String(Number(item.discount_percentage))
          : "",
      pricing_section: item.pricing_section ?? "auto",
      billing_period: item.billing_period,
      featuresText: item.features.join("\n"),
      is_basic: !!item.is_basic,
      is_standard: !!item.is_standard,
      is_premium: !!item.is_premium,
      is_popular: item.is_popular,
      sort_order: item.sort_order,
      is_active: item.is_active,
    });
  };

  const handleDelete = async (id: string) => {
    const confirmed = window.confirm("¿Eliminar este plan?");
    if (!confirmed) return;

    const { error: deleteError } = await supabase.from("plans").delete().eq("id", id);
    if (deleteError) {
      setError(deleteError.message);
      return;
    }

    await loadItems();
  };

  const groupedPlans = adminSectionOrder
    .map((sectionId) => ({
      sectionId,
      title: sectionLabels[sectionId],
      plans: items.filter((item) => resolvePlanSectionForAdmin(item) === sectionId),
    }))
    .filter((section) => section.plans.length > 0);

  return (
    <AdminShell>
      <h2 className="mb-6 bg-[linear-gradient(100deg,#00f0ff,#ff2bd6,#8bff3d)] bg-clip-text text-2xl font-semibold text-transparent">
        Planes
      </h2>

      <form
        onSubmit={handleSubmit}
        className="mb-8 grid gap-3 rounded-xl border border-white/15 bg-[linear-gradient(160deg,rgba(255,255,255,0.06),rgba(255,255,255,0.02))] p-4 shadow-[0_0_22px_rgba(255,43,214,0.14)]"
      >
        <Input
          placeholder="Nombre"
          value={form.name}
          onChange={(event) => setForm({ ...form, name: event.target.value })}
          required
        />
        <label className="grid gap-1 text-sm text-foreground/85">
          Precio base
          <Input
            type="text"
            inputMode="decimal"
            placeholder="Ej: 30,00"
            value={form.price}
            onChange={(event) => setForm({ ...form, price: event.target.value })}
            required
          />
        </label>
        <label className="grid gap-1 text-sm text-foreground/85">
          Precio oferta (manual)
          <Input
            type="text"
            inputMode="decimal"
            placeholder="Ej: 19,99"
            value={form.offer_price}
            onChange={(event) => setForm({ ...form, offer_price: event.target.value })}
          />
        </label>
        <label className="grid gap-1 text-sm text-foreground/85">
          Descuento (%) (opcional)
          <Input
            type="text"
            inputMode="decimal"
            placeholder="Ej: 20"
            value={form.discount_percentage}
            onChange={(event) => setForm({ ...form, discount_percentage: event.target.value })}
          />
        </label>
        <p className="text-xs text-foreground/65">
          Si llenas “Precio oferta”, se usará ese valor exacto (ej: 19,99) en lugar del cálculo por
          porcentaje.
        </p>
        <label className="grid gap-1 text-sm text-foreground/85">
          Sección en Precios
          <select
            className="h-10 rounded-md border border-white/20 bg-transparent px-3 text-sm"
            value={form.pricing_section}
            onChange={(event) =>
              setForm({
                ...form,
                pricing_section: event.target.value as PlanForm["pricing_section"],
              })
            }
          >
            <option value="auto">Automático</option>
            <option value="ofertas">Ofertas</option>
            <option value="paginas-web">Páginas Web</option>
            <option value="tesis">Tesis</option>
            <option value="canva-educativo">Canva Educativo</option>
            <option value="help-desk">Help Desk</option>
            <option value="driver-booster">Driver Booster</option>
            <option value="streaming">Streaming</option>
            <option value="antivirus">Antivirus</option>
            <option value="otros-planes">Otros Servicios</option>
          </select>
        </label>
        <Input
          placeholder="Periodo (mes, único, etc.)"
          value={form.billing_period}
          onChange={(event) => setForm({ ...form, billing_period: event.target.value })}
          required
        />
        <textarea
          className="min-h-28 rounded-md border border-white/20 bg-transparent px-3 py-2 text-sm"
          placeholder="Features (una por línea)"
          value={form.featuresText}
          onChange={(event) => setForm({ ...form, featuresText: event.target.value })}
          required
        />
        <Input
          type="number"
          placeholder="Orden"
          value={form.sort_order}
          onChange={(event) => setForm({ ...form, sort_order: Number(event.target.value) })}
        />

        <label className="flex items-center gap-2 text-sm text-foreground/80">
          <input
            type="checkbox"
            checked={form.is_basic}
            onChange={(event) => setForm({ ...form, is_basic: event.target.checked })}
          />
          Básico
        </label>

        <label className="flex items-center gap-2 text-sm text-foreground/80">
          <input
            type="checkbox"
            checked={form.is_standard}
            onChange={(event) => setForm({ ...form, is_standard: event.target.checked })}
          />
          Estándar
        </label>

        <label className="flex items-center gap-2 text-sm text-foreground/80">
          <input
            type="checkbox"
            checked={form.is_premium}
            onChange={(event) => setForm({ ...form, is_premium: event.target.checked })}
          />
          Premium
        </label>

        <label className="flex items-center gap-2 text-sm text-foreground/80">
          <input
            type="checkbox"
            checked={form.is_popular}
            onChange={(event) => setForm({ ...form, is_popular: event.target.checked })}
          />
          Más popular
        </label>

        <label className="flex items-center gap-2 text-sm text-foreground/80">
          <input
            type="checkbox"
            checked={form.is_active}
            onChange={(event) => setForm({ ...form, is_active: event.target.checked })}
          />
          Activo
        </label>

        {error && (
          <p className="whitespace-pre-line rounded-md border border-[#ff2bd6]/35 bg-[#ff2bd6]/10 px-3 py-2 text-sm text-foreground/90">
            {error}
          </p>
        )}

        <div className="flex flex-wrap gap-2">
          <Button
            type="submit"
            disabled={loading}
            className="border-none bg-[linear-gradient(110deg,#00f0ff,#8bff3d)] text-black shadow-[0_0_20px_rgba(0,240,255,0.35)] hover:brightness-110"
          >
            {form.id ? "Actualizar" : "Crear"}
          </Button>
          {form.id && (
            <Button
              type="button"
              variant="outline"
              className="border-[#ff2bd6]/40 text-[#ff9ef1] hover:bg-[#ff2bd6]/12"
              onClick={() => setForm(initialForm)}
            >
              Cancelar edición
            </Button>
          )}
        </div>
      </form>

      <div className="space-y-6">
        {groupedPlans.length === 0 ? (
          <div className="rounded-lg border border-white/15 bg-white/5 px-4 py-6 text-sm text-foreground/80">
            No hay planes registrados.
          </div>
        ) : (
          groupedPlans.map((group) => (
            <section key={group.sectionId} className="space-y-3">
              <h3 className="text-lg font-semibold text-primary">
                {group.title}
                <span className="ml-2 text-sm font-medium text-foreground/70">
                  ({group.plans.length})
                </span>
              </h3>

              <div className="overflow-x-auto rounded-xl border border-white/15 bg-[linear-gradient(180deg,rgba(255,255,255,0.04),rgba(255,255,255,0.01))]">
                <table className="min-w-[1100px] text-sm md:min-w-full">
                  <thead className="bg-[linear-gradient(90deg,rgba(0,240,255,0.16),rgba(255,43,214,0.14),rgba(139,255,61,0.14))] text-left">
                    <tr>
                      <th className="px-3 py-2">Nombre</th>
                      <th className="px-3 py-2">Precio</th>
                      <th className="px-3 py-2">Oferta</th>
                      <th className="px-3 py-2">Desc.</th>
                      <th className="px-3 py-2">Sección</th>
                      <th className="px-3 py-2">Periodo</th>
                      <th className="px-3 py-2">Básico</th>
                      <th className="px-3 py-2">Estándar</th>
                      <th className="px-3 py-2">Premium</th>
                      <th className="px-3 py-2">Popular</th>
                      <th className="px-3 py-2">Activo</th>
                      <th className="px-3 py-2">Acciones</th>
                    </tr>
                  </thead>
                  <tbody>
                    {group.plans.map((item) => (
                      <tr key={item.id} className="border-t border-white/10">
                        <td className="px-3 py-2">{item.name}</td>
                        <td className="px-3 py-2">${Number(item.price).toFixed(2)}</td>
                        <td className="px-3 py-2">
                          {item.offer_price !== null && item.offer_price !== undefined
                            ? `$${Number(item.offer_price).toFixed(2)}`
                            : "-"}
                        </td>
                        <td className="px-3 py-2">
                          {item.discount_percentage && Number(item.discount_percentage) > 0
                            ? `${Number(item.discount_percentage)}%`
                            : "-"}
                        </td>
                        <td className="px-3 py-2">{item.pricing_section ?? "Auto"}</td>
                        <td className="px-3 py-2">{item.billing_period}</td>
                        <td className="px-3 py-2">{item.is_basic ? "Sí" : "No"}</td>
                        <td className="px-3 py-2">{item.is_standard ? "Sí" : "No"}</td>
                        <td className="px-3 py-2">{item.is_premium ? "Sí" : "No"}</td>
                        <td className="px-3 py-2">{item.is_popular ? "Sí" : "No"}</td>
                        <td className="px-3 py-2">{item.is_active ? "Sí" : "No"}</td>
                        <td className="px-3 py-2">
                          <div className="flex flex-wrap gap-2">
                            <Button size="sm" variant="outline" onClick={() => handleEdit(item)}>
                              Editar
                            </Button>
                            <Button
                              size="sm"
                              variant="outline"
                              className="border-[#ff2bd6]/40 text-[#ff9ef1] hover:bg-[#ff2bd6]/12 hover:text-[#ffd2f8]"
                              onClick={() => handleDelete(item.id)}
                            >
                              Quitar
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          ))
        )}
      </div>
    </AdminShell>
  );
}
