import { Logo } from "@/components/ui/Logo";
import { navLinks, SITE } from "@/lib/site";
import { Facebook, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";

const LINKEDIN_URL =
  "https://www.linkedin.com/company/nexa-performance-consulting";
const FACEBOOK_URL =
  "https://www.facebook.com/profile.php?id=61590243485330";

export function Footer() {
  return (
    <footer className="bg-navy-dark text-white">
      <div className="container mx-auto px-4 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div>
            <Logo className="mb-4 rounded-lg bg-white px-3 py-2" />
            <p className="text-white/70 text-sm leading-relaxed">
              {SITE.subtitle}
            </p>
            <p className="mt-4 text-gold text-xs tracking-[0.3em] uppercase">
              {SITE.pillars}
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-gold mb-4">Liens rapides</h3>
            <ul className="space-y-2">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-white/70 hover:text-gold text-sm transition-colors"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/mentions-legales"
                  className="text-white/70 hover:text-gold text-sm transition-colors"
                >
                  Mentions légales
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-gold mb-4">Contact</h3>
            <ul className="space-y-3 text-sm text-white/70">
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-gold flex-shrink-0" />
                <a href={`tel:${SITE.phoneIntl.replace(/\s/g, "")}`} className="hover:text-gold">
                  {SITE.phone}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-gold flex-shrink-0" />
                <a href={`mailto:${SITE.email}`} className="hover:text-gold">
                  {SITE.email}
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-gold flex-shrink-0 mt-0.5" />
                {SITE.location}
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-gold mb-4">Réseaux</h3>
            <ul className="space-y-4">
              <li>
                <a
                  href={LINKEDIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 text-white/90 hover:text-gold transition-colors font-medium group"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/20 group-hover:border-gold">
                    <Linkedin className="h-5 w-5" aria-hidden />
                  </span>
                  <span>
                    LinkedIn
                    <span className="mt-0.5 block text-xs font-normal text-white/50 group-hover:text-gold/80">
                      linkedin.com/company/nexa-performance-consulting
                    </span>
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={FACEBOOK_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 text-white/90 hover:text-gold transition-colors font-medium group"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/20 group-hover:border-gold">
                    <Facebook className="h-5 w-5" aria-hidden />
                  </span>
                  <span>
                    Facebook
                    <span className="mt-0.5 block text-xs font-normal text-white/50 group-hover:text-gold/80">
                      facebook.com/profile.php?id=61590243485330
                    </span>
                  </span>
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 py-6 text-center text-sm text-white/50">
        © {new Date().getFullYear()} NEXA Performance Consulting. Tous droits réservés.
      </div>
    </footer>
  );
}
