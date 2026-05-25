"use client";

import { FadeIn } from "@/components/motion/FadeIn";
import { LucideIcon } from "@/components/ui/LucideIcon";
import type { Service } from "@/lib/services-data";
import { cn } from "@/lib/utils";
import { ArrowLeft, CheckCircle2, ChevronDown } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export function ServiceDetail({ service }: { service: Service }) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <article>
      <section className="relative min-h-[50vh] flex items-end overflow-hidden">
        <Image
          src={service.image}
          alt={service.title}
          fill
          priority
          unoptimized
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-hero-overlay" />
        <div className="container relative z-10 mx-auto px-4 lg:px-8 pb-16 pt-32">
          <Link
            href="/#services"
            className="inline-flex items-center gap-2 text-white/80 hover:text-gold text-sm mb-6 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> Retour aux services
          </Link>
          <span
            className={cn(
              "inline-block w-12 h-12 rounded-full flex items-center justify-center font-bold mb-4",
              service.color === "gold" ? "bg-gold text-navy" : "bg-white text-navy"
            )}
          >
            {service.number}
          </span>
          <h1 className="font-display text-3xl md:text-5xl font-bold text-white max-w-4xl">
            {service.title}
          </h1>
          <p className="mt-4 text-white/80 text-lg max-w-2xl">{service.short}</p>
        </div>
      </section>

      <section className="py-20 container mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-12">
            <FadeIn>
              <h2 className="text-2xl font-bold text-navy mb-6">Nos prestations</h2>
              <div className="grid sm:grid-cols-2 gap-3">
                {service.features.map((f) => (
                  <div key={f} className="flex items-start gap-2 p-3 rounded-lg bg-slate-50">
                    <CheckCircle2 className="w-5 h-5 text-gold flex-shrink-0 mt-0.5" />
                    <span className="text-navy text-sm">{f}</span>
                  </div>
                ))}
              </div>
            </FadeIn>

            {service.sections.map((section, i) => (
              <FadeIn key={section.title} delay={i * 0.1}>
                <h3 className="text-xl font-bold text-navy mb-4">{section.title}</h3>
                <ul className="space-y-2">
                  {section.items.map((item) => (
                    <li key={item} className="flex items-center gap-2 text-navy/80">
                      <span className="w-1.5 h-1.5 rounded-full bg-gold" />
                      {item}
                    </li>
                  ))}
                </ul>
              </FadeIn>
            ))}

            <FadeIn>
              <h2 className="text-2xl font-bold text-navy mb-6">Notre processus</h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {service.process.map((step, i) => (
                  <div
                    key={step}
                    className="relative p-5 rounded-xl bg-navy text-white"
                  >
                    <span className="text-gold text-3xl font-bold opacity-50">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <p className="mt-2 text-sm font-medium">{step}</p>
                  </div>
                ))}
              </div>
            </FadeIn>

            <FadeIn>
              <h2 className="text-2xl font-bold text-navy mb-6">FAQ</h2>
              <div className="space-y-3">
                {service.faq.map((item, i) => (
                  <div
                    key={item.q}
                    className="rounded-xl border border-navy/10 overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(openFaq === i ? null : i)}
                      className="w-full flex items-center justify-between p-5 text-left font-semibold text-navy hover:bg-slate-50 transition-colors"
                    >
                      {item.q}
                      <ChevronDown
                        className={cn(
                          "w-5 h-5 text-gold transition-transform",
                          openFaq === i && "rotate-180"
                        )}
                      />
                    </button>
                    {openFaq === i && (
                      <p className="px-5 pb-5 text-navy/70 text-sm leading-relaxed">
                        {item.a}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </FadeIn>
          </div>

          <FadeIn className="lg:col-span-1">
            <div className="sticky top-28 p-8 rounded-2xl bg-navy text-white shadow-premium">
              <LucideIcon name={service.iconName} className="w-12 h-12 text-gold mb-4" />
              <h3 className="text-xl font-bold mb-4">Demander une consultation</h3>
              <p className="text-white/70 text-sm mb-6">
                Échangeons sur vos enjeux et définissons un accompagnement sur-mesure.
              </p>
              <Link
                href="/#contact"
                className="block w-full text-center py-4 rounded-full bg-gold text-navy font-semibold hover:bg-gold-light transition-colors"
              >
                Prendre rendez-vous
              </Link>
              <Link
                href="/formations"
                className="block w-full text-center py-3 mt-3 rounded-full border border-white/30 text-white text-sm hover:bg-white/10 transition-colors"
              >
                Voir nos formations
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>
    </article>
  );
}
