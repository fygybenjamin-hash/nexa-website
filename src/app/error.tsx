"use client";

import Link from "next/link";
import { useEffect } from "react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center px-4 text-center">
      <h1 className="font-display text-3xl font-bold text-navy mb-4">
        Une erreur est survenue
      </h1>
      <p className="text-navy/70 max-w-md mb-8">
        Rechargez la page ou relancez le serveur de développement avec{" "}
        <code className="text-sm bg-slate-100 px-2 py-1 rounded">npm run dev:reset</code>.
      </p>
      <div className="flex flex-wrap gap-4 justify-center">
        <button
          type="button"
          onClick={() => reset()}
          className="px-6 py-3 rounded-full bg-gold text-navy font-semibold hover:bg-gold-light transition-colors"
        >
          Réessayer
        </button>
        <Link
          href="/"
          className="px-6 py-3 rounded-full border-2 border-navy text-navy font-semibold hover:bg-navy hover:text-white transition-colors"
        >
          Retour à l&apos;accueil
        </Link>
      </div>
    </div>
  );
}
