"use client";

import React from "react";
import { cn } from "@/lib/utils";
import { motion, MotionProps } from "framer-motion";

// Define the intersection of standard div props and motion props
interface GlowDividerProps extends Omit<React.ComponentPropsWithoutRef<"div">, keyof MotionProps> {
  // Omit conflicting properties from MotionProps
  className?: string;
  color?: "primary" | "secondary" | "accent" | "purple";
  // Explicitly add MotionProps properties that are used
  initial?: MotionProps["initial"];
  whileInView?: MotionProps["whileInView"];
  viewport?: MotionProps["viewport"];
  transition?: MotionProps["transition"];
}

const GlowDivider = React.forwardRef<HTMLDivElement, GlowDividerProps>(
  ({ className, color = "primary", initial, whileInView, viewport, transition, ...props }, ref) => {
    return (
      <motion.div
        ref={ref}
        className={cn(
          "h-px w-full bg-gradient-to-r from-transparent to-transparent my-8",
          {
            "via-primary shadow-neon-cyan": color === "primary",
            "via-secondary shadow-neon-magenta": color === "secondary",
            "via-accent shadow-neon-green": color === "accent",
            "via-purple shadow-neon-purple": color === "purple",
          },
          className
        )}
        // Pass motion props explicitly, using defaults if not provided
        initial={initial ?? { scaleX: 0 }}
        whileInView={whileInView ?? { scaleX: 1 }}
        viewport={viewport ?? { once: true, amount: 0.5 }}
        transition={transition ?? { duration: 0.8, ease: "easeOut" }}
        {...props} // Spread remaining standard HTML props
      />
    );
  }
);
GlowDivider.displayName = "GlowDivider";

export { GlowDivider };
