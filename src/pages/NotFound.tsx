import { usePageMeta } from "@/lib/seo";
import { useT } from "@/i18n";
import { Link } from "react-router-dom";

export function NotFound() {
  const { t } = useT();
  usePageMeta({
    title: `${t("Page not found")} — Manani Seeds`,
    description: t("This page doesn't exist — but plenty of good seeds do."),
    path: "/404",
    noindex: true,
  });
  return (
    <main id="main-content" tabIndex={-1} className="min-h-[70vh] outline-none flex flex-col items-center justify-center px-6 text-center pt-24">
      <h1 className="font-display text-6xl font-semibold text-ink-900">404</h1>
      <p className="mt-4 text-ink-600">
        {t("This page doesn't exist — but plenty of good seeds do.")}
      </p>
      <Link
        to="/"
        className="mt-8 inline-flex items-center rounded-full bg-gradient-to-r from-sky-500 to-leaf-500 text-white px-6 py-3 font-semibold shadow-soft hover:scale-[1.03] transition-transform"
      >
        {t("Back to Home")}
      </Link>
    </main>
  );
}
