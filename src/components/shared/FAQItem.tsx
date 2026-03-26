"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"; // Assuming shadcn/ui accordion
// import { cn } from "@/lib/utils"; // Removed

interface FAQItemProps {
  question: string;
  answer: string;
  index: number;
}

const FAQItem: React.FC<FAQItemProps> = ({ question, answer, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      whileHover={{ y: -4, scale: 1.01 }}
      className="neon-surface neon-surface-cyan rounded-2xl transition-all duration-300"
    >
      <Accordion type="single" collapsible className="w-full">
        <AccordionItem value={`item-${index}`} className="border-b-0">
          <AccordionTrigger className="neon-focus rounded-lg px-6 py-4 text-lg font-semibold text-primary hover:text-accent">
            {question}
          </AccordionTrigger>
          <AccordionContent className="text-foreground/70 px-6 pb-4">{answer}</AccordionContent>
        </AccordionItem>
      </Accordion>
    </motion.div>
  );
};

export { FAQItem };
