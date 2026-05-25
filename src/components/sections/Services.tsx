"use client";

import { FadeIn } from "@/components/motion/FadeIn";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { LucideIcon } from "@/components/ui/LucideIcon";
import { services } from "@/lib/services-data";
import { cn } from "@/lib/utils";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

export function Services() {
  return (
    <section id="services" className="py-24 bg-navy text-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-30 bg-[radial-gradient(circle_at_80%_20%,rgba(201,162,39,0.2),transparent_50%)]" />

      <div className="container relative mx-auto px-4 lg:px-8">
        <SectionHeading
          eyebrow="Expertises"
          title="Nos"
          highlight="services"
          subtitle="Quatre pôles d'expertise pour transformer vos ambitions en performance durable."
          light
        />

        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {services.map((service, i) => (
            <FadeIn key={service.slug} delay={i * 0.1}>
              <Link href={`/services/${service.slug}`}>
                <motion.article
                  whileHover={{ y: -6 }}
                  className="group relative h-full rounded-2xl overflow-hidden border border-white/10 bg-white/5 backdrop-blur-sm hover:border-gold/40 transition-all duration-500"
                >
                  <div className="relative h-48 overflow-hidden">
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      unoptimized
                      className="object-cover object-center opacity-50 group-hover:scale-105 transition-transform duration-700"
                      sizes="(max-width:768px) 100vw, 50vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/60 to-transparent" />
                    <span
                      className={cn(
                        "absolute top-4 left-4 w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm",
                        service.color === "gold"
                          ? "bg-gold text-navy"
                          : "bg-navy-light text-gold border border-gold"
                      )}
                    >
                      {service.number}
                    </span>
                    <div className="absolute top-4 right-4 w-12 h-12 rounded-xl bg-white/10 backdrop-blur flex items-center justify-center group-hover:bg-gold transition-colors">
                      <LucideIcon
                        name={service.iconName}
                        className="w-6 h-6 text-gold group-hover:text-navy"
                      />
                    </div>
                  </div>

                  <div className="p-6 lg:p-8">
                    <h3 className="text-xl font-bold text-white group-hover:text-gold transition-colors pr-8">
                      {service.title}
                    </h3>
                    <p className="mt-3 text-white/70 text-sm leading-relaxed line-clamp-2">
                      {service.short}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-1 text-gold text-sm font-semibold">
                      En savoir plus
                      <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </span>
                  </div>
                </motion.article>
              </Link>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
