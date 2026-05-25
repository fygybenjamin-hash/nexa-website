"use client";

import { FadeIn } from "@/components/motion/FadeIn";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SITE } from "@/lib/site";
import { Mail, MapPin, MessageCircle, Phone, Send } from "lucide-react";
import { FormEvent, useState } from "react";

export function Contact() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("loading");

    const form = e.currentTarget;
    const data = new FormData(form);

    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      const body = encodeURIComponent(
        `Nom: ${data.get("name")}\nEmail: ${data.get("email")}\nTéléphone: ${data.get("phone")}\n\nMessage:\n${data.get("message")}`
      );
      window.location.href = `mailto:${SITE.email}?subject=Contact NEXA&body=${body}`;
      setStatus("success");
      form.reset();
      return;
    }

    try {
      const emailjs = (await import("@emailjs/browser")).default;
      await emailjs.send(
        serviceId,
        templateId,
        {
          from_name: data.get("name"),
          from_email: data.get("email"),
          phone: data.get("phone"),
          message: data.get("message"),
        },
        publicKey
      );
      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="py-24 bg-gradient-to-b from-white to-slate-50">
      <div className="container mx-auto px-4 lg:px-8">
        <SectionHeading
          eyebrow="Contact"
          title="Parlons de"
          highlight="votre projet"
          subtitle="Une équipe à votre écoute pour transformer vos ambitions en performance."
        />

        <div className="grid lg:grid-cols-5 gap-12">
          <FadeIn className="lg:col-span-2 space-y-6">
            {[
              { icon: Phone, label: "Téléphone", value: SITE.phone, href: `tel:${SITE.phoneIntl.replace(/\s/g, "")}` },
              { icon: Mail, label: "Email", value: SITE.email, href: `mailto:${SITE.email}` },
              { icon: MapPin, label: "Zone", value: SITE.location },
            ].map((item) => (
              <div
                key={item.label}
                className="flex gap-4 p-5 rounded-xl bg-white border border-navy/5 shadow-sm hover:shadow-premium transition-shadow"
              >
                <div className="w-12 h-12 rounded-xl bg-navy flex items-center justify-center flex-shrink-0">
                  <item.icon className="w-5 h-5 text-gold" />
                </div>
                <div>
                  <p className="text-xs text-navy/50 uppercase tracking-wider">{item.label}</p>
                  {item.href ? (
                    <a href={item.href} className="font-semibold text-navy hover:text-gold transition-colors">
                      {item.value}
                    </a>
                  ) : (
                    <p className="font-semibold text-navy">{item.value}</p>
                  )}
                </div>
              </div>
            ))}

            <a
              href={SITE.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="block p-6 rounded-xl bg-navy text-white text-center hover:bg-navy-light transition-colors shadow-premium"
            >
              <div className="w-14 h-14 mx-auto rounded-full bg-gold/20 flex items-center justify-center mb-3">
                <MessageCircle className="w-7 h-7 text-gold" />
              </div>
              <p className="font-semibold">WhatsApp direct</p>
              <p className="mt-1 text-sm text-white/70">{SITE.phone}</p>
              <p className="mt-3 text-xs text-gold">Réponse rapide — cliquez pour écrire</p>
            </a>
          </FadeIn>

          <FadeIn delay={0.1} className="lg:col-span-3">
            <form
              onSubmit={handleSubmit}
              className="p-8 rounded-2xl bg-white border border-navy/5 shadow-premium space-y-5"
            >
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-navy mb-1">
                    Nom complet *
                  </label>
                  <input
                    id="name"
                    name="name"
                    required
                    className="w-full px-4 py-3 rounded-lg border border-navy/15 focus:border-gold focus:ring-1 focus:ring-gold outline-none transition-colors"
                    placeholder="Votre nom"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-navy mb-1">
                    Email *
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    className="w-full px-4 py-3 rounded-lg border border-navy/15 focus:border-gold focus:ring-1 focus:ring-gold outline-none transition-colors"
                    placeholder="email@exemple.com"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-navy mb-1">
                  Téléphone
                </label>
                <input
                  id="phone"
                  name="phone"
                  className="w-full px-4 py-3 rounded-lg border border-navy/15 focus:border-gold focus:ring-1 focus:ring-gold outline-none transition-colors"
                  placeholder="+221 ..."
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-navy mb-1">
                  Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  className="w-full px-4 py-3 rounded-lg border border-navy/15 focus:border-gold focus:ring-1 focus:ring-gold outline-none transition-colors resize-none"
                  placeholder="Décrivez votre besoin..."
                />
              </div>
              <button
                type="submit"
                disabled={status === "loading"}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-gold text-navy font-semibold hover:bg-gold-light disabled:opacity-60 transition-all"
              >
                <Send className="w-5 h-5" />
                {status === "loading" ? "Envoi..." : "Envoyer le message"}
              </button>
              {status === "success" && (
                <p className="text-green-700 text-sm">Message envoyé avec succès. Nous vous répondrons rapidement.</p>
              )}
              {status === "error" && (
                <p className="text-red-600 text-sm">Erreur d&apos;envoi. Contactez-nous par WhatsApp ou email.</p>
              )}
            </form>
          </FadeIn>
        </div>

        <FadeIn className="mt-12">
          <div className="rounded-2xl overflow-hidden h-80 border border-navy/10 shadow-premium">
            <iframe
              title="Carte Sénégal"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d385858.48!2d-17.467686!3d14.716677!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xec10ca7e0aab0c7%3A0x25b4d314eac2e4c4!2sDakar%2C%20Senegal!5e0!3m2!1sfr!2ssn!4v1"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
