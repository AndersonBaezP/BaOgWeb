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
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";

interface PortfolioCardProps {
  project: {
    title: string;
    description: string;
    image: string; // Path to the project image
    tags: string[]; // Technologies or categories
    link: string; // Link to project details or live demo
  };
  delay: number;
  color?: "primary" | "secondary" | "accent" | "purple";
}

const PortfolioCard: React.FC<PortfolioCardProps> = ({ project, delay, color = "primary" }) => {
  const shouldReduceMotion = useReducedMotion();
  const [isHovered, setIsHovered] = useState(false);

  const mouseX = useMotionValue(50);
  const mouseY = useMotionValue(50);
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);

  const smoothX = useSpring(mouseX, { stiffness: 260, damping: 28, mass: 0.35 });
  const smoothY = useSpring(mouseY, { stiffness: 260, damping: 28, mass: 0.35 });

  const colorMap = {
    primary: {
      title: "text-primary",
      border: "border-primary/70",
      rim: "border-primary/80",
      trace: "rgba(0, 240, 255, 0.95)",
      sideGlow: "rgba(0, 240, 255, 0.36)",
      glow: "hover:shadow-neon-cyan focus-visible:shadow-neon-cyan",
      link: "text-primary hover:text-accent",
      spotlight: "rgba(0, 240, 255, 0.34)",
      edgeGlow: "from-primary/30 via-primary/10 to-transparent",
    },
    secondary: {
      title: "text-secondary",
      border: "border-secondary/70",
      rim: "border-secondary/80",
      trace: "rgba(255, 0, 234, 0.95)",
      sideGlow: "rgba(255, 0, 234, 0.36)",
      glow: "hover:shadow-neon-magenta focus-visible:shadow-neon-magenta",
      link: "text-secondary hover:text-primary",
      spotlight: "rgba(255, 0, 234, 0.34)",
      edgeGlow: "from-secondary/30 via-secondary/10 to-transparent",
    },
    accent: {
      title: "text-accent",
      border: "border-accent/70",
      rim: "border-accent/80",
      trace: "rgba(57, 255, 20, 0.95)",
      sideGlow: "rgba(57, 255, 20, 0.36)",
      glow: "hover:shadow-neon-green focus-visible:shadow-neon-green",
      link: "text-accent hover:text-primary",
      spotlight: "rgba(57, 255, 20, 0.3)",
      edgeGlow: "from-accent/30 via-accent/10 to-transparent",
    },
    purple: {
      title: "text-purple",
      border: "border-purple/70",
      rim: "border-purple/80",
      trace: "rgba(122, 0, 255, 0.95)",
      sideGlow: "rgba(122, 0, 255, 0.36)",
      glow: "hover:shadow-neon-purple focus-visible:shadow-neon-purple",
      link: "text-purple hover:text-primary",
      spotlight: "rgba(122, 0, 255, 0.34)",
      edgeGlow: "from-purple/30 via-purple/10 to-transparent",
    },
  };

  const current = colorMap[color];
  const spotlight = useMotionTemplate`radial-gradient(260px circle at ${smoothX}% ${smoothY}%, ${current.spotlight}, transparent 62%)`;

  const handlePointerMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (shouldReduceMotion) {
      return;
    }

    const bounds = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - bounds.left) / bounds.width) * 100;
    const y = ((event.clientY - bounds.top) / bounds.height) * 100;

    mouseX.set(x);
    mouseY.set(y);

    rotateX.set(-((y - 50) / 50) * 4.2);
    rotateY.set(((x - 50) / 50) * 5.2);
  };

  const resetTilt = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  const rawLink = (project.link ?? "").trim();
  const hasLink = rawLink.length > 0 && rawLink !== "#";

  const finalLink = (() => {
    if (!hasLink) return null;
    if (rawLink.startsWith("/")) return rawLink;
    if (/^[a-z]+:\/\//i.test(rawLink)) return rawLink;
    if (/^www\./i.test(rawLink)) return `https://${rawLink}`;
    if (rawLink.includes(".")) return `https://${rawLink}`;
    return null;
  })();

  const isExternal = !!finalLink && !finalLink.startsWith("/");

  return (
    <motion.div
      className="h-full [perspective:1200px]"
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, delay: delay }}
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
          tabIndex={0}
          className={cn(
            "neon-surface neon-focus group relative flex h-full flex-col transition-all duration-300",
            current.border,
            current.glow
          )}
        >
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
              "pointer-events-none absolute inset-0 z-0 opacity-60",
              "bg-gradient-to-br",
              current.edgeGlow
            )}
          />

          <CardHeader className="relative z-10 p-0">
            <div className="relative h-48 w-full overflow-hidden rounded-t-lg">
              <Image
                src={project.image}
                alt={project.title}
                fill
                style={{ objectFit: "cover" }}
                className="transition-transform duration-300 group-hover:scale-105"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
            </div>
          </CardHeader>
          <CardContent className="relative z-10 flex-grow p-6">
            <CardTitle className={cn("mb-2 text-xl font-bold", current.title)}>
              {project.title}
            </CardTitle>
            <CardDescription className="mb-4 text-foreground/72">
              {project.description}
            </CardDescription>
            <div className="mb-4 flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <Badge key={tag} variant="outline" className="border-accent text-accent">
                  {tag}
                </Badge>
              ))}
            </div>
            {finalLink ? (
              <Link
                href={finalLink}
                target={isExternal ? "_blank" : undefined}
                rel={isExternal ? "noopener noreferrer" : undefined}
                className={cn(
                  "neon-focus relative z-10 inline-flex cursor-pointer items-center rounded-md transition-colors underline-offset-4 hover:underline",
                  current.link
                )}
              >
                Ver Proyecto &rarr;
              </Link>
            ) : (
              <span className="text-sm text-foreground/60">Proyecto sin URL</span>
            )}
          </CardContent>
        </Card>
      </motion.div>
    </motion.div>
  );
};

export { PortfolioCard };
