"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { supabase, withSupabaseAuthRetry } from "@/lib/supabaseClient";
import { isCurrentUserAdmin } from "@/lib/adminAuth";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const verifyAccess = async () => {
      if (pathname === "/admin/login") {
        setReady(true);
        return;
      }

      const {
        data: { session },
      } = await withSupabaseAuthRetry(() => supabase.auth.getSession());

      if (!session) {
        router.replace("/admin/login");
        return;
      }

      const admin = await isCurrentUserAdmin();
      if (!admin) {
        router.replace("/admin/login");
        return;
      }

      setReady(true);
    };

    verifyAccess();
  }, [pathname, router]);

  if (!ready) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center bg-[radial-gradient(circle_at_20%_20%,rgba(0,240,255,0.2),transparent_32%),radial-gradient(circle_at_80%_28%,rgba(255,43,214,0.2),transparent_34%),radial-gradient(circle_at_55%_82%,rgba(139,255,61,0.14),transparent_36%)] text-foreground/80">
        Verificando acceso...
      </div>
    );
  }

  return (
    <div className="relative min-h-screen overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute inset-0 z-0">
        <div className="absolute -left-20 top-24 h-72 w-72 rounded-full bg-[#00f0ff]/18 blur-[90px]" />
        <div className="absolute right-[-4rem] top-24 h-80 w-80 rounded-full bg-[#ff2bd6]/18 blur-[100px]" />
        <div className="absolute bottom-[-7rem] left-1/3 h-96 w-96 rounded-full bg-[#8bff3d]/12 blur-[120px]" />
      </div>
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0 flex items-center justify-center"
      >
        <div className="relative h-[24rem] w-[24rem] opacity-[0.16] md:h-[36rem] md:w-[36rem] lg:h-[48rem] lg:w-[48rem]">
          <Image
            src="/images/logo1.svg"
            alt=""
            fill
            sizes="(max-width: 768px) 24rem, (max-width: 1024px) 36rem, 48rem"
            className="object-contain [filter:drop-shadow(0_0_30px_rgba(0,240,255,0.22))_drop-shadow(0_0_28px_rgba(255,43,214,0.16))]"
          />
        </div>
      </div>
      <div className="relative z-10">{children}</div>
    </div>
  );
}
