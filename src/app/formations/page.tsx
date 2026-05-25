import { SectionHeading } from "@/components/ui/SectionHeading";
import { formationCatalog, trainingCalendar } from "@/lib/content";
import { IMAGES } from "@/lib/images";
import { BookOpen, Calendar, Users } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { FormationsBrochureActions } from "./FormationsBrochureActions";

export const metadata: Metadata = {
  title: "Formations",
  description:
    "Catalogue de formations NEXA : Excel, Power BI, contrôle de gestion, comptabilité et pilotage de la performance au Sénégal.",
};

export default function FormationsPage() {
  return (
    <>
      <section className="relative min-h-[40vh] flex items-center overflow-hidden">
        <Image
          src={IMAGES.formationsHero}
          alt="Session de formation NEXA"
          fill
          unoptimized
          className="object-cover object-center"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-hero-overlay" />
        <div className="container relative z-10 mx-auto px-4 lg:px-8 pt-32 pb-16">
          <p className="text-gold text-sm tracking-[0.2em] uppercase mb-2">Catalogue</p>
          <h1 className="font-display text-4xl md:text-5xl font-bold text-white">
            Formation & Renforcement des Capacités
          </h1>
          <p className="mt-4 text-white/80 max-w-2xl">
            Programmes pratiques pour dirigeants, équipes finance et professionnels.
          </p>
        </div>
      </section>

      <section className="py-20 container mx-auto px-4 lg:px-8">
        <SectionHeading
          eyebrow="Programmes"
          title="Catalogue de"
          highlight="formations"
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {formationCatalog.map((f) => (
            <article
              key={f.title}
              className="h-full p-6 rounded-2xl bg-white border border-navy/5 shadow-premium hover:shadow-gold hover:-translate-y-1 transition-all duration-300"
            >
              <BookOpen className="w-10 h-10 text-gold mb-4" />
              <h3 className="text-lg font-bold text-navy">{f.title}</h3>
              <div className="mt-4 space-y-2 text-sm text-navy/70">
                <p className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-gold" /> {f.duration}
                </p>
                <p className="flex items-center gap-2">
                  <Users className="w-4 h-4 text-gold" /> {f.audience}
                </p>
                <span className="inline-block px-3 py-1 rounded-full bg-navy/5 text-xs font-medium">
                  {f.level}
                </span>
              </div>
              <Link
                href="/#contact"
                className="mt-6 block text-center py-3 rounded-full bg-gold text-navy font-semibold text-sm hover:bg-gold-light transition-colors"
              >
                S&apos;inscrire
              </Link>
            </article>
          ))}
        </div>

        <div className="mt-16">
          <h2 className="text-2xl font-bold text-navy mb-6 text-center">
            Calendrier des prochaines sessions
          </h2>
          <div className="max-w-2xl mx-auto rounded-2xl overflow-hidden border border-navy/10">
            <table className="w-full text-sm">
              <thead className="bg-navy text-white">
                <tr>
                  <th className="px-6 py-4 text-left">Date</th>
                  <th className="px-6 py-4 text-left">Formation</th>
                  <th className="px-6 py-4 text-right">Places</th>
                </tr>
              </thead>
              <tbody>
                {trainingCalendar.map((row) => (
                  <tr key={row.date} className="border-t border-navy/10 hover:bg-slate-50">
                    <td className="px-6 py-4 font-medium text-navy">{row.date}</td>
                    <td className="px-6 py-4 text-navy/80">{row.course}</td>
                    <td className="px-6 py-4 text-right text-gold font-semibold">{row.spots}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <FormationsBrochureActions />
      </section>
    </>
  );
}
