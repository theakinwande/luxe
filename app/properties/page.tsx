"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { properties } from "../data/properties";

const types = ["All", ...Array.from(new Set(properties.map((p) => p.type)))];

export default function PropertiesPage() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const [activeFilter, setActiveFilter] = useState("All");

  const filtered =
    activeFilter === "All"
      ? properties
      : properties.filter((p) => p.type === activeFilter);

  return (
    <main className="min-h-screen bg-dark">
      {/* Navbar spacer */}
      <div className="h-20" />

      {/* Hero Banner */}
      <section className="relative h-[50vh] min-h-[400px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-b from-dark/60 via-dark/40 to-dark z-10" />
          <motion.div
            className="absolute inset-0"
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
          >
            <Image
              src="https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=1920&q=80"
              alt="Luxury properties collection"
              fill
              priority
              quality={75}
              sizes="100vw"
              className="object-cover object-center"
            />
          </motion.div>
        </div>

        <div className="relative z-20 text-center px-6">
          <motion.p
            className="text-gold text-sm tracking-[0.4em] uppercase mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            Our Collection
          </motion.p>
          <motion.h1
            className="font-serif text-5xl md:text-7xl lg:text-8xl"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            Properties
          </motion.h1>
          <motion.p
            className="text-text-secondary text-lg mt-6 max-w-lg mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
          >
            Explore our curated portfolio of the world&apos;s most
            extraordinary residences
          </motion.p>
        </div>
      </section>

      {/* Filters */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 pt-16">
        <motion.div
          className="flex flex-wrap gap-3 justify-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
        >
          {types.map((type) => (
            <button
              key={type}
              onClick={() => setActiveFilter(type)}
              className={`text-xs tracking-[0.2em] uppercase px-6 py-3 border transition-all duration-300 cursor-pointer ${
                activeFilter === type
                  ? "border-gold bg-gold text-dark"
                  : "border-border text-text-secondary hover:border-gold hover:text-gold"
              }`}
            >
              {type}
            </button>
          ))}
        </motion.div>
      </section>

      {/* Property Grid */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 pb-32" ref={ref}>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map((property, i) => (
            <motion.div
              key={property.id}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.1 * i }}
              layout
            >
              <Link
                href={`/properties/${property.id}`}
                className="group block"
              >
                <div className="relative h-[400px] overflow-hidden mb-6">
                  <Image
                    src={property.image}
                    alt={property.title}
                    fill
                    quality={75}
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/10 to-transparent opacity-50 group-hover:opacity-70 transition-opacity duration-500" />

                  {/* Status badge */}
                  <div className="absolute top-5 left-5">
                    <span
                      className={`text-[10px] tracking-[0.2em] uppercase px-4 py-2 backdrop-blur-sm border ${
                        property.status === "New Listing"
                          ? "border-gold/40 text-gold bg-dark/60"
                          : property.status === "Pending"
                          ? "border-white/20 text-white/60 bg-dark/60"
                          : "border-white/10 text-white bg-dark/60"
                      }`}
                    >
                      {property.status}
                    </span>
                  </div>

                  {/* Price */}
                  <div className="absolute bottom-5 right-5">
                    <span className="text-lg font-serif text-white">
                      {property.price}
                    </span>
                  </div>
                </div>

                <div className="space-y-3">
                  <p className="text-text-secondary text-xs tracking-[0.3em] uppercase">
                    {property.location}
                  </p>
                  <h3 className="font-serif text-2xl group-hover:text-gold transition-colors duration-300">
                    {property.title}
                  </h3>
                  <div className="flex gap-6 text-text-secondary text-sm">
                    <span>{property.beds} Beds</span>
                    <span className="text-border">|</span>
                    <span>{property.baths} Baths</span>
                    <span className="text-border">|</span>
                    <span>{property.sqft} sqft</span>
                  </div>
                  <motion.div
                    className="h-px bg-gradient-to-r from-gold to-transparent origin-left"
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    transition={{ duration: 0.8, delay: 0.3 }}
                  />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>
    </main>
  );
}
