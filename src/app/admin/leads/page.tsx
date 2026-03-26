"use client";

import { useEffect, useState } from "react";
import { AdminShell } from "@/components/admin/AdminShell";
import { supabase } from "@/lib/supabaseClient";
import type { LeadRow } from "@/lib/db.types";

const statusOptions = ["new", "contacted", "qualified", "closed"];

export default function AdminLeadsPage() {
  const [items, setItems] = useState<LeadRow[]>([]);
  const [error, setError] = useState<string | null>(null);

  const loadItems = async () => {
    const { data, error: loadError } = await supabase
      .from("leads")
      .select("*")
      .order("created_at", { ascending: false });

    if (loadError) {
      setError(loadError.message);
      return;
    }

    setItems((data ?? []) as LeadRow[]);
  };

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      void loadItems();
    }, 0);

    return () => window.clearTimeout(timeoutId);
  }, []);

  const updateStatus = async (id: string, status: string) => {
    const { error: updateError } = await supabase.from("leads").update({ status }).eq("id", id);

    if (updateError) {
      setError(updateError.message);
      return;
    }

    await loadItems();
  };

  return (
    <AdminShell>
      <h2 className="mb-6 bg-[linear-gradient(100deg,#00f0ff,#ff2bd6,#8bff3d)] bg-clip-text text-2xl font-semibold text-transparent">
        Prospectos
      </h2>
      {error && (
        <p className="mb-3 rounded-md border border-[#ff2bd6]/35 bg-[#ff2bd6]/10 px-3 py-2 text-sm text-foreground/90">
          {error}
        </p>
      )}

      <div className="overflow-x-auto rounded-xl border border-white/15 bg-[linear-gradient(180deg,rgba(255,255,255,0.04),rgba(255,255,255,0.01))]">
        <table className="min-w-[820px] text-sm md:min-w-full">
          <thead className="bg-[linear-gradient(90deg,rgba(0,240,255,0.16),rgba(255,43,214,0.14),rgba(139,255,61,0.14))] text-left">
            <tr>
              <th className="px-3 py-2">Fecha</th>
              <th className="px-3 py-2">Nombre</th>
              <th className="px-3 py-2">Email</th>
              <th className="px-3 py-2">Mensaje</th>
              <th className="px-3 py-2">Estado</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item.id} className="border-t border-white/10 align-top">
                <td className="px-3 py-2">{new Date(item.created_at).toLocaleString()}</td>
                <td className="px-3 py-2">{item.full_name}</td>
                <td className="px-3 py-2">{item.email}</td>
                <td className="max-w-md break-words px-3 py-2 text-foreground/80">
                  {item.message}
                </td>
                <td className="px-3 py-2">
                  <select
                    className="rounded-md border border-[#00f0ff]/35 bg-background/90 px-2 py-1 text-foreground outline-none transition focus:ring-2 focus:ring-[#00f0ff]/40"
                    value={item.status}
                    onChange={(event) => updateStatus(item.id, event.target.value)}
                  >
                    {statusOptions.map((status) => (
                      <option key={status} value={status}>
                        {status}
                      </option>
                    ))}
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AdminShell>
  );
}
