"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import Link from "next/link";

interface PricingCardProps {
  plan: {
    title: string;
    price: string;
    originalPrice?: string;
    billingPeriod?: string;
    features: string[];
    isFeatured?: boolean;
    badgeText?: string;
    buttonText: string;
    buttonLink: string;
  };
  accentVariant: "cyan" | "purple" | "lime" | "sunset" | "ocean" | "rose" | "gold" | "mint";
  delay: number;
}

const PricingCard: React.FC<PricingCardProps> = ({ plan, accentVariant, delay }) => {
  const isExternalLink = /^https?:\/\//i.test(plan.buttonLink);
  const manualBadgeText = plan.badgeText?.trim();
  const badgeLabel = manualBadgeText || (plan.isFeatured ? "Más Popular" : null);
  const accentClassByVariant = {
    cyan: "plan--cyan",
    purple: "plan--purple",
    lime: "plan--lime",
    sunset: "plan--sunset",
    ocean: "plan--ocean",
    rose: "plan--rose",
    gold: "plan--gold",
    mint: "plan--mint",
  } as const;
  const accentClass = accentClassByVariant[accentVariant];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, delay: delay }}
      whileHover={{ y: -18, scale: 1.065 }}
      className={cn("plan", accentClass, plan.isFeatured && "is-popular")}
    >
      {badgeLabel && (
        <div className="plan__badge" aria-label={`Etiqueta del plan: ${badgeLabel}`}>
          {badgeLabel}
        </div>
      )}
      <Card className="flex h-full flex-col border-none bg-transparent">
        <CardHeader
          className={cn("plan__head pb-0 text-center", plan.isFeatured && "plan__head--featured")}
        >
          <CardTitle className="plan__name">{plan.title}</CardTitle>
          <CardDescription className="plan__price">
            {plan.originalPrice && (
              <span className="plan__original-wrap">
                <span className="plan__original-label">Antes</span>
                <span className="plan__original-amount">{plan.originalPrice}</span>
              </span>
            )}
            <span className="plan__amount">{plan.price}</span>
            <span className="plan__period">/{plan.billingPeriod ?? "mes"}</span>
          </CardDescription>
        </CardHeader>
        <CardContent className="flex-grow pt-5">
          <ul className="plan__features">
            {plan.features.map((feature, index) => (
              <li key={index} className="flex items-start">
                <Check className="h-4 w-4 mt-1 mr-2.5 text-accent/90 shrink-0" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </CardContent>
        <CardFooter className="mt-auto pt-6">
          <Button
            asChild
            className={cn(
              "plan__cta w-full text-base font-semibold",
              plan.isFeatured && "plan__cta--featured"
            )}
          >
            <Link
              href={plan.buttonLink}
              target={isExternalLink ? "_blank" : undefined}
              rel={isExternalLink ? "noopener noreferrer" : undefined}
            >
              {plan.buttonText}
            </Link>
          </Button>
        </CardFooter>
      </Card>
    </motion.div>
  );
};

export { PricingCard };
