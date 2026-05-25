"use client";

import { FadeIn } from "@/components/motion/FadeIn";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { aboutMission, aboutValues, clients } from "@/lib/content";
import { IMAGES } from "@/lib/images";
import { Building2 } from "lucide-react";
import Image from "next/image";

export function About() {
  return (
    <section id="a-propos" className="py-24 bg-white">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <FadeIn>
            <div className="relative rounded-2xl overflow-hidden shadow-premium aspect-[4/3]">
              <Image
                src={IMAGES.about}
                alt="Équipe NEXA Performance Consulting en réunion"
                fill
                unoptimized
                className="object-cover object-center"
                sizes="(max-width:1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-navy/80 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <p className="text-gold text-xs tracking-[0.3em] uppercase mb-2">
                  Notre mission
                </p>
                <p className="text-white text-lg font-medium leading-relaxed">
                  {aboutMission}
                </p>
              </div>
            </div>
          </FadeIn>

          <div>
            <SectionHeading
              eyebrow="À propos"
              title="NEXA Performance"
              highlight="Consulting"
              center={false}
            />

            <FadeIn delay={0.1}>
              <p className="text-navy/70 leading-relaxed mb-8">
                NEXA Performance Consulting est un cabinet de conseil stratégique,
                finance et accompagnement opérationnel. Nous transformons les données
                en décisions éclairées pour les entreprises ambitieuses au Sénégal
                et dans l&apos;espace UEMOA.
              </p>
            </FadeIn>

            <div className="grid sm:grid-cols-2 gap-4 mb-8">
              {aboutValues.map((v, i) => (
                <FadeIn key={v.title} delay={0.15 + i * 0.05}>
                  <div className="p-4 rounded-xl border border-navy/10 hover:border-gold/30 transition-colors">
                    <h4 className="font-semibold text-navy">{v.title}</h4>
                    <p className="text-sm text-navy/60 mt-1">{v.desc}</p>
                  </div>
                </FadeIn>
              ))}
            </div>

            <FadeIn delay={0.3}>
              <p className="text-sm font-semibold text-navy mb-3">Nos clients</p>
              <div className="flex flex-wrap gap-3">
                {clients.map((c) => (
                  <span
                    key={c}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-navy/5 text-navy text-sm"
                  >
                    <Building2 className="w-4 h-4 text-gold" />
                    {c}
                  </span>
                ))}
              </div>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}
