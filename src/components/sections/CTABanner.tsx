"use client";

import { SITE } from "@/lib/site";
import { motion } from "framer-motion";
import Link from "next/link";

export function CTABanner() {
  return (
    <section className="py-16">
      <div className="container mx-auto px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative rounded-2xl overflow-hidden bg-gradient-to-r from-navy via-navy-light to-navy p-10 md:p-14 text-center"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_50%,rgba(201,162,39,0.25),transparent_60%)]" />
          <div className="relative z-10">
            <p className="text-gold text-sm font-semibold tracking-[0.2em] uppercase mb-3">
              Prêt à performer ?
            </p>
            <h2 className="font-display text-2xl md:text-4xl font-bold text-white max-w-3xl mx-auto">
              Des solutions sur-mesure pour des décisions plus sûres et une performance durable.
            </h2>
            <Link
              href="/#contact"
              className="inline-block mt-8 px-8 py-4 rounded-full bg-gold text-navy font-semibold hover:bg-gold-light transition-all shadow-gold hover:scale-105"
            >
              Demander une consultation — {SITE.phone}
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
