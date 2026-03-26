"use client";

import React from "react";
import { motion } from "framer-motion";

interface AnimatedHeadingProps {
  title: string;
  subtitle?: string;
  className?: string;
}

export const AnimatedHeading: React.FC<AnimatedHeadingProps> = ({
  title,
  subtitle,
  className = "",
}) => {
  return (
    <>
      <motion.h1
        className={`mb-6 text-5xl font-bold text-primary [text-shadow:0_0_18px_rgba(0,240,255,0.35)] md:text-6xl ${className}`}
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        {title}
      </motion.h1>
      {subtitle && (
        <motion.p
          className="mx-auto mb-12 max-w-3xl text-xl text-foreground/85 md:text-2xl"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          {subtitle}
        </motion.p>
      )}
    </>
  );
};
