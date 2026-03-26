"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { supabase } from "@/lib/supabaseClient";

const links = [
  { href: "/admin", label: "Resumen" },
  { href: "/admin/services", label: "Servicios" },
  { href: "/admin/plans", label: "Planes" },
  { href: "/admin/portfolio", label: "Portafolio" },
  { href: "/admin/leads", label: "Prospectos" },
];

export function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.replace("/admin/login");
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-background text-foreground">
      <div aria-hidden className="pointer-events-none absolute inset-0 z-0">
        <div className="absolute -left-24 top-16 h-72 w-72 rounded-full bg-[#00f0ff]/20 blur-[90px]" />
        <div className="absolute right-[-5rem] top-32 h-80 w-80 rounded-full bg-[#ff2bd6]/20 blur-[110px]" />
        <div className="absolute bottom-[-7rem] left-1/3 h-96 w-96 rounded-full bg-[#8bff3d]/15 blur-[120px]" />
      </div>
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0 flex items-center justify-center"
      >
        <div className="relative h-[24rem] w-[24rem] opacity-[0.12] md:h-[36rem] md:w-[36rem] lg:h-[48rem] lg:w-[48rem]">
          <Image
            src="/images/logo1.svg"
            alt=""
            fill
            sizes="(max-width: 768px) 24rem, (max-width: 1024px) 36rem, 48rem"
            className="object-contain [filter:drop-shadow(0_0_34px_rgba(0,240,255,0.18))]"
          />
        </div>
      </div>

      <header className="relative z-10 border-b border-white/10 bg-[linear-gradient(90deg,rgba(0,240,255,0.09),rgba(255,43,214,0.09),rgba(139,255,61,0.08))] backdrop-blur-md">
        <div className="mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-4">
          <div className="flex items-center gap-2">
            <span className="inline-flex h-2.5 w-2.5 rounded-full bg-[#8bff3d] shadow-[0_0_10px_rgba(139,255,61,0.9)]" />
            <h1 className="bg-[linear-gradient(100deg,#00f0ff,#ff2bd6,#8bff3d)] bg-clip-text text-xl font-semibold text-transparent">
              Panel Admin
            </h1>
          </div>
          <Button
            onClick={handleLogout}
            className="w-full border-none bg-[linear-gradient(110deg,#00f0ff,#ff2bd6)] text-black shadow-[0_0_24px_rgba(255,43,214,0.35)] hover:brightness-110 sm:w-auto"
          >
            Cerrar sesión
          </Button>
        </div>
      </header>

      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 gap-6 px-4 py-6 md:grid-cols-[220px_1fr]">
        <aside className="overflow-x-auto rounded-xl border border-white/15 bg-[linear-gradient(160deg,rgba(255,255,255,0.06),rgba(255,255,255,0.02))] p-3 shadow-[0_0_22px_rgba(0,240,255,0.12)]">
          <nav className="flex min-w-max gap-2 md:min-w-0 md:flex-col">
            {links.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`whitespace-nowrap rounded-lg px-3 py-2 text-sm transition-all duration-300 ${
                    active
                      ? "bg-[linear-gradient(100deg,#00f0ff,#ff2bd6)] text-black shadow-[0_0_18px_rgba(0,240,255,0.36)]"
                      : "text-foreground/85 hover:bg-[linear-gradient(100deg,rgba(0,240,255,0.15),rgba(255,43,214,0.14))] hover:text-white"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
        </aside>

        <main className="min-w-0 rounded-xl border border-white/12 bg-[linear-gradient(160deg,rgba(5,10,20,0.78),rgba(8,8,16,0.68))] p-4 shadow-[0_0_24px_rgba(255,43,214,0.12)] md:p-5">
          {children}
        </main>
      </div>
    </div>
  );
}
