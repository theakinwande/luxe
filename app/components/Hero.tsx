"use client";

import { motion, type Variants } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
const letterAnimation: Variants = {
  hidden: { y: 100, opacity: 0 },
  visible: (i: number) => ({
    y: 0,
    opacity: 1,
    transition: {
      delay: i * 0.04 + 0.5,
      duration: 0.8,
      ease: "easeOut",
    },
  }),
};

export default function Hero() {
  const line1 = "Redefining";
  const line2 = "Luxury Living";

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Zoom-In */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-dark/50 via-dark/30 to-dark z-10" />
        <motion.div
          className="absolute inset-0"
          initial={{ scale: 1.2 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <Image
            src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1920&q=80"
            alt="Luxury modern home exterior"
            fill
            priority
            quality={75}
            sizes="100vw"
            className="object-cover object-center"
          />
        </motion.div>
      </div>

      {/* Content */}
      <div className="relative z-20 text-center px-6">
        <motion.p
          className="text-gold text-sm tracking-[0.4em] uppercase mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
        >

        </motion.p>

        <h1 className="font-serif text-6xl md:text-8xl lg:text-9xl leading-none mb-6">
          {/* Line 1 — white */}
          <span className="block overflow-hidden">
            {line1.split("").map((char, i) => (
              <motion.span
                key={`l1-${i}`}
                className="inline-block"
                custom={i}
                variants={letterAnimation}
                initial="hidden"
                animate="visible"
              >
                {char === " " ? "\u00A0" : char}
              </motion.span>
            ))}
          </span>

          {/* Line 2 — gold */}
          <span className="block overflow-hidden mt-2">
            {line2.split("").map((char, i) => (
              <motion.span
                key={`l2-${i}`}
                className="inline-block text-gold"
                custom={i + line1.length}
                variants={letterAnimation}
                initial="hidden"
                animate="visible"
              >
                {char === " " ? "\u00A0" : char}
              </motion.span>
            ))}
          </span>
        </h1>

        <motion.p
          className="text-text-secondary text-lg md:text-xl max-w-xl mx-auto mt-8"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 0.8 }}
        >
          Discover extraordinary properties in the world&apos;s most coveted
          locations
        </motion.p>

        <motion.div
          className="mt-12"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.8, duration: 0.8 }}
        >
          <Link
            href="/properties"
            className="inline-flex items-center gap-3 text-sm tracking-[0.3em] uppercase text-white border border-white/30 px-10 py-4 hover:bg-white hover:text-dark transition-all duration-500"
          >
            Explore
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              <path d="M7 17L17 7M17 7H7M17 7V17" />
            </svg>
          </Link>
        </motion.div>
      </div>

      {/* Scroll indicator — left side vertical */}
      <motion.div
        className="absolute bottom-10 left-8 z-20 flex flex-col items-center gap-3"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2, duration: 0.8 }}
      >
        <span className="text-text-secondary text-[10px] tracking-[0.3em] uppercase [writing-mode:vertical-lr]">
          Scroll
        </span>
        <motion.div
          className="w-px h-16 bg-gradient-to-b from-gold to-transparent"
          animate={{ scaleY: [1, 0.5, 1] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        />
      </motion.div>
    </section>
  );
}
