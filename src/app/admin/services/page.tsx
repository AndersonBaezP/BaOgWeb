"use client";

import { FormEvent, useEffect, useState } from "react";
import { AdminShell } from "@/components/admin/AdminShell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { supabase } from "@/lib/supabaseClient";
import { resolveLucideIcon } from "@/lib/lucideIcons";
import type { ServiceRow } from "@/lib/db.types";

type ServiceForm = {
  id?: string;
  title: string;
  description: string;
  icon: string;
  sort_order: number;
  is_active: boolean;
};

const initialForm: ServiceForm = {
  title: "",
  description: "",
  icon: "Code",
  sort_order: 0,
  is_active: true,
};

export default function AdminServicesPage() {
  const [items, setItems] = useState<ServiceRow[]>([]);
  const [form, setForm] = useState<ServiceForm>(initialForm);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadItems = async () => {
    const { data, error: loadError } = await supabase
      .from("services")
      .select("*")
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: false });

    if (loadError) {
      setError(loadError.message);
      return;
    }

    setItems((data ?? []) as ServiceRow[]);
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

    const payload = {
      title: form.title,
      description: form.description,
      icon: form.icon || null,
      sort_order: form.sort_order,
      is_active: form.is_active,
    };

    const query = form.id
      ? supabase.from("services").update(payload).eq("id", form.id)
      : supabase.from("services").insert(payload);

    const { error: saveError } = await query;

    if (saveError) {
      setError(saveError.message);
      setLoading(false);
      return;
    }

    setForm(initialForm);
    await loadItems();
    setLoading(false);
  };

  const handleEdit = (item: ServiceRow) => {
    setForm({
      id: item.id,
      title: item.title,
      description: item.description,
      icon: item.icon ?? "",
      sort_order: item.sort_order,
      is_active: item.is_active,
    });
  };

  const handleDelete = async (id: string) => {
    const confirmed = window.confirm("¿Eliminar este servicio?");
    if (!confirmed) return;

    const { error: deleteError } = await supabase.from("services").delete().eq("id", id);
    if (deleteError) {
      setError(deleteError.message);
      return;
    }

    await loadItems();
  };

  return (
    <AdminShell>
      <h2 className="mb-6 bg-[linear-gradient(100deg,#00f0ff,#ff2bd6,#8bff3d)] bg-clip-text text-2xl font-semibold text-transparent">
        Servicios
      </h2>

      <form
        onSubmit={handleSubmit}
        className="mb-8 grid gap-3 rounded-xl border border-white/15 bg-[linear-gradient(160deg,rgba(255,255,255,0.06),rgba(255,255,255,0.02))] p-4 shadow-[0_0_22px_rgba(0,240,255,0.12)]"
      >
        <Input
          placeholder="Título"
          value={form.title}
          onChange={(event) => setForm({ ...form, title: event.target.value })}
          required
        />
        <textarea
          className="min-h-28 rounded-md border border-white/20 bg-transparent px-3 py-2 text-sm"
          placeholder="Descripción"
          value={form.description}
          onChange={(event) => setForm({ ...form, description: event.target.value })}
          required
        />
        <Input
          placeholder="Icono (ej: Rocket, Server, Database)"
          value={form.icon}
          onChange={(event) => setForm({ ...form, icon: event.target.value })}
        />
        <p className="mt-1 text-xs text-muted-foreground">
          Busca iconos en{" "}
          <a
            href="https://lucide.dev/icons"
            target="_blank"
            rel="noopener noreferrer"
            className="underline text-primary"
          >
            Lucide.dev
          </a>{" "}
          y pega el nombre exacto aquí (ej: &quot;Smartphone&quot;, &quot;Cloud&quot;,
          &quot;Zap&quot;).
        </p>
        <Input
          type="number"
          placeholder="Orden"
          value={form.sort_order}
          onChange={(event) => setForm({ ...form, sort_order: Number(event.target.value) })}
        />

        <label className="flex items-center gap-2 text-sm text-foreground/80">
          <input
            type="checkbox"
            checked={form.is_active}
            onChange={(event) => setForm({ ...form, is_active: event.target.checked })}
          />
          Activo
        </label>

        {error && (
          <p className="rounded-md border border-[#ff2bd6]/35 bg-[#ff2bd6]/10 px-3 py-2 text-sm text-foreground/90">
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

      <div className="overflow-x-auto rounded-xl border border-white/15 bg-[linear-gradient(180deg,rgba(255,255,255,0.04),rgba(255,255,255,0.01))]">
        <table className="min-w-[720px] text-sm md:min-w-full">
          <thead className="bg-[linear-gradient(90deg,rgba(0,240,255,0.16),rgba(255,43,214,0.14),rgba(139,255,61,0.14))] text-left">
            <tr>
              <th className="px-3 py-2">Título</th>
              <th className="px-3 py-2">Icono</th>
              <th className="px-3 py-2">Orden</th>
              <th className="px-3 py-2">Activo</th>
              <th className="px-3 py-2">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item.id} className="border-t border-white/10">
                <td className="px-3 py-2">{item.title}</td>
                <td className="px-3 py-2 flex items-center gap-2">
                  {(() => {
                    const IconComp = resolveLucideIcon(item.icon);
                    return <IconComp className="h-5 w-5 text-primary" />;
                  })()}
                  <span className="text-xs text-muted-foreground">{item.icon}</span>
                </td>
                <td className="px-3 py-2">{item.sort_order}</td>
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
    </AdminShell>
  );
}
