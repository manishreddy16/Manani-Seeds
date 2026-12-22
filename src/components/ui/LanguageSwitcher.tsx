import { setLang, useT } from "@/i18n";
import { cn } from "@/lib/cn";

const options = [
  { value: "en", label: "EN", name: "English" },
  { value: "te", label: "తెలుగు", name: "తెలుగు" },
] as const;

export function LanguageSwitcher({ className }: { className?: string }) {
  const { lang } = useT();
  return (
    <div role="group" aria-label="Language / భాష" className={cn("shrink-0 items-center rounded-full border border-ink-900/10 bg-white/80 p-0.5", className)}>
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          lang={o.value}
          aria-label={o.label === o.name ? o.name : `${o.label} – ${o.name}`}
          aria-pressed={lang === o.value}
          onClick={() => setLang(o.value)}
          className={cn("min-h-9 rounded-full px-2.5 text-xs font-semibold", lang === o.value ? "bg-ink-900 text-white" : "text-ink-700")}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}
