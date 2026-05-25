"use client";

import { FadeIn } from "@/components/motion/FadeIn";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { LucideIcon } from "@/components/ui/LucideIcon";
import { values } from "@/lib/content";
import { motion } from "framer-motion";

export function Values() {
  return (
    <section className="py-24 bg-gradient-to-b from-white to-slate-50">
      <div className="container mx-auto px-4 lg:px-8">
        <SectionHeading
          eyebrow="Nos forces"
          title="L'excellence au service de"
          highlight="votre performance"
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((v, i) => (
            <FadeIn key={v.title} delay={i * 0.1}>
              <motion.div
                whileHover={{ y: -8 }}
                className="group relative p-8 rounded-2xl bg-white border border-navy/5 shadow-premium hover:shadow-gold transition-all duration-500 overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-gold/5 rounded-full -translate-y-1/2 translate-x-1/2 group-hover:bg-gold/10 transition-colors" />
                <div className="w-14 h-14 rounded-xl bg-navy flex items-center justify-center mb-6 group-hover:bg-gold transition-colors duration-300">
                  <LucideIcon
                    name={v.iconName}
                    className="w-7 h-7 text-gold group-hover:text-navy transition-colors"
                  />
                </div>
                <h3 className="text-xl font-bold text-navy mb-2">{v.title}</h3>
                <p className="text-navy/70 text-sm leading-relaxed">{v.description}</p>
              </motion.div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
