import { createClient, navigatorLock, processLock } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "https://placeholder.supabase.co";
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "placeholder-anon-key";
const usingPlaceholders =
  supabaseUrl === "https://placeholder.supabase.co" || supabaseAnonKey === "placeholder-anon-key";

export const isSupabaseConfigured = !usingPlaceholders;
const AUTH_LOCK_ACQUIRE_TIMEOUT_MS = 2_000;

if (
  typeof window !== "undefined" &&
  (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY)
) {
  console.warn("Faltan NEXT_PUBLIC_SUPABASE_URL y/o NEXT_PUBLIC_SUPABASE_ANON_KEY.");
}

if (typeof window !== "undefined" && usingPlaceholders) {
  console.warn(
    "Supabase está usando placeholders. Configura NEXT_PUBLIC_SUPABASE_URL y NEXT_PUBLIC_SUPABASE_ANON_KEY en .env.local"
  );
}

const AUTH_LOCK_TIMEOUT_TEXT = "lock";

function hasAcquireTimeoutFlag(error: unknown): error is { isAcquireTimeout: true } {
  return (
    typeof error === "object" &&
    error !== null &&
    "isAcquireTimeout" in error &&
    (error as { isAcquireTimeout?: unknown }).isAcquireTimeout === true
  );
}

export function isSupabaseLockTimeoutError(error: unknown): boolean {
  if (!error) {
    return false;
  }

  if (hasAcquireTimeoutFlag(error)) {
    return true;
  }

  if (typeof error === "string") {
    return error.toLowerCase().includes(AUTH_LOCK_TIMEOUT_TEXT);
  }

  if (error instanceof Error) {
    return error.message.toLowerCase().includes(AUTH_LOCK_TIMEOUT_TEXT);
  }

  if (typeof error === "object" && "message" in error) {
    const message = (error as { message?: unknown }).message;
    return typeof message === "string" && message.toLowerCase().includes(AUTH_LOCK_TIMEOUT_TEXT);
  }

  return false;
}

async function authLock<R>(
  name: string,
  acquireTimeout: number,
  operation: () => Promise<R>
): Promise<R> {
  const timeout =
    acquireTimeout > 0 ? Math.min(acquireTimeout, AUTH_LOCK_ACQUIRE_TIMEOUT_MS) : acquireTimeout;

  if (typeof navigator !== "undefined" && "locks" in navigator) {
    try {
      return await navigatorLock(name, timeout, operation);
    } catch (error) {
      if (!isSupabaseLockTimeoutError(error)) {
        throw error;
      }
    }
  }

  return processLock(name, timeout, operation);
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: true,
    // Avoid collisions with other local apps/projects using the same Supabase project.
    storageKey: "paginaweb-auth-token",
    // Use a safer fallback when the browser's LockManager gets stuck.
    lock: authLock,
  },
});

function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function withSupabaseAuthRetry<T>(operation: () => Promise<T>): Promise<T> {
  try {
    return await operation();
  } catch (error) {
    if (!isSupabaseLockTimeoutError(error)) {
      throw error;
    }

    // Small backoff for temporary auth lock contention.
    await sleep(250);
    return operation();
  }
}
