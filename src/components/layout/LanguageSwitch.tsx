import type { Locale } from "@/content";

export function LanguageSwitch({ current, label }: { current: Locale; label: string }) {
  const target: Locale = current === "en" ? "pt" : "en";
  return (
    <a
      href={`/${target}`}
      hrefLang={target}
      lang={target}
      className="rounded-theme border-2 border-border px-3 py-1.5 font-pixel text-[10px] uppercase text-muted transition-colors hover:border-accent-2 hover:text-accent-2"
      aria-label={label}
    >
      {target.toUpperCase()}
    </a>
  );
}
