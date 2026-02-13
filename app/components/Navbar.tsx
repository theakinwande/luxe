"use client";

import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { useState } from "react";
import Link from "next/link";

const MotionLink = motion(Link);

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 50);
  });

  const links = [
    { label: "Properties", href: "/properties" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ];

  return (
    <motion.nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-dark/80 backdrop-blur-xl border-b border-border"
          : "bg-transparent"
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12 flex items-center justify-between h-20">
        {/* Logo */}
        <Link href="/">
          <motion.span
            className="font-serif text-2xl tracking-[0.3em] text-white inline-block"
            whileHover={{ scale: 1.02 }}
          >
            LUXE
          </motion.span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-10">
          {links.map((item, i) => (
            <MotionLink
              key={item.label}
              href={item.href}
              className="text-sm tracking-[0.2em] uppercase text-text-secondary hover:text-white transition-colors duration-300"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * i + 0.5, duration: 0.5 }}
            >
              {item.label}
            </MotionLink>
          ))}
          <MotionLink
            href="/contact"
            className="text-sm tracking-[0.2em] uppercase px-6 py-2.5 border border-gold text-gold hover:bg-gold hover:text-dark transition-all duration-300"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.5 }}
          >
            Inquire
          </MotionLink>
        </div>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden flex flex-col gap-1.5 z-50"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          <motion.span
            className="w-6 h-px bg-white block"
            animate={mobileOpen ? { rotate: 45, y: 5 } : { rotate: 0, y: 0 }}
            transition={{ duration: 0.3 }}
          />
          <motion.span
            className="w-6 h-px bg-white block"
            animate={mobileOpen ? { opacity: 0 } : { opacity: 1 }}
            transition={{ duration: 0.3 }}
          />
          <motion.span
            className="w-6 h-px bg-white block"
            animate={
              mobileOpen ? { rotate: -45, y: -5 } : { rotate: 0, y: 0 }
            }
            transition={{ duration: 0.3 }}
          />
        </button>
      </div>

      {/* Mobile Menu */}
      <motion.div
        className="md:hidden fixed inset-0 bg-dark/95 backdrop-blur-xl flex flex-col items-center justify-center gap-8 z-40"
        initial={{ opacity: 0, pointerEvents: "none" as const }}
        animate={
          mobileOpen
            ? { opacity: 1, pointerEvents: "auto" as const }
            : { opacity: 0, pointerEvents: "none" as const }
        }
        transition={{ duration: 0.4 }}
      >
        {links.map((item, i) => (
          <MotionLink
            key={item.label}
            href={item.href}
            className="font-serif text-3xl tracking-[0.2em] text-white hover:text-gold transition-colors"
            initial={{ opacity: 0, y: 20 }}
            animate={mobileOpen ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ delay: 0.1 * i + 0.2, duration: 0.4 }}
            onClick={() => setMobileOpen(false)}
          >
            {item.label}
          </MotionLink>
        ))}
        <MotionLink
          href="/contact"
          className="text-sm tracking-[0.2em] uppercase px-8 py-3 border border-gold text-gold hover:bg-gold hover:text-dark transition-all duration-300 mt-4"
          initial={{ opacity: 0, y: 20 }}
          animate={mobileOpen ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ delay: 0.5, duration: 0.4 }}
          onClick={() => setMobileOpen(false)}
        >
          Inquire
        </MotionLink>
      </motion.div>
    </motion.nav>
  );
}
