"use client";

import Ticker from "@/components/ui/Ticker";
import { useLanguage } from "@/lib/i18n";

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} width="18" height="18">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" stroke="none" />
    </svg>
  );
}
function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} width="18" height="18">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}
function LinkedinIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} width="18" height="18">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" /><rect x="2" y="9" width="4" height="12" /><circle cx="4" cy="4" r="2" />
    </svg>
  );
}
function XIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} width="18" height="18">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

export default function Footer() {
  const { lang } = useLanguage();

  const footerLinks = {
    id: {
      pages: [
        { label: "Beranda", href: "#home" },
        { label: "Tentang", href: "#about" },
        { label: "Paket", href: "#tours" },
        { label: "Destinasi", href: "#destinations" },
        { label: "Blog", href: "#blogs" },
      ],
      other: [
        { label: "Kebijakan Privasi", href: "#" },
        { label: "Syarat & Ketentuan", href: "#" },
        { label: "Dokumentasi", href: "#" },
      ],
      pagesTitle: "Halaman",
      otherTitle: "Lainnya",
      socialTitle: "Sosial",
      description:
        "Liburan pulau yang ringan dengan air jernih, pantai putih, dan pengalaman yang dikurasi rapi di kepulauan Karimun Jawa.",
      rights: "Seluruh hak cipta untuk @KarimunJawa",
      madeFor: "Dirancang dengan hati untuk Karimun Jawa",
    },
    en: {
      pages: [
        { label: "Home", href: "#home" },
        { label: "About", href: "#about" },
        { label: "Tours", href: "#tours" },
        { label: "Destinations", href: "#destinations" },
        { label: "Blog", href: "#blogs" },
      ],
      other: [
        { label: "Privacy Policy", href: "#" },
        { label: "Terms & Conditions", href: "#" },
        { label: "Documentation", href: "#" },
      ],
      pagesTitle: "Pages",
      otherTitle: "Other Pages",
      socialTitle: "Social",
      description:
        "Easy island escapes with clear water, white beaches, and curated experiences across the Karimun Jawa archipelago.",
      rights: "All rights reserved for @KarimunJawa",
      madeFor: "Designed with love for Karimun Jawa",
    },
    social: [
      { icon: InstagramIcon, href: "#", label: "Instagram" },
      { icon: FacebookIcon, href: "#", label: "Facebook" },
      { icon: LinkedinIcon, href: "#", label: "Linkedin" },
      { icon: XIcon, href: "#", label: "X" },
    ],
  };

  return (
    <footer className="bg-dark text-white pt-12 sm:pt-16">
      {/* Running Text */}
      <Ticker speed="normal" pauseOnHover={false} className="mb-12 sm:mb-16 border-b border-white/5 pb-10 sm:pb-14">
        <div className="flex items-center gap-6 sm:gap-10 px-3 sm:px-5">
          {Array.from({ length: 6 }).map((_, i) => (
            <span
              key={i}
              className="font-cal text-[56px] sm:text-[80px] lg:text-[110px] text-white/[0.06] whitespace-nowrap select-none leading-none"
            >
              KARIMUN JAWA
            </span>
          ))}
        </div>
      </Ticker>

      {/* Footer Content */}
      <div className="section-container pb-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 pb-10 border-b border-white/10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <a href="#home" className="font-cal text-2xl tracking-tight">
              Karimun Jawa
            </a>
            <p className="text-white/50 text-sm mt-3 leading-relaxed max-w-[260px]">
              {footerLinks[lang].description}
            </p>
          </div>

          {/* Pages */}
          <div>
            <h4 className="font-semibold text-sm mb-4 text-white/80">
              {footerLinks[lang].pagesTitle}
            </h4>
            <ul className="space-y-2.5">
              {footerLinks[lang].pages.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-white/50 text-sm hover:text-white transition-colors duration-200"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Other */}
          <div>
            <h4 className="font-semibold text-sm mb-4 text-white/80">
              {footerLinks[lang].otherTitle}
            </h4>
            <ul className="space-y-2.5">
              {footerLinks[lang].other.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-white/50 text-sm hover:text-white transition-colors duration-200"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-semibold text-sm mb-4 text-white/80">
              {footerLinks[lang].socialTitle}
            </h4>
            <div className="flex gap-3">
              {footerLinks.social.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors duration-200"
                >
                  <s.icon className="text-white/70" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-6 text-white/40 text-xs sm:text-sm">
          <span>{footerLinks[lang].rights}</span>
          <span>
            {footerLinks[lang].madeFor}
          </span>
        </div>
      </div>
    </footer>
  );
}
