"use client";

import React from "react";
import { motion, MotionProps } from "framer-motion";
import { cn } from "@/lib/utils"; // Assuming cn utility

// Define the intersection of standard section props and motion props
interface SectionProps extends Omit<React.ComponentPropsWithoutRef<"section">, keyof MotionProps> {
  // Omit conflicting properties from MotionProps
  children: React.ReactNode;
  className?: string;
  id?: string;
  // Explicitly add MotionProps properties that are used
  initial?: MotionProps["initial"];
  whileInView?: MotionProps["whileInView"];
  viewport?: MotionProps["viewport"];
  transition?: MotionProps["transition"];
}

const Section = React.forwardRef<HTMLElement, SectionProps>(
  ({ children, className, id, initial, whileInView, viewport, transition, ...props }, ref) => {
    return (
      <motion.section
        id={id}
        ref={ref}
        className={cn(
          "relative py-16 md:py-24 lg:py-32 overflow-hidden",
          "before:content-[''] before:absolute before:inset-0 before:pointer-events-none before:bg-gradient-to-br before:from-transparent before:via-primary/[0.05] before:to-transparent before:opacity-0 hover:before:opacity-100 before:transition-opacity before:duration-500",
          className
        )}
        // Pass motion props explicitly, using defaults if not provided
        initial={initial ?? { opacity: 0, y: 50 }}
        whileInView={whileInView ?? { opacity: 1, y: 0 }}
        viewport={viewport ?? { once: true, amount: 0.3 }}
        transition={transition ?? { duration: 0.8, ease: "easeOut" }}
        {...props} // Spread remaining standard HTML props
      >
        {children}
      </motion.section>
    );
  }
);
Section.displayName = "Section";

export { Section };
