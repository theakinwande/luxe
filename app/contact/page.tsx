"use client";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import Image from "next/image";

export default function ContactPage() {
  const formRef = useRef(null);
  const isFormInView = useInView(formRef, { once: true, margin: "-50px" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-dark">
        {/* Hero Section */}
        <section className="relative h-[50vh] min-h-[400px] flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0">
            <div className="absolute inset-0 bg-gradient-to-b from-dark/70 via-dark/40 to-dark z-10" />
            <motion.div
              className="absolute inset-0"
              initial={{ scale: 1.1 }}
              animate={{ scale: 1 }}
              transition={{ duration: 1.5, ease: "easeOut" }}
            >
              <Image
                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1920&q=80"
                alt="Luxury estate exterior"
                fill
                priority
                quality={75}
                sizes="100vw"
                className="object-cover object-center"
              />
            </motion.div>
          </div>

          {/* Decorative rotating ring */}
          <motion.div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full border border-gold/5"
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 60, ease: "linear" }}
          />

          <div className="relative z-20 text-center px-6">
            <motion.p
              className="text-gold text-sm tracking-[0.4em] uppercase mb-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
            >
              Get In Touch
            </motion.p>
            <motion.h1
              className="font-serif text-5xl md:text-7xl lg:text-8xl"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
            >
              Contact <span className="text-gold italic">Us</span>
            </motion.h1>
            <motion.p
              className="text-text-secondary text-lg mt-6 max-w-xl mx-auto"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
            >
              We&apos;d love to hear from you. Whether you&apos;re looking for your dream
              home or simply have a question, our team is here to help.
            </motion.p>
          </div>
        </section>

        {/* Contact Form + Info Section */}
        <section
          className="max-w-7xl mx-auto px-6 lg:px-12 py-24"
          ref={formRef}
        >
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_400px] gap-16 lg:gap-24">
            {/* Left — Form */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={isFormInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8 }}
            >
              <p className="text-gold text-sm tracking-[0.4em] uppercase mb-4">
                Send Us a Message
              </p>
              <h2 className="font-serif text-4xl md:text-5xl mb-4">
                Start a Conversation
              </h2>
              <motion.div
                className="w-16 h-px bg-gold mb-10"
                initial={{ scaleX: 0 }}
                animate={isFormInView ? { scaleX: 1 } : {}}
                transition={{ delay: 0.3, duration: 0.8 }}
                style={{ originX: 0 }}
              />

              {submitted ? (
                <motion.div
                  className="border border-gold/30 bg-gold/5 p-12 text-center"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5 }}
                >
                  <div className="w-16 h-16 rounded-full border-2 border-gold flex items-center justify-center mx-auto mb-6">
                    <svg
                      width="28"
                      height="28"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      className="text-gold"
                    >
                      <path d="M20 6L9 17L4 12" />
                    </svg>
                  </div>
                  <h3 className="font-serif text-2xl mb-2">
                    Message Received
                  </h3>
                  <p className="text-text-secondary text-sm">
                    Thank you for reaching out. A member of our team will be in
                    touch within 24 hours.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-text-secondary text-xs tracking-[0.15em] uppercase mb-3">
                        First Name
                      </label>
                      <input
                        type="text"
                        required
                        className="w-full bg-surface border border-border px-5 py-4 text-sm text-white placeholder:text-text-secondary focus:border-gold outline-none transition-colors duration-300"
                        placeholder="John"
                      />
                    </div>
                    <div>
                      <label className="block text-text-secondary text-xs tracking-[0.15em] uppercase mb-3">
                        Last Name
                      </label>
                      <input
                        type="text"
                        required
                        className="w-full bg-surface border border-border px-5 py-4 text-sm text-white placeholder:text-text-secondary focus:border-gold outline-none transition-colors duration-300"
                        placeholder="Doe"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-text-secondary text-xs tracking-[0.15em] uppercase mb-3">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      className="w-full bg-surface border border-border px-5 py-4 text-sm text-white placeholder:text-text-secondary focus:border-gold outline-none transition-colors duration-300"
                      placeholder="john@example.com"
                    />
                  </div>

                  <div>
                    <label className="block text-text-secondary text-xs tracking-[0.15em] uppercase mb-3">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      className="w-full bg-surface border border-border px-5 py-4 text-sm text-white placeholder:text-text-secondary focus:border-gold outline-none transition-colors duration-300"
                      placeholder="+1 (800) 555-1234"
                    />
                  </div>

                  <div>
                    <label className="block text-text-secondary text-xs tracking-[0.15em] uppercase mb-3">
                      Interested In
                    </label>
                    <select
                      className="w-full bg-surface border border-border px-5 py-4 text-sm text-white focus:border-gold outline-none transition-colors duration-300 appearance-none cursor-pointer"
                      defaultValue=""
                    >
                      <option value="" disabled className="text-text-secondary">
                        Select a service
                      </option>
                      <option value="buying">Buying a Property</option>
                      <option value="selling">Selling a Property</option>
                      <option value="viewing">Schedule a Viewing</option>
                      <option value="consultation">Private Consultation</option>
                      <option value="other">Other Inquiry</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-text-secondary text-xs tracking-[0.15em] uppercase mb-3">
                      Message
                    </label>
                    <textarea
                      rows={5}
                      required
                      className="w-full bg-surface border border-border px-5 py-4 text-sm text-white placeholder:text-text-secondary focus:border-gold outline-none transition-colors duration-300 resize-none"
                      placeholder="Tell us about what you're looking for..."
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full sm:w-auto px-16 py-5 bg-gold text-dark text-sm tracking-[0.2em] uppercase font-medium hover:bg-gold-light transition-all duration-300 hover:shadow-[0_0_40px_rgba(201,169,110,0.3)] cursor-pointer"
                  >
                    Send Message
                  </button>
                </form>
              )}
            </motion.div>

            {/* Right — Contact Info Sidebar */}
            <motion.div
              className="space-y-10 lg:sticky lg:top-28 h-fit"
              initial={{ opacity: 0, y: 40 }}
              animate={isFormInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              {/* Office */}
              <div className="border border-border bg-surface p-8">
                <h3 className="text-sm tracking-[0.2em] uppercase text-gold mb-6">
                  Our Office
                </h3>
                <div className="flex items-start gap-4 text-text-secondary text-sm leading-relaxed">
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    className="text-gold mt-0.5 flex-shrink-0"
                  >
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                  <div>
                    <p className="text-white mb-1">LUXE Real Estate</p>
                    <p>
                      1200 Fifth Avenue, Suite 3800
                      <br />
                      New York, NY 10029
                    </p>
                  </div>
                </div>
              </div>

              {/* Direct Contact */}
              <div className="border border-border bg-surface p-8">
                <h3 className="text-sm tracking-[0.2em] uppercase text-gold mb-6">
                  Direct Contact
                </h3>
                <div className="space-y-5">
                  <a
                    href="tel:+18005551234"
                    className="flex items-center gap-4 text-white text-sm hover:text-gold transition-colors duration-300 group"
                  >
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      className="text-gold flex-shrink-0"
                    >
                      <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
                    </svg>
                    +1 (800) 555-1234
                  </a>
                  <a
                    href="mailto:inquiries@luxe.com"
                    className="flex items-center gap-4 text-white text-sm hover:text-gold transition-colors duration-300 group"
                  >
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      className="text-gold flex-shrink-0"
                    >
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                      <polyline points="22,6 12,13 2,6" />
                    </svg>
                    inquiries@luxe.com
                  </a>
                </div>
              </div>

              {/* Hours */}
              <div className="border border-border bg-surface p-8">
                <h3 className="text-sm tracking-[0.2em] uppercase text-gold mb-6">
                  Office Hours
                </h3>
                <div className="space-y-3 text-sm">
                  {[
                    { day: "Monday — Friday", time: "9:00 AM — 7:00 PM" },
                    { day: "Saturday", time: "10:00 AM — 5:00 PM" },
                    { day: "Sunday", time: "By Appointment" },
                  ].map((item) => (
                    <div
                      key={item.day}
                      className="flex justify-between items-center"
                    >
                      <span className="text-text-secondary">{item.day}</span>
                      <span className="text-white">{item.time}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Social subtle hint */}
              <div className="text-center pt-4">
                <p className="text-text-secondary text-xs tracking-[0.15em] uppercase mb-4">
                  Follow Us
                </p>
                <div className="flex justify-center gap-6">
                  {["Instagram", "LinkedIn", "Twitter"].map((social) => (
                    <a
                      key={social}
                      href="#"
                      className="text-text-secondary text-xs tracking-[0.15em] uppercase hover:text-gold transition-colors duration-300"
                    >
                      {social}
                    </a>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
