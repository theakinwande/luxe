"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { properties } from "../data/properties";

const featured = properties.slice(0, 3);

export default function Properties() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="properties"
      className="py-32 px-6 lg:px-12 max-w-7xl mx-auto"
      ref={ref}
    >
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-20">
        <div>
          <motion.p
            className="text-gold text-sm tracking-[0.4em] uppercase mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            Portfolio
          </motion.p>
          <motion.h2
            className="font-serif text-5xl md:text-7xl"
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            Featured
            <br />
            <span className="text-gold">Properties</span>
          </motion.h2>
        </div>
        <motion.div
          className="mt-8 md:mt-0"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.5 }}
        >
          <Link
            href="/properties"
            className="text-sm tracking-[0.2em] uppercase text-text-secondary hover:text-gold transition-colors border-b border-text-secondary hover:border-gold pb-1"
          >
            View All Properties
          </Link>
        </motion.div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {featured.map((property, i) => (
          <motion.div
            key={property.id}
            className="group relative"
            initial={{ opacity: 0, y: 60 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 * i + 0.3 }}
          >
            <Link href={`/properties/${property.id}`} className="block">
            <div className="relative h-[500px] overflow-hidden">
              <Image
                src={property.image}
                alt={property.title}
                fill
                quality={75}
                className="object-cover transition-transform duration-700 group-hover:scale-110"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500" />

              {/* Price tag */}
              <div className="absolute top-6 left-6">
                <span className="text-sm tracking-[0.2em] text-white bg-dark/60 backdrop-blur-sm px-4 py-2 border border-white/10">
                  {property.price}
                </span>
              </div>

              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-8">
                <p className="text-text-secondary text-xs tracking-[0.3em] uppercase mb-2">
                  {property.location}
                </p>
                <h3 className="font-serif text-2xl mb-4">{property.title}</h3>
                <div className="flex gap-6 text-text-secondary text-sm">
                  <span>{property.beds} Beds</span>
                  <span>{property.baths} Baths</span>
                  <span>{property.sqft} sqft</span>
                </div>

                <motion.div
                  className="h-px bg-gold mt-6 origin-left"
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  transition={{ duration: 0.8, delay: 0.5 }}
                />
              </div>
            </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
