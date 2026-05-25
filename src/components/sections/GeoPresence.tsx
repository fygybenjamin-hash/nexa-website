"use client";

import { FadeIn } from "@/components/motion/FadeIn";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SITE } from "@/lib/site";
import { motion } from "framer-motion";
import { MapPin } from "lucide-react";

const regions = [
  { name: "Sénégal", x: "42%", y: "48%", primary: true },
  { name: "Côte d'Ivoire", x: "38%", y: "55%" },
  { name: "Mali", x: "40%", y: "38%" },
  { name: "Burkina Faso", x: "42%", y: "42%" },
  { name: "Bénin", x: "48%", y: "52%" },
  { name: "Togo", x: "47%", y: "50%" },
];

export function GeoPresence() {
  return (
    <section className="py-24 bg-navy relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(201,162,39,0.12),transparent_70%)]" />
      <div className="container relative mx-auto px-4 lg:px-8">
        <SectionHeading
          eyebrow="Présence"
          title="Sénégal &"
          highlight="espace UEMOA"
          subtitle="Interventions sur l'ensemble de l'Union Économique et Monétaire Ouest-Africaine."
          light
        />

        <FadeIn>
          <div className="relative max-w-4xl mx-auto aspect-[16/10] rounded-2xl bg-navy-light/50 border border-gold/20 overflow-hidden">
            <svg
              viewBox="0 0 400 250"
              className="w-full h-full opacity-20"
              aria-hidden
            >
              <ellipse cx="200" cy="125" rx="180" ry="100" fill="none" stroke="#C9A227" strokeWidth="1" />
            </svg>

            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <MapPin className="w-12 h-12 text-gold mx-auto mb-2" />
                <p className="text-white font-display text-2xl font-bold">Afrique de l&apos;Ouest</p>
                <p className="text-gold text-sm mt-1">{SITE.location}</p>
              </div>
            </div>

            {regions.map((r, i) => (
              <motion.button
                key={r.name}
                type="button"
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="absolute group"
                style={{ left: r.x, top: r.y }}
                aria-label={r.name}
              >
                <span
                  className={`block w-3 h-3 rounded-full ${
                    r.primary ? "bg-gold" : "bg-white/60"
                  } animate-pulse`}
                />
                <span className="absolute left-4 top-1/2 -translate-y-1/2 whitespace-nowrap px-2 py-1 rounded bg-white text-navy text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity shadow-lg">
                  {r.name}
                </span>
              </motion.button>
            ))}
          </div>

          <p className="text-center text-white/60 text-sm mt-8 max-w-2xl mx-auto">
            Nous accompagnons startups, TPE/PME, grandes entreprises et institutions
            avec une expertise adaptée aux réalités du marché ouest-africain.
          </p>
        </FadeIn>
      </div>
    </section>
  );
}
