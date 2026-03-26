"use client";

import Link from "next/link";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Menu, X } from "lucide-react"; // Using lucide-react for icons
import { Button } from "@/components/ui/button";
import { Container } from "@/components/shared/Container";
import Image from "next/image";

type NavChild = {
  name: string;
  href: string;
};

type NavLink = {
  name: string;
  href: string;
  children?: NavChild[];
};

const navLinks = [
  { name: "Inicio", href: "/" },
  {
    name: "Servicios",
    href: "/servicios",
    children: [
      { name: "Ofertas", href: "/precios#ofertas" },
      { name: "Páginas Web", href: "/precios#paginas-web" },
      { name: "Tesis", href: "/precios#tesis" },
      { name: "Help Desk", href: "/precios#help-desk" },
      { name: "Canva Educativo", href: "/precios#canva-educativo" },
      { name: "Driver Booster", href: "/precios#driver-booster" },
      { name: "Streaming", href: "/precios#streaming" },
      { name: "Antivirus", href: "/precios#antivirus" },
      { name: "Otros Servicios", href: "/precios#otros-planes" },
    ],
  },
  { name: "Precios", href: "/precios" },
  { name: "Portafolio", href: "/portafolio" },
  { name: "Contacto", href: "/contacto" },
] as const satisfies readonly NavLink[];

const hasChildren = (link: NavLink): link is NavLink & { children: NavChild[] } =>
  Array.isArray(link.children) && link.children.length > 0;

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [openDesktopMenu, setOpenDesktopMenu] = useState<string | null>(null);
  const [openMobileMenu, setOpenMobileMenu] = useState<string | null>(null);

  const toggleMenu = () => {
    setIsOpen((prev) => {
      const next = !prev;
      if (!next) {
        setOpenMobileMenu(null);
      }
      return next;
    });
  };

  return (
    <motion.nav
      className="sticky top-0 z-50 border-b border-primary/20 bg-background/70 py-4 shadow-lg shadow-primary/10 backdrop-blur-xl"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: "spring", stiffness: 100, damping: 20 }}
    >
      <Container className="flex justify-between items-center">
        {/* Logo */}
        <Link
          href="/"
          className="neon-focus flex items-center gap-3 rounded-md transition-colors duration-300 hover:text-accent"
        >
          <Image
            src="/images/logo1.svg"
            alt="BaOgsystems"
            width={180}
            height={54}
            className="h-12 w-auto object-contain md:h-14"
            priority
          />
          <span className="hidden bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-2xl font-bold text-transparent [text-shadow:0_0_18px_rgba(0,240,255,0.2)] lg:inline">
            BaOgsystems
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex space-x-6">
          {navLinks.map((link) => (
            <div
              key={link.name}
              className="group relative"
              onMouseEnter={() => hasChildren(link) && setOpenDesktopMenu(link.name)}
              onMouseLeave={() => hasChildren(link) && setOpenDesktopMenu(null)}
            >
              <Link
                href={link.href}
                className="neon-focus inline-flex items-center gap-1 rounded-md px-1 text-lg text-foreground transition-colors duration-300 hover:text-primary"
                onClick={() => setOpenDesktopMenu(null)}
              >
                {link.name}
                {hasChildren(link) && <ChevronDown className="h-4 w-4" />}
                <span className="absolute left-0 bottom-0 h-0.5 w-full scale-x-0 bg-primary transition-transform duration-300 ease-out group-hover:scale-x-100" />
              </Link>

              {hasChildren(link) && (
                <div
                  className="pointer-events-none absolute left-0 top-full z-50 w-max pt-2 opacity-0 transition-all duration-200"
                  style={{
                    opacity: openDesktopMenu === link.name ? 1 : 0,
                    pointerEvents: openDesktopMenu === link.name ? "auto" : "none",
                  }}
                >
                  <div className="min-w-[13rem] rounded-lg border border-primary/20 bg-background/95 p-2 shadow-lg shadow-primary/10">
                    {link.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        className="block rounded-md px-3 py-2 text-sm text-foreground/90 transition-colors duration-200 hover:bg-primary/10 hover:text-primary"
                        onClick={() => setOpenDesktopMenu(null)}
                      >
                        {child.name}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleMenu}
            className="neon-focus text-primary hover:bg-primary/10"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </Button>
        </div>
      </Container>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="absolute left-0 top-full w-full border-t border-primary/20 bg-background/90 py-4 shadow-lg shadow-primary/10 backdrop-blur-xl md:hidden"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
          >
            <Container className="flex flex-col space-y-4">
              {navLinks.map((link) => (
                <div key={link.name}>
                  {hasChildren(link) ? (
                    <div className="space-y-1">
                      <div className="flex items-center">
                        <Link
                          href={link.href}
                          className="neon-focus block flex-1 rounded-md px-4 py-2 text-lg text-foreground transition-colors duration-300 hover:bg-primary/10 hover:text-primary"
                          onClick={() => {
                            setIsOpen(false);
                            setOpenMobileMenu(null);
                          }}
                        >
                          {link.name}
                        </Link>
                        <button
                          type="button"
                          aria-label={`Mostrar submenú de ${link.name}`}
                          aria-expanded={openMobileMenu === link.name}
                          onClick={() =>
                            setOpenMobileMenu((prev) => (prev === link.name ? null : link.name))
                          }
                          className="neon-focus rounded-md p-2 text-foreground/80 transition-colors duration-300 hover:bg-primary/10 hover:text-primary"
                        >
                          <ChevronDown
                            className={`h-5 w-5 transition-transform duration-300 ${openMobileMenu === link.name ? "rotate-180" : ""}`}
                          />
                        </button>
                      </div>

                      <AnimatePresence initial={false}>
                        {openMobileMenu === link.name && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.2, ease: "easeInOut" }}
                            className="ml-4 space-y-1 overflow-hidden border-l border-primary/20 pl-2"
                          >
                            {link.children.map((child) => (
                              <Link
                                key={child.href}
                                href={child.href}
                                className="neon-focus block rounded-md px-4 py-1.5 text-sm text-foreground/85 transition-colors duration-300 hover:bg-primary/10 hover:text-primary"
                                onClick={() => {
                                  setIsOpen(false);
                                  setOpenMobileMenu(null);
                                }}
                              >
                                {child.name}
                              </Link>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  ) : (
                    <Link
                      href={link.href}
                      className="neon-focus block rounded-md px-4 py-2 text-lg text-foreground transition-colors duration-300 hover:bg-primary/10 hover:text-primary"
                      onClick={() => {
                        setIsOpen(false);
                        setOpenMobileMenu(null);
                      }}
                    >
                      {link.name}
                    </Link>
                  )}
                </div>
              ))}
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export { Navbar };
