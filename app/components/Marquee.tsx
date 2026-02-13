"use client";

import { motion } from "framer-motion";

const items = [
  "Luxury Homes",
  "Penthouses",
  "Waterfront",
  "Estates",
  "Villas",
  "Architecture",
  "Residences",
  "Skyline",
];

export default function Marquee() {
  return (
    <div className="py-8 border-y border-border overflow-hidden bg-surface">
      <div className="flex">
        {/* First copy */}
        <motion.div
          className="flex shrink-0 gap-12 items-center"
          animate={{ x: ["0%", "-100%"] }}
          transition={{ repeat: Infinity, duration: 30, ease: "linear" }}
        >
          {items.map((item, i) => (
            <span
              key={`a-${i}`}
              className="text-2xl md:text-4xl font-serif text-white/10 whitespace-nowrap flex items-center gap-12 pr-12"
            >
              {item}
              <span className="text-gold/30 text-lg">&#10022;</span>
            </span>
          ))}
        </motion.div>

        {/* Second copy for seamless loop */}
        <motion.div
          className="flex shrink-0 gap-12 items-center"
          animate={{ x: ["0%", "-100%"] }}
          transition={{ repeat: Infinity, duration: 30, ease: "linear" }}
        >
          {items.map((item, i) => (
            <span
              key={`b-${i}`}
              className="text-2xl md:text-4xl font-serif text-white/10 whitespace-nowrap flex items-center gap-12 pr-12"
            >
              {item}
              <span className="text-gold/30 text-lg">&#10022;</span>
            </span>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
