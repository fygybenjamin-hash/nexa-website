"use client";

import { FadeIn } from "@/components/motion/FadeIn";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { stats, whyChoose } from "@/lib/content";
import { CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";

export function WhyChoose() {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4 lg:px-8">
        <SectionHeading
          eyebrow="Pourquoi NEXA"
          title="Pourquoi choisir"
          highlight="NEXA"
          subtitle="Un cabinet de conseil premium, ancré localement et tourné vers la performance."
        />

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <div className="grid sm:grid-cols-2 gap-4">
            {whyChoose.map((item, i) => (
              <FadeIn key={item.title} delay={i * 0.05}>
                <div className="flex gap-3 p-4 rounded-xl hover:bg-slate-50 transition-colors">
                  <CheckCircle2 className="w-5 h-5 text-gold flex-shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-semibold text-navy">{item.title}</h3>
                    <p className="text-sm text-navy/70 mt-1">{item.description}</p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>

          <FadeIn>
            <div className="grid grid-cols-2 gap-6 p-8 rounded-2xl bg-navy text-white shadow-premium">
              {stats.map((stat) => (
                <div key={stat.label} className="text-center p-4">
                  <p className="text-4xl md:text-5xl font-bold text-gold">
                    <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                  </p>
                  <p className="mt-2 text-sm text-white/70">{stat.label}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 space-y-4">
              {[
                { label: "Expertise finance & stratégie", pct: 95 },
                { label: "Satisfaction client", pct: 98 },
                { label: "Couverture UEMOA", pct: 90 },
              ].map((bar) => (
                <div key={bar.label}>
                  <div className="flex justify-between text-sm text-navy mb-1">
                    <span>{bar.label}</span>
                    <span className="font-semibold text-gold">{bar.pct}%</span>
                  </div>
                  <div className="h-2 bg-navy/10 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${bar.pct}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.2, ease: "easeOut" }}
                      className="h-full bg-gradient-to-r from-gold to-gold-light rounded-full"
                    />
                  </div>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
