"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { Eye, EyeOff } from "lucide-react";
import { isSupabaseLockTimeoutError, supabase, withSupabaseAuthRetry } from "@/lib/supabaseClient";
import { isCurrentUserAdmin } from "@/lib/adminAuth";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    setError(null);

    let signInError: { message: string } | null = null;

    try {
      const result = await withSupabaseAuthRetry(() =>
        supabase.auth.signInWithPassword({
          email,
          password,
        })
      );
      signInError = result.error;
    } catch (error) {
      if (isSupabaseLockTimeoutError(error)) {
        setError("La sesión está ocupada temporalmente. Intenta de nuevo en 1 segundo.");
      } else {
        setError("No se pudo iniciar sesión. Intenta nuevamente.");
      }
      setLoading(false);
      return;
    }

    if (signInError) {
      setError(signInError.message);
      setLoading(false);
      return;
    }

    const admin = await isCurrentUserAdmin();
    if (!admin) {
      await supabase.auth.signOut();
      setError("Tu usuario no tiene rol admin.");
      setLoading(false);
      return;
    }

    router.replace("/admin");
  };

  return (
    <div className="mx-auto flex min-h-[70vh] max-w-md items-center px-4">
      <Card className="w-full border-primary/20 bg-background/60">
        <CardHeader>
          <CardTitle className="text-2xl text-primary">Acceso Admin</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={onSubmit} className="space-y-4">
            <div className="space-y-2">
              <label htmlFor="email" className="text-sm text-foreground/80">
                Email
              </label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="password" className="text-sm text-foreground/80">
                Contraseña
              </label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  className="pr-10"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute inset-y-0 right-0 flex w-10 items-center justify-center text-foreground/65 transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60"
                  aria-label={showPassword ? "Ocultar contraseña" : "Mostrar contraseña"}
                  aria-pressed={showPassword}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {error && <p className="text-sm text-foreground/80">{error}</p>}

            <Button type="submit" disabled={loading} className="w-full">
              {loading ? "Entrando..." : "Entrar"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
