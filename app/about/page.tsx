"use client";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { motion } from "framer-motion";
import Image from "next/image";

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-dark">
        {/* Hero Section */}
        <section className="relative h-[60vh] min-h-[400px] flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0">
            <div className="absolute inset-0 bg-gradient-to-b from-dark/70 via-dark/40 to-dark z-10" />
            <motion.div
              className="absolute inset-0"
              initial={{ scale: 1.1 }}
              animate={{ scale: 1 }}
              transition={{ duration: 1.5, ease: "easeOut" }}
            >
              <Image
                src="https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=1920&q=80"
                alt="Luxury property interior"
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
              Our Story
            </motion.p>
            <motion.h1
              className="font-serif text-5xl md:text-7xl lg:text-8xl"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
            >
              Where Vision Meets Legacy
            </motion.h1>
            <motion.p
              className="text-text-secondary text-lg mt-6 max-w-xl mx-auto"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
            >
              Discover the philosophy, people, and passion behind LUXE Real
              Estate.
            </motion.p>
          </div>
        </section>

        {/* Story Section */}
        <section className="max-w-5xl mx-auto px-6 lg:px-0 py-24">
          <motion.h2
            className="font-serif text-4xl md:text-6xl mb-10 text-gold"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            Our Philosophy
          </motion.h2>
          <motion.p
            className="text-text-secondary text-lg leading-relaxed mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            For over two decades, LUXE has curated the world’s most
            extraordinary collection of luxury properties. Our approach
            transcends traditional real estate — we create experiences, craft
            lifestyles, and build legacies. Every property in our portfolio is
            handpicked for its architectural distinction, sense of place, and
            potential to become the backdrop for life’s most extraordinary
            moments.
          </motion.p>
          <motion.p
            className="text-text-secondary text-lg leading-relaxed mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            Our team is composed of visionaries, architects, and storytellers
            who believe that luxury is not just a price point, but a state of
            mind. We are committed to discretion, integrity, and a relentless
            pursuit of excellence in every transaction.
          </motion.p>
          <motion.p
            className="text-text-secondary text-lg leading-relaxed mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            At LUXE, we don’t just sell homes — we help our clients realize
            their dreams and leave a mark on the world. Welcome to a new era of
            real estate, where vision meets legacy.
          </motion.p>
        </section>

        {/* Team Section */}
        <section className="max-w-7xl mx-auto px-6 lg:px-12 py-24">
          <motion.h2
            className="font-serif text-4xl md:text-6xl mb-10 text-gold"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            Meet Our Team
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[1, 2, 3].map((i) => (
              <motion.div
                key={i}
                className="bg-surface border border-border p-8 rounded-xl flex flex-col items-center text-center"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 * i }}
              >
                <div className="w-28 h-28 rounded-full overflow-hidden mb-6 border-4 border-gold/30">
                  <Image
                    src={`https://randomuser.me/api/portraits/men/${i + 10}.jpg`}
                    alt="Team Member"
                    width={112}
                    height={112}
                    quality={75}
                    loading="lazy"
                    className="object-cover w-full h-full"
                  />
                </div>
                <h3 className="font-serif text-2xl mb-2 text-white">
                  {["Alex Morgan", "Jordan Lee", "Chris Taylor"][i - 1]}
                </h3>
                <p className="text-gold text-xs tracking-[0.2em] uppercase mb-3">
                  {
                    [
                      "Founder & CEO",
                      "Head of Client Experience",
                      "Lead Architect",
                    ][i - 1]
                  }
                </p>
                <p className="text-text-secondary text-sm">
                  {
                    [
                      "Visionary leader with 25+ years in luxury real estate.",
                      "Expert in bespoke client journeys and global property search.",
                      "Award-winning architect shaping iconic residences.",
                    ][i - 1]
                  }
                </p>
              </motion.div>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
