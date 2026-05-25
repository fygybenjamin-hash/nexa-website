"use client";

import { SITE } from "@/lib/site";
import { Download } from "lucide-react";

export function FormationsBrochureActions() {
  const handleBrochure = () => {
    alert(
      "Brochure PDF — Placez votre fichier brochure-nexa.pdf dans le dossier public/ pour activer le téléchargement."
    );
  };

  return (
    <div className="mt-12 flex flex-wrap justify-center gap-4">
      <button
        type="button"
        onClick={handleBrochure}
        className="inline-flex items-center gap-2 px-6 py-3 rounded-full border-2 border-navy text-navy font-semibold hover:bg-navy hover:text-white transition-colors"
      >
        <Download className="w-5 h-5" />
        Télécharger la brochure PDF
      </button>
      <a
        href={SITE.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gold text-navy font-semibold hover:bg-gold-light transition-colors"
      >
        WhatsApp — {SITE.phone}
      </a>
    </div>
  );
}
