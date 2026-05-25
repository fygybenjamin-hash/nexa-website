import { SITE } from "@/lib/site";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Mentions légales",
};

export default function MentionsLegalesPage() {
  return (
    <div className="container mx-auto px-4 lg:px-8 py-32 max-w-3xl">
      <h1 className="font-display text-4xl font-bold text-navy mb-8">Mentions légales</h1>
      <div className="prose prose-navy space-y-6 text-navy/80">
        <section>
          <h2 className="text-xl font-semibold text-navy">Éditeur</h2>
          <p>{SITE.name}</p>
          <p>{SITE.location}</p>
          <p>Email : {SITE.email}</p>
          <p>Téléphone : {SITE.phone}</p>
        </section>
        <section>
          <h2 className="text-xl font-semibold text-navy">Hébergement</h2>
          <p>
            Ce site est hébergé par votre prestataire d&apos;hébergement web. Les informations
            d&apos;hébergement seront complétées lors du déploiement en production.
          </p>
        </section>
        <section>
          <h2 className="text-xl font-semibold text-navy">Propriété intellectuelle</h2>
          <p>
            L&apos;ensemble du contenu de ce site (textes, images, logo) est la propriété de
            NEXA Performance Consulting. Toute reproduction est interdite sans autorisation.
          </p>
        </section>
      </div>
    </div>
  );
}
