"use client";

import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { Property } from "../../data/properties";

export default function PropertyDetail({ property }: { property: Property }) {
  const [activeImage, setActiveImage] = useState(0);

  return (
    <main className="min-h-screen bg-dark">
      {/* Navbar spacer */}
      <div className="h-20" />

      {/* Back link */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-8">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Link
            href="/properties"
            className="inline-flex items-center gap-3 text-text-secondary text-sm tracking-[0.2em] uppercase hover:text-gold transition-colors duration-300 group"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              className="group-hover:-translate-x-1 transition-transform duration-300"
            >
              <path d="M19 12H5M5 12L12 19M5 12L12 5" />
            </svg>
            Back to Properties
          </Link>
        </motion.div>
      </div>

      {/* Image Gallery */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-4">
          {/* Main Image */}
          <motion.div
            className="relative h-[500px] lg:h-[600px] overflow-hidden"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={activeImage}
                className="absolute inset-0"
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
              >
                <Image
                  src={property.images[activeImage]}
                  alt={`${property.title} - Image ${activeImage + 1}`}
                  fill
                  quality={75}
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 75vw"
                  priority
                />
              </motion.div>
            </AnimatePresence>

            {/* Status badge */}
            <div className="absolute top-6 left-6 z-10">
              <span
                className={`text-[10px] tracking-[0.2em] uppercase px-5 py-2.5 backdrop-blur-md border ${
                  property.status === "New Listing"
                    ? "border-gold/40 text-gold bg-dark/70"
                    : property.status === "Pending"
                    ? "border-white/20 text-white/60 bg-dark/70"
                    : "border-white/10 text-white bg-dark/70"
                }`}
              >
                {property.status}
              </span>
            </div>

            {/* Nav arrows */}
            <div className="absolute bottom-6 right-6 z-10 flex gap-2">
              <button
                onClick={() =>
                  setActiveImage((prev) =>
                    prev === 0 ? property.images.length - 1 : prev - 1
                  )
                }
                className="w-12 h-12 border border-white/20 bg-dark/50 backdrop-blur-sm flex items-center justify-center hover:border-gold hover:text-gold transition-all duration-300 cursor-pointer"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <path d="M15 18L9 12L15 6" />
                </svg>
              </button>
              <button
                onClick={() =>
                  setActiveImage((prev) =>
                    prev === property.images.length - 1 ? 0 : prev + 1
                  )
                }
                className="w-12 h-12 border border-white/20 bg-dark/50 backdrop-blur-sm flex items-center justify-center hover:border-gold hover:text-gold transition-all duration-300 cursor-pointer"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <path d="M9 18L15 12L9 6" />
                </svg>
              </button>
            </div>
          </motion.div>

          {/* Thumbnail strip */}
          <motion.div
            className="flex lg:flex-col gap-3 overflow-x-auto lg:overflow-y-auto"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {property.images.map((img, i) => (
              <button
                key={i}
                onClick={() => setActiveImage(i)}
                className={`relative flex-shrink-0 w-24 h-24 lg:w-full lg:h-[138px] overflow-hidden transition-all duration-300 cursor-pointer ${
                  activeImage === i
                    ? "ring-2 ring-gold opacity-100"
                    : "opacity-40 hover:opacity-70"
                }`}
              >
                <Image
                  src={img}
                  alt={`Thumbnail ${i + 1}`}
                  fill
                  quality={50}
                  className="object-cover"
                  sizes="150px"
                />
              </button>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Property Info */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_400px] gap-16">
          {/* Left — Details */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <p className="text-text-secondary text-xs tracking-[0.3em] uppercase mb-3">
                {property.location} · {property.type}
              </p>
              <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl mb-4">
                {property.title}
              </h1>
              <p className="font-serif text-3xl text-gold mb-8">
                {property.price}
              </p>
            </motion.div>

            {/* Stats bar */}
            <motion.div
              className="flex flex-wrap gap-8 py-8 border-y border-border mb-10"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              {[
                { label: "Bedrooms", value: property.beds },
                { label: "Bathrooms", value: property.baths },
                { label: "Sq Ft", value: property.sqft },
                { label: "Year Built", value: property.year },
              ].map((stat) => (
                <div key={stat.label} className="text-center min-w-[80px]">
                  <p className="font-serif text-2xl text-white mb-1">
                    {stat.value}
                  </p>
                  <p className="text-text-secondary text-[10px] tracking-[0.2em] uppercase">
                    {stat.label}
                  </p>
                </div>
              ))}
            </motion.div>

            {/* Description */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              <h3 className="text-sm tracking-[0.2em] uppercase text-gold mb-6">
                About This Property
              </h3>
              <p className="text-text-secondary text-lg leading-relaxed">
                {property.description}
              </p>
            </motion.div>

            {/* Features */}
            <motion.div
              className="mt-14"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              <h3 className="text-sm tracking-[0.2em] uppercase text-gold mb-8">
                Key Features
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-5">
                {property.features.map((feature, i) => (
                  <motion.div
                    key={i}
                    className="flex items-start gap-4 text-text-secondary"
                    initial={{ opacity: 0, x: -15 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: 0.7 + i * 0.05 }}
                  >
                    <span className="text-gold mt-1.5 text-xs">&#10022;</span>
                    <span className="text-sm leading-relaxed">{feature}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right — Contact Card */}
          <motion.div
            className="lg:sticky lg:top-28 h-fit"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            <div className="border border-border bg-surface p-10">
              <h3 className="font-serif text-2xl mb-2">
                Interested in this property?
              </h3>
              <p className="text-text-secondary text-sm mb-8">
                Schedule a private viewing or request more information.
              </p>

              <div className="space-y-4 mb-8">
                <input
                  type="text"
                  placeholder="Full Name"
                  className="w-full bg-dark border border-border px-5 py-4 text-sm text-white placeholder:text-text-secondary focus:border-gold outline-none transition-colors duration-300"
                />
                <input
                  type="email"
                  placeholder="Email Address"
                  className="w-full bg-dark border border-border px-5 py-4 text-sm text-white placeholder:text-text-secondary focus:border-gold outline-none transition-colors duration-300"
                />
                <input
                  type="tel"
                  placeholder="Phone Number"
                  className="w-full bg-dark border border-border px-5 py-4 text-sm text-white placeholder:text-text-secondary focus:border-gold outline-none transition-colors duration-300"
                />
                <textarea
                  placeholder="Message (optional)"
                  rows={4}
                  className="w-full bg-dark border border-border px-5 py-4 text-sm text-white placeholder:text-text-secondary focus:border-gold outline-none transition-colors duration-300 resize-none"
                />
              </div>

              <button className="w-full py-5 bg-gold text-dark text-sm tracking-[0.2em] uppercase font-medium hover:bg-gold-light transition-all duration-300 hover:shadow-[0_0_40px_rgba(201,169,110,0.3)] cursor-pointer">
                Request a Viewing
              </button>

              <div className="mt-8 pt-8 border-t border-border">
                <p className="text-text-secondary text-xs tracking-[0.15em] uppercase mb-4">
                  Or contact directly
                </p>
                <a
                  href="tel:+18005551234"
                  className="flex items-center gap-3 text-white text-sm hover:text-gold transition-colors duration-300 mb-3"
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  >
                    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
                  </svg>
                  +1 (800) 555-1234
                </a>
                <a
                  href="mailto:inquiries@luxe.com"
                  className="flex items-center gap-3 text-white text-sm hover:text-gold transition-colors duration-300"
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  >
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                    <polyline points="22,6 12,13 2,6" />
                  </svg>
                  inquiries@luxe.com
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
