import { IMAGES } from "@/lib/images";
import { cn } from "@/lib/utils";
import Image from "next/image";
import Link from "next/link";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link
      href="/#accueil"
      className={cn("inline-flex items-center group", className)}
      aria-label="NEXA Performance Consulting — Accueil"
    >
      <Image
        src={IMAGES.logo}
        alt="NEXA Performance Consulting"
        width={200}
        height={90}
        className="h-14 sm:h-16 w-auto object-contain object-left"
        priority
        unoptimized
      />
    </Link>
  );
}
