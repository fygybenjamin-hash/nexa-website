"use client";

import { FadeIn } from "@/components/motion/FadeIn";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { blogPosts } from "@/lib/blog-posts";
import { ArrowRight, Calendar } from "lucide-react";
import Link from "next/link";

export function Blog() {
  return (
    <section id="blog" className="py-24 bg-slate-50">
      <div className="container mx-auto px-4 lg:px-8">
        <SectionHeading
          eyebrow="Actualités"
          title="Blog &"
          highlight="insights"
          subtitle="Analyses, conseils et tendances pour piloter votre performance."
        />

        <div className="grid md:grid-cols-3 gap-8">
          {blogPosts.map((post, i) => (
            <FadeIn key={post.slug} delay={i * 0.1} className="h-full">
              <Link
                href={`/blog/${post.slug}`}
                className="group flex h-full flex-col rounded-2xl bg-white overflow-hidden shadow-premium hover:shadow-gold transition-all"
              >
                <div className="h-2 bg-gradient-to-r from-navy to-gold" />
                <div className="p-6 flex flex-col flex-1">
                  <span className="text-xs font-semibold text-gold uppercase tracking-wider">
                    {post.category}
                  </span>
                  <h3 className="mt-3 text-lg font-bold text-navy group-hover:text-gold transition-colors">
                    {post.title}
                  </h3>
                  <p className="mt-2 text-sm text-navy/70 flex-1">{post.excerpt}</p>
                  <div className="mt-4 flex items-center justify-between">
                    <span className="flex items-center gap-1 text-xs text-navy/50">
                      <Calendar className="w-3 h-3" />
                      {post.date}
                    </span>
                    <span className="inline-flex items-center gap-1 text-sm font-semibold text-gold group-hover:gap-2 transition-all">
                      Lire <ArrowRight className="w-4 h-4" />
                    </span>
                  </div>
                </div>
              </Link>
            </FadeIn>
          ))}
        </div>

        <FadeIn className="mt-12 text-center">
          <div className="inline-flex flex-col sm:flex-row items-center gap-4 p-6 rounded-2xl bg-navy text-white">
            <div>
              <p className="font-semibold">Newsletter NEXA</p>
              <p className="text-sm text-white/70">Recevez nos analyses chaque mois</p>
            </div>
            <form
              className="flex gap-2 w-full sm:w-auto"
              onSubmit={(e) => e.preventDefault()}
            >
              <input
                type="email"
                placeholder="Votre email"
                className="px-4 py-2 rounded-full bg-white/10 border border-white/20 text-white placeholder:text-white/50 text-sm min-w-[200px] focus:outline-none focus:border-gold"
                aria-label="Email newsletter"
              />
              <button
                type="submit"
                className="px-5 py-2 rounded-full bg-gold text-navy font-semibold text-sm hover:bg-gold-light transition-colors whitespace-nowrap"
              >
                S&apos;inscrire
              </button>
            </form>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
