"use client";

import Link from "next/link";
import React from "react";
import { motion } from "framer-motion";
import { Container } from "@/components/shared/Container";
import Image from "next/image";
import { FaBolt, FaFacebookF, FaGithub, FaLinkedinIn, FaTiktok, FaWhatsapp } from "react-icons/fa";

const rawPhone = process.env.NEXT_PUBLIC_WHATSAPP_PHONE ?? "";
const contactEmail = process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "andersonbaez1990@gmail.com";
const whatsappMessage = encodeURIComponent("Hola BaOgsystems! Me interesan sus servicios.");
const cleanDisplayPhone = rawPhone.replace(/ecuador/gi, "").trim();
const cleanDialPhone = cleanDisplayPhone.replace(/[^\d+]/g, "");
const phoneForHref = cleanDialPhone
  ? cleanDialPhone.startsWith("+")
    ? cleanDialPhone
    : `+${cleanDialPhone}`
  : "";
const whatsappPhone = phoneForHref.replace("+", "");

type FooterLink = {
  name: string;
  href: string;
  target?: "_blank" | "_self";
};

type FooterSection = {
  title: string;
  links: FooterLink[];
};

const footerNav: FooterSection[] = [
  {
    title: "Compañía",
    links: [
      { name: "Inicio", href: "/" },
      { name: "Servicios", href: "/servicios" },
      { name: "Portafolio", href: "/portafolio" },
    ],
  },
  {
    title: "Legal",
    links: [
      { name: "Política de Privacidad", href: "/privacy" },
      { name: "Términos de Servicio", href: "/terms" },
      { name: "Aviso Legal", href: "/legal" },
    ],
  },
  {
    title: "Contacto",
    links: [
      { name: "Contactar", href: "/contacto" },
      {
        name: "Correo",
        href: `mailto:${contactEmail}`,
      },
      {
        name: "Quito - Ecuador",
        href: "/contacto",
      },
    ],
  },
];

const bottomSocialLinks = [
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/anderson-baez-5393a7241",
    icon: FaLinkedinIn,
  },
  { name: "GitHub", href: "#", icon: FaGithub },
];

const contactSocialLinks = [
  {
    name: "WhatsApp",
    href: `https://wa.me/${whatsappPhone}?text=${whatsappMessage}`,
    icon: FaWhatsapp,
  },
  {
    name: "Facebook",
    href: "https://www.facebook.com/patricio.patricio.92123015",
    icon: FaFacebookF,
  },
  { name: "TikTok", href: "https://www.tiktok.com/@anddybaez", icon: FaTiktok },
];

const Footer = () => {
  return (
    <motion.footer
      className="relative overflow-hidden border-t border-primary/35 bg-gradient-to-b from-background/95 via-background/90 to-background/95 py-10 backdrop-blur-sm md:py-14"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <div aria-hidden="true">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/70 to-transparent" />
        <div className="absolute left-1/2 top-[-11rem] h-80 w-[44rem] -translate-x-1/2 rounded-full bg-primary/16 blur-3xl" />
        <div className="absolute -left-20 bottom-12 h-72 w-72 animate-pulse rounded-full bg-primary/16 blur-3xl" />
        <div className="absolute -right-16 bottom-6 h-64 w-64 animate-pulse rounded-full bg-secondary/14 blur-3xl" />
      </div>

      <Container className="relative z-10 max-w-[1200px]">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-5">
          <div className="order-1 max-w-sm text-left md:col-span-2 md:max-w-md lg:col-span-1">
            <Link
              href="/"
              className="neon-focus inline-flex items-center gap-3 rounded-md transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              <Image
                src="/images/logo1.svg"
                alt="BaOgsystems"
                width={38}
                height={38}
                className="h-10 w-10 rounded-md object-contain [filter:drop-shadow(0_0_12px_rgba(0,240,255,0.45))]"
              />
              <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-2xl font-bold text-transparent [text-shadow:0_0_12px_rgba(0,240,255,0.35),0_0_30px_rgba(0,240,255,0.2)]">
                BaOgsystems
              </span>
            </Link>

            <p className="mt-3 max-w-xs text-[15px] leading-relaxed text-foreground/72">
              Soluciones digitales que impulsan tu negocio hacia el futuro.
            </p>

            <div className="mt-4 flex items-center justify-center gap-2">
              {bottomSocialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  className="neon-focus social text-primary"
                >
                  <social.icon className="h-3.5 w-3.5" />
                </a>
              ))}
            </div>
          </div>

          {footerNav.map((section) => (
            <div key={section.title} className="text-center md:text-left">
              <h3 className="mb-4 text-[11px] font-semibold uppercase tracking-[0.22em] text-foreground/55">
                {section.title}
              </h3>
              <ul className="space-y-2.5">
                {section.links.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      target={link.target || "_self"}
                      className="neon-focus footer-neon-link inline-flex rounded-md text-[15px] text-foreground/82"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>

              {section.title === "Contacto" && (
                <Link
                  href="/contacto"
                  className="neon-focus mt-5 inline-flex items-center gap-2 rounded-lg border border-amber-300/30 bg-gradient-to-r from-primary/20 to-amber-300/20 px-4 py-2 text-sm font-medium text-amber-200 transition-all duration-300 hover:-translate-y-[2px] hover:border-amber-300/50 hover:shadow-[0_8px_20px_rgba(251,191,36,0.18)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300/60 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                >
                  <FaBolt className="h-3.5 w-3.5" />
                  Cotizar ahora
                </Link>
              )}
            </div>
          ))}

          <div className="text-center md:text-left">
            <h3 className="mb-4 text-[11px] font-semibold uppercase tracking-[0.22em] text-foreground/55">
              Redes sociales
            </h3>
            <ul className="space-y-2.5">
              {contactSocialLinks.map((social) => (
                <li key={social.name}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="neon-focus footer-neon-link inline-flex items-center gap-2.5 rounded-md text-[15px] text-foreground/82"
                  >
                    <span className="social text-primary">
                      <social.icon className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <span>{social.name}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-8 border-t border-primary/20 px-2 pt-6 md:px-0">
          <div className="grid grid-cols-1 items-center gap-4 text-sm">
            <p className="text-center text-foreground/62">
              &copy; 2026 BaOgsystems. Todos los derechos reservados.
            </p>
          </div>
        </div>
      </Container>
    </motion.footer>
  );
};

export { Footer };
