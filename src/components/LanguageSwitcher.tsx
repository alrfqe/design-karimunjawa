"use client";

import { Language, useLanguage } from "@/lib/i18n";

function IndonesiaFlag() {
  return (
    <svg viewBox="0 0 20 20" className="w-4 h-4" aria-hidden="true">
      <rect x="1" y="2.5" width="18" height="15" rx="7.5" fill="#FFFFFF" />
      <path
        d="M1 10C1 5.85786 4.35786 2.5 8.5 2.5H19V10H1Z"
        fill="#E53935"
      />
      <rect
        x="1"
        y="2.5"
        width="18"
        height="15"
        rx="7.5"
        stroke="rgba(255,255,255,0.18)"
        fill="none"
      />
    </svg>
  );
}

function EnglishFlag() {
  return (
    <svg viewBox="0 0 20 20" className="w-4 h-4" aria-hidden="true">
      <rect x="1" y="2.5" width="18" height="15" rx="7.5" fill="#1E3A8A" />
      <path
        d="M2.4 4L8 8.45V4H12V8.45L17.6 4H19V5.4L13.95 9.5H19V10.5H13.95L19 14.6V16H17.6L12 11.55V16H8V11.55L2.4 16H1V14.6L6.05 10.5H1V9.5H6.05L1 5.4V4H2.4Z"
        fill="#FFFFFF"
      />
      <path
        d="M8 4H12V9H17V11H12V16H8V11H3V9H8V4Z"
        fill="#DC2626"
      />
      <rect
        x="1"
        y="2.5"
        width="18"
        height="15"
        rx="7.5"
        stroke="rgba(255,255,255,0.18)"
        fill="none"
      />
    </svg>
  );
}

const languages: Array<{
  code: Language;
  label: string;
  name: string;
  icon: () => JSX.Element;
}> = [
  { code: "id", label: "ID", name: "Indonesia", icon: IndonesiaFlag },
  { code: "en", label: "EN", name: "English", icon: EnglishFlag },
];

export default function LanguageSwitcher({
  compact = false,
}: {
  compact?: boolean;
}) {
  const { lang, setLang } = useLanguage();

  return (
    <div
      className={`inline-flex items-center rounded-full border border-white/10 bg-white/8 p-1 backdrop-blur-md ${
        compact ? "gap-1" : "gap-1.5"
      }`}
      aria-label="Language switcher"
    >
      {languages.map((language) => {
        const Icon = language.icon;
        const active = lang === language.code;

        return (
          <button
            key={language.code}
            type="button"
            onClick={() => setLang(language.code)}
            className={`inline-flex items-center rounded-full transition-all duration-300 ${
              compact ? "gap-1.5 px-2.5 py-1.5" : "gap-2 px-3 py-2"
            } ${
              active
                ? "bg-white text-black shadow-[0_10px_25px_rgba(0,0,0,0.25)]"
                : "text-white/70 hover:bg-white/10 hover:text-white"
            }`}
            aria-pressed={active}
            aria-label={language.name}
          >
            <span className="flex items-center justify-center">
              <Icon />
            </span>
            <span
              className={`font-semibold tracking-[0.16em] ${
                compact ? "text-[10px]" : "text-xs"
              }`}
            >
              {language.label}
            </span>
          </button>
        );
      })}
    </div>
  );
}
