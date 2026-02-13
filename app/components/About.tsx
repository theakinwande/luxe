"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="about"
      className="py-32 px-6 lg:px-12 max-w-7xl mx-auto"
      ref={ref}
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
        {/* Image Side */}
        <motion.div
          className="relative h-[500px] lg:h-[600px] overflow-hidden"
          initial={{ opacity: 0, x: -60 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        >
          <Image
            src="https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=800&q=80"
            alt="Luxury interior"
            fill
            loading="lazy"
            quality={75}
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-dark/30 to-transparent" />

          {/* Decorative border */}
          <motion.div
            className="absolute -bottom-4 -right-4 w-full h-full border border-gold/30 -z-10"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.5, duration: 0.8 }}
          />
        </motion.div>

        {/* Text Side */}
        <div>
          <motion.p
            className="text-gold text-sm tracking-[0.4em] uppercase mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            Our Philosophy
          </motion.p>

          <motion.h2
            className="font-serif text-4xl md:text-6xl mb-8 leading-tight"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            Where Vision
            <br />
            Meets <span className="text-gold italic">Elegance</span>
          </motion.h2>

          <motion.div
            className="w-16 h-px bg-gold mb-8"
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : {}}
            transition={{ delay: 0.5, duration: 0.8 }}
            style={{ originX: 0 }}
          />

          <motion.p
            className="text-text-secondary text-lg leading-relaxed mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.5, duration: 0.6 }}
          >
            For over two decades, we&apos;ve curated the finest collection of
            luxury properties across the globe. Our approach transcends
            traditional real estate — we create experiences, craft lifestyles,
            and build legacies.
          </motion.p>

          <motion.p
            className="text-text-secondary text-lg leading-relaxed mb-10"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.6, duration: 0.6 }}
          >
            Every property in our portfolio is handpicked for its architectural
            distinction, its sense of place, and its potential to become the
            backdrop for life&apos;s most extraordinary moments.
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.8, duration: 0.6 }}
          >
            <Link
              href="/about"
              className="inline-flex items-center gap-3 text-sm tracking-[0.2em] uppercase text-gold group"
            >
              Learn Our Story
              <span className="inline-block w-8 h-px bg-gold group-hover:w-12 transition-all duration-300" />
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
