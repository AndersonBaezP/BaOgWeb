"use client";

import React, { useState } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import Link from "next/link";

interface ServiceCardProps {
  title: string;
  description: string;
  icon: React.ElementType; // Icon component
  delay: number;
  color?:
    | "cyan"
    | "purple"
    | "lime"
    | "sunset"
    | "ocean"
    | "rose"
    | "gold"
    | "mint"
    | "cobalt"
    | "coral"
    | "emerald"
    | "violet";
  href?: string;
  ctaText?: string;
}

const ServiceCard: React.FC<ServiceCardProps> = ({
  title,
  description,
  icon: Icon,
  delay,
  color = "cyan",
  href,
  ctaText = "Ver planes →",
}) => {
  const shouldReduceMotion = useReducedMotion();
  const [isHovered, setIsHovered] = useState(false);

  const mouseX = useMotionValue(50);
  const mouseY = useMotionValue(50);
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);

  const smoothX = useSpring(mouseX, { stiffness: 260, damping: 28, mass: 0.35 });
  const smoothY = useSpring(mouseY, { stiffness: 260, damping: 28, mass: 0.35 });

  const colorMap = {
    cyan: {
      text: "text-primary",
      border: "border-primary/70",
      rim: "border-primary/80",
      trace: "rgba(0, 240, 255, 0.95)",
      sideGlow: "rgba(0, 240, 255, 0.36)",
      glow: "hover:shadow-neon-cyan focus-visible:shadow-neon-cyan",
      ring: "focus-visible:ring-primary/60",
      iconBg: "from-primary/20 via-primary/10 to-transparent",
      spotlight: "rgba(0, 240, 255, 0.34)",
      edgeGlow: "from-primary/35 via-primary/10 to-transparent",
    },
    purple: {
      text: "text-secondary",
      border: "border-secondary/70",
      rim: "border-secondary/80",
      trace: "rgba(255, 0, 234, 0.95)",
      sideGlow: "rgba(255, 0, 234, 0.36)",
      glow: "hover:shadow-neon-magenta focus-visible:shadow-neon-magenta",
      ring: "focus-visible:ring-secondary/60",
      iconBg: "from-secondary/20 via-secondary/10 to-transparent",
      spotlight: "rgba(255, 0, 234, 0.34)",
      edgeGlow: "from-secondary/35 via-secondary/10 to-transparent",
    },
    lime: {
      text: "text-accent",
      border: "border-accent/70",
      rim: "border-accent/80",
      trace: "rgba(57, 255, 20, 0.95)",
      sideGlow: "rgba(57, 255, 20, 0.36)",
      glow: "hover:shadow-neon-green focus-visible:shadow-neon-green",
      ring: "focus-visible:ring-accent/60",
      iconBg: "from-accent/20 via-accent/10 to-transparent",
      spotlight: "rgba(57, 255, 20, 0.3)",
      edgeGlow: "from-accent/35 via-accent/10 to-transparent",
    },
    sunset: {
      text: "text-[#ff9b2f]",
      border: "border-[#ff9b2f]/70",
      rim: "border-[#ff9b2f]/80",
      trace: "rgba(255, 155, 47, 0.95)",
      sideGlow: "rgba(255, 155, 47, 0.36)",
      glow: "hover:shadow-[0_0_26px_rgba(255,155,47,0.45)] focus-visible:shadow-[0_0_26px_rgba(255,155,47,0.45)]",
      ring: "focus-visible:ring-[#ff9b2f]/60",
      iconBg: "from-[#ff9b2f]/20 via-[#ff9b2f]/10 to-transparent",
      spotlight: "rgba(255, 155, 47, 0.34)",
      edgeGlow: "from-[#ff9b2f]/35 via-[#ff9b2f]/10 to-transparent",
    },
    ocean: {
      text: "text-[#3ec7ff]",
      border: "border-[#3ec7ff]/70",
      rim: "border-[#3ec7ff]/80",
      trace: "rgba(62, 199, 255, 0.95)",
      sideGlow: "rgba(62, 199, 255, 0.34)",
      glow: "hover:shadow-[0_0_26px_rgba(62,199,255,0.45)] focus-visible:shadow-[0_0_26px_rgba(62,199,255,0.45)]",
      ring: "focus-visible:ring-[#3ec7ff]/60",
      iconBg: "from-[#3ec7ff]/20 via-[#3ec7ff]/10 to-transparent",
      spotlight: "rgba(62, 199, 255, 0.32)",
      edgeGlow: "from-[#3ec7ff]/35 via-[#3ec7ff]/10 to-transparent",
    },
    rose: {
      text: "text-[#ff5ebf]",
      border: "border-[#ff5ebf]/70",
      rim: "border-[#ff5ebf]/80",
      trace: "rgba(255, 94, 191, 0.95)",
      sideGlow: "rgba(255, 94, 191, 0.34)",
      glow: "hover:shadow-[0_0_26px_rgba(255,94,191,0.45)] focus-visible:shadow-[0_0_26px_rgba(255,94,191,0.45)]",
      ring: "focus-visible:ring-[#ff5ebf]/60",
      iconBg: "from-[#ff5ebf]/20 via-[#ff5ebf]/10 to-transparent",
      spotlight: "rgba(255, 94, 191, 0.32)",
      edgeGlow: "from-[#ff5ebf]/35 via-[#ff5ebf]/10 to-transparent",
    },
    gold: {
      text: "text-[#ffd35e]",
      border: "border-[#ffd35e]/70",
      rim: "border-[#ffd35e]/80",
      trace: "rgba(255, 211, 94, 0.95)",
      sideGlow: "rgba(255, 211, 94, 0.34)",
      glow: "hover:shadow-[0_0_26px_rgba(255,211,94,0.45)] focus-visible:shadow-[0_0_26px_rgba(255,211,94,0.45)]",
      ring: "focus-visible:ring-[#ffd35e]/60",
      iconBg: "from-[#ffd35e]/20 via-[#ffd35e]/10 to-transparent",
      spotlight: "rgba(255, 211, 94, 0.3)",
      edgeGlow: "from-[#ffd35e]/35 via-[#ffd35e]/10 to-transparent",
    },
    mint: {
      text: "text-[#53ffcb]",
      border: "border-[#53ffcb]/70",
      rim: "border-[#53ffcb]/80",
      trace: "rgba(83, 255, 203, 0.95)",
      sideGlow: "rgba(83, 255, 203, 0.34)",
      glow: "hover:shadow-[0_0_26px_rgba(83,255,203,0.45)] focus-visible:shadow-[0_0_26px_rgba(83,255,203,0.45)]",
      ring: "focus-visible:ring-[#53ffcb]/60",
      iconBg: "from-[#53ffcb]/20 via-[#53ffcb]/10 to-transparent",
      spotlight: "rgba(83, 255, 203, 0.3)",
      edgeGlow: "from-[#53ffcb]/35 via-[#53ffcb]/10 to-transparent",
    },
    cobalt: {
      text: "text-[#6fa8ff]",
      border: "border-[#6fa8ff]/70",
      rim: "border-[#6fa8ff]/80",
      trace: "rgba(111, 168, 255, 0.95)",
      sideGlow: "rgba(111, 168, 255, 0.34)",
      glow: "hover:shadow-[0_0_26px_rgba(111,168,255,0.45)] focus-visible:shadow-[0_0_26px_rgba(111,168,255,0.45)]",
      ring: "focus-visible:ring-[#6fa8ff]/60",
      iconBg: "from-[#6fa8ff]/20 via-[#6fa8ff]/10 to-transparent",
      spotlight: "rgba(111, 168, 255, 0.32)",
      edgeGlow: "from-[#6fa8ff]/35 via-[#6fa8ff]/10 to-transparent",
    },
    coral: {
      text: "text-[#ff7f6b]",
      border: "border-[#ff7f6b]/70",
      rim: "border-[#ff7f6b]/80",
      trace: "rgba(255, 127, 107, 0.95)",
      sideGlow: "rgba(255, 127, 107, 0.34)",
      glow: "hover:shadow-[0_0_26px_rgba(255,127,107,0.45)] focus-visible:shadow-[0_0_26px_rgba(255,127,107,0.45)]",
      ring: "focus-visible:ring-[#ff7f6b]/60",
      iconBg: "from-[#ff7f6b]/20 via-[#ff7f6b]/10 to-transparent",
      spotlight: "rgba(255, 127, 107, 0.32)",
      edgeGlow: "from-[#ff7f6b]/35 via-[#ff7f6b]/10 to-transparent",
    },
    emerald: {
      text: "text-[#44f58a]",
      border: "border-[#44f58a]/70",
      rim: "border-[#44f58a]/80",
      trace: "rgba(68, 245, 138, 0.95)",
      sideGlow: "rgba(68, 245, 138, 0.34)",
      glow: "hover:shadow-[0_0_26px_rgba(68,245,138,0.45)] focus-visible:shadow-[0_0_26px_rgba(68,245,138,0.45)]",
      ring: "focus-visible:ring-[#44f58a]/60",
      iconBg: "from-[#44f58a]/20 via-[#44f58a]/10 to-transparent",
      spotlight: "rgba(68, 245, 138, 0.32)",
      edgeGlow: "from-[#44f58a]/35 via-[#44f58a]/10 to-transparent",
    },
    violet: {
      text: "text-[#b87cff]",
      border: "border-[#b87cff]/70",
      rim: "border-[#b87cff]/80",
      trace: "rgba(184, 124, 255, 0.95)",
      sideGlow: "rgba(184, 124, 255, 0.34)",
      glow: "hover:shadow-[0_0_26px_rgba(184,124,255,0.45)] focus-visible:shadow-[0_0_26px_rgba(184,124,255,0.45)]",
      ring: "focus-visible:ring-[#b87cff]/60",
      iconBg: "from-[#b87cff]/20 via-[#b87cff]/10 to-transparent",
      spotlight: "rgba(184, 124, 255, 0.32)",
      edgeGlow: "from-[#b87cff]/35 via-[#b87cff]/10 to-transparent",
    },
  };

  const current = colorMap[color];
  const spotlight = useMotionTemplate`radial-gradient(260px circle at ${smoothX}% ${smoothY}%, ${current.spotlight}, transparent 62%)`;

  const getDescriptionItems = (rawDescription: string) => {
    const lineItems = rawDescription
      .split(/\n|•|\||;|,/)
      .map((item) => item.trim())
      .filter(Boolean);

    if (lineItems.length >= 2) {
      return lineItems;
    }

    const dashItems = rawDescription
      .split(/\s+-\s+/)
      .map((item) => item.trim())
      .filter(Boolean);

    if (dashItems.length >= 2) {
      return dashItems;
    }

    const durationMatches = rawDescription.match(/\d+\s*(?:mes|meses|año|años)/gi);
    if (durationMatches && durationMatches.length >= 2) {
      return durationMatches.map((item) => item.trim());
    }

    return null;
  };

  const descriptionItems = getDescriptionItems(description);

  const handlePointerMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (shouldReduceMotion) {
      return;
    }

    const bounds = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - bounds.left) / bounds.width) * 100;
    const y = ((event.clientY - bounds.top) / bounds.height) * 100;

    mouseX.set(x);
    mouseY.set(y);

    const tiltX = -((y - 50) / 50) * 4.5;
    const tiltY = ((x - 50) / 50) * 5.5;
    rotateX.set(tiltX);
    rotateY.set(tiltY);
  };

  const resetTilt = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <motion.div
      className="h-full [perspective:1200px]"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.55, delay }}
    >
      <motion.div
        className="h-full will-change-transform"
        style={
          shouldReduceMotion
            ? undefined
            : {
                rotateX,
                rotateY,
                transformStyle: "preserve-3d",
              }
        }
        onMouseEnter={() => setIsHovered(true)}
        onMouseMove={handlePointerMove}
        onMouseLeave={() => {
          setIsHovered(false);
          resetTilt();
        }}
        onFocus={() => setIsHovered(true)}
        onBlur={() => {
          setIsHovered(false);
          resetTilt();
        }}
        whileHover={shouldReduceMotion ? undefined : { y: -8, scale: 1.02 }}
        transition={{ type: "spring", stiffness: 230, damping: 22, mass: 0.7 }}
      >
        <Card
          tabIndex={href ? -1 : 0}
          className={cn(
            "group relative flex h-full min-h-[204px] flex-col overflow-hidden rounded-2xl border bg-transparent shadow-[0_0_0_rgba(0,0,0,0)]",
            "bg-gradient-to-br from-slate-950/95 via-slate-900/90 to-slate-950/95",
            "transition-[transform,box-shadow,border-color] duration-300",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-background",
            current.border,
            current.ring,
            current.glow
          )}
        >
          {href && (
            <Link
              href={href}
              aria-label={`Ver precios de ${title}`}
              className="absolute inset-0 z-20 rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            />
          )}

          <motion.div
            aria-hidden
            className="pointer-events-none absolute inset-0 z-0"
            style={{
              background: spotlight,
              opacity: isHovered ? 1 : 0,
            }}
            transition={{ duration: 0.22 }}
          />

          <div
            aria-hidden
            className={cn(
              "pointer-events-none absolute inset-0 z-[1] rounded-2xl border-2 opacity-80 transition-opacity duration-300",
              current.rim,
              isHovered ? "opacity-100" : "opacity-75"
            )}
          />

          <div
            aria-hidden
            className="pointer-events-none absolute bottom-4 left-0 top-4 z-[2] w-[2px] rounded-full transition-opacity duration-300"
            style={{
              background: `linear-gradient(to bottom, transparent, ${current.trace}, transparent)`,
              opacity: isHovered ? 1 : 0.9,
            }}
          />
          <div
            aria-hidden
            className="pointer-events-none absolute bottom-4 right-0 top-4 z-[2] w-[2px] rounded-full transition-opacity duration-300"
            style={{
              background: `linear-gradient(to bottom, transparent, ${current.trace}, transparent)`,
              opacity: isHovered ? 1 : 0.9,
            }}
          />
          <div
            aria-hidden
            className="pointer-events-none absolute bottom-6 left-0 top-6 z-[1] w-5 blur-md"
            style={{
              background: `linear-gradient(to right, ${current.sideGlow}, transparent 72%)`,
              opacity: isHovered ? 1 : 0.75,
            }}
          />
          <div
            aria-hidden
            className="pointer-events-none absolute bottom-6 right-0 top-6 z-[1] w-5 blur-md"
            style={{
              background: `linear-gradient(to left, ${current.sideGlow}, transparent 72%)`,
              opacity: isHovered ? 1 : 0.75,
            }}
          />

          <motion.div
            aria-hidden
            className="pointer-events-none absolute inset-0 z-[2] rounded-2xl p-[1.5px]"
            style={{
              background: `conic-gradient(from 0deg at 50% 50%, transparent 0deg, ${current.trace} 56deg, transparent 112deg, transparent 360deg)`,
              opacity: isHovered ? 0.95 : 0,
              WebkitMask: "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
              WebkitMaskComposite: "xor",
              maskComposite: "exclude",
            }}
            animate={
              shouldReduceMotion
                ? undefined
                : {
                    rotate: isHovered ? 360 : 0,
                  }
            }
            transition={{ duration: 6.5, ease: "linear", repeat: Infinity }}
          />

          <div
            aria-hidden
            className={cn(
              "pointer-events-none absolute inset-0 z-0 opacity-65",
              "bg-gradient-to-br",
              current.edgeGlow
            )}
          />

          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 z-0 opacity-[0.22] [background-image:linear-gradient(130deg,rgba(255,255,255,0.06)_0%,transparent_55%),repeating-linear-gradient(120deg,rgba(255,255,255,0.03)_0_1px,transparent_1px_8px)] [background-size:100%_100%,12px_12px]"
          />

          <CardHeader className="relative z-10">
            <div
              className={cn(
                "mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-xl border border-white/10",
                "bg-gradient-to-br",
                current.iconBg
              )}
            >
              <Icon className={cn("h-12 w-12", current.text)} />
            </div>
            <CardTitle className={cn("text-center", current.text)}>{title}</CardTitle>
          </CardHeader>
          <CardContent className="relative z-10 flex flex-grow flex-col">
            {descriptionItems ? (
              <ul className="space-y-2.5 pl-2 text-left md:pl-3">
                {descriptionItems.map((item) => (
                  <li key={item} className="flex items-center gap-2.5 text-foreground/85">
                    <span
                      aria-hidden
                      className={cn(
                        "inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full border border-white/30",
                        "bg-gradient-to-br from-white/10 to-white/0 shadow-[0_0_10px_currentColor]",
                        current.text
                      )}
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-current" />
                    </span>
                    <span className={cn("text-sm font-semibold tracking-wide", current.text)}>
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            ) : (
              <CardDescription className="text-center text-foreground/78">
                {description}
              </CardDescription>
            )}
            {href && (
              <p className={cn("mt-auto pt-2.5 text-center text-sm font-medium", current.text)}>
                {ctaText}
              </p>
            )}
          </CardContent>

          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-px bg-gradient-to-r from-transparent via-white/60 to-transparent opacity-60"
          />
        </Card>
      </motion.div>
    </motion.div>
  );
};

export { ServiceCard };
