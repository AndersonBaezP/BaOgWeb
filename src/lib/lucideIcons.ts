import * as LucideIcons from "lucide-react";
import type { LucideIcon } from "lucide-react";

const lucideIconMap = LucideIcons as unknown as Record<string, LucideIcon>;

const normalizeIconName = (value: string) => value.replace(/[^a-zA-Z0-9]/g, "").toLowerCase();

const isRenderableIcon = (value: unknown): value is LucideIcon => {
  if (!value) return false;
  return typeof value === "function" || typeof value === "object";
};

const normalizedIconMap = new Map<string, LucideIcon>();

for (const [name, icon] of Object.entries(lucideIconMap)) {
  if (/^[A-Z]/.test(name) && isRenderableIcon(icon)) {
    normalizedIconMap.set(normalizeIconName(name), icon);
  }
}

export const resolveLucideIcon = (iconName?: string | null): LucideIcon => {
  const trimmedName = (iconName ?? "").trim();

  if (!trimmedName) {
    return LucideIcons.Code as LucideIcon;
  }

  const exactMatch = lucideIconMap[trimmedName];
  if (isRenderableIcon(exactMatch)) {
    return exactMatch;
  }

  return normalizedIconMap.get(normalizeIconName(trimmedName)) ?? (LucideIcons.Code as LucideIcon);
};
