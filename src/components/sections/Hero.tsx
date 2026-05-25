"use client";

import { SITE } from "@/lib/site";
import { IMAGES } from "@/lib/images";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export function Hero() {
  return (
    <section
      id="accueil"
      className="relative min-h-screen flex items-center overflow-hidden scroll-mt-24"
    >
      <div className="absolute inset-0">
        <Image
          src={IMAGES.hero}
          alt="NEXA Performance Consulting - Conseil stratégique"
          fill
          priority
          unoptimized
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-hero-overlay" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_50%,rgba(201,162,39,0.15),transparent_60%)]" />
      </div>

      <div className="container relative z-10 mx-auto px-4 lg:px-8 pt-32 pb-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-gold/30 text-gold text-sm mb-6"
          >
            <Sparkles className="w-4 h-4" />
            <span className="tracking-wide uppercase text-xs font-semibold">
              Performance Consulting
            </span>
          </motion.div>

          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.1]">
            <span className="block">Votre partenaire</span>
            <span className="block text-gold">de réussite</span>
          </h1>

          <p className="mt-6 text-lg md:text-xl text-white/85 max-w-xl leading-relaxed">
            {SITE.subtitle}
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/#services"
              className="group inline-flex items-center gap-2 px-8 py-4 rounded-full bg-gold text-navy font-semibold hover:bg-gold-light transition-all shadow-gold hover:scale-105"
            >
              Découvrir nos services
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href="/#contact"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full border-2 border-white/40 text-white font-semibold hover:bg-white/10 backdrop-blur-sm transition-all"
            >
              Nous contacter
            </Link>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2 text-white/50"
        >
          <span className="text-xs tracking-widest uppercase">Défiler</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="w-px h-12 bg-gradient-to-b from-gold to-transparent"
          />
        </motion.div>
      </div>
    </section>
  );
}
