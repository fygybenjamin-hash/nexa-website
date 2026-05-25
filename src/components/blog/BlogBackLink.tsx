"use client";

import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export function BlogBackLink() {
  return (
    <Link
      href="/#blog"
      className="inline-flex items-center gap-2 text-white/80 hover:text-gold text-sm mb-8 transition-colors"
    >
      <ArrowLeft className="w-4 h-4" />
      Retour aux actualités
    </Link>
  );
}
