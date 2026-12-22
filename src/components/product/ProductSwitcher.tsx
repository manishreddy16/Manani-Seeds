import { useT } from "@/i18n";
import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { products } from "@/data/products";
import { cn } from "@/lib/cn";

/**
 * One-tap switcher between every product, shown at the top of each detail page
 * so people never have to scroll to the bottom to move on. Horizontally
 * scrollable on phones; the current product is centred when the page changes.
 */
export function ProductSwitcher({ current }: { current: string }) {
  const { t } = useT();
  const rail = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = rail.current;
    const active = el?.querySelector<HTMLElement>('[aria-current="page"]');
    if (!el || !active) return;
    // Scroll the rail only (never the page).
    el.scrollLeft = active.offsetLeft - (el.clientWidth - active.offsetWidth) / 2;
  }, [current]);

  return (
    <nav aria-label={t("Browse products")} className="mt-5">
      <div
        ref={rail}
        className="relative -mx-6 flex gap-2 overflow-x-auto px-6 pb-1 [scrollbar-width:none] lg:mx-0 lg:px-0 [&::-webkit-scrollbar]:hidden"
      >
        {products.map((p) => {
          const active = p.slug === current;
          return (
            <Link
              key={p.slug}
              to={`/products/${p.slug}`}
              aria-current={active ? "page" : undefined}
              className={cn(
                "inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full border px-4 py-2.5 text-sm font-semibold transition-colors",
                active
                  ? "border-ink-900 bg-ink-900 text-white"
                  : "border-ink-900/10 bg-white/75 text-ink-700 hover:border-sky-500 hover:text-sky-700",
              )}
            >
              {p.name}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
