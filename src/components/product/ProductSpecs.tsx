import { useT } from "@/i18n";
import { BarChart3, CloudSun, Clock, Scale, Wheat, type LucideIcon } from "lucide-react";
import type { Product } from "@/data/products";
import { getProductSpecRows } from "@/lib/productSpecs";
import { whatsappLink } from "@/lib/whatsapp";

const icons: Record<string, LucideIcon> = {
  duration: Clock,
  yield: BarChart3,
  conditions: CloudSun,
};

/**
 * Specification panel. Only the crop comes from confirmed product data; every
 * other row is read from the product record and shown as written when it is a
 * real value, or clearly marked as not yet confirmed when it is a placeholder.
 */
export function ProductSpecs({ product }: { product: Product }) {
  const { t } = useT();
  const rows = getProductSpecRows(product);
  const pending = rows.some((r) => r.state === "pending");

  return (
    <section
      aria-labelledby="specs-heading"
      className="mt-10 overflow-hidden rounded-3xl border border-ink-900/10 bg-white/75 shadow-soft"
    >
      <header className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-b border-ink-900/10 px-5 py-4 sm:px-6">
        <h2 id="specs-heading" className="font-display text-xl font-semibold text-ink-900">
          {t("Product specifications")}
        </h2>
        {pending && (
          <span className="inline-flex items-center gap-1.5 rounded-full border border-dashed border-earth-400 bg-earth-50 px-3 py-1 text-xs font-semibold text-ink-700">
            {t("Awaiting confirmation")}
          </span>
        )}
      </header>

      <dl className="divide-y divide-ink-900/10">
        <SpecRow icon={Wheat} label={t("Crop")}>
          {product.crop ? (
            <span className="font-medium text-ink-900">{t(product.crop)}</span>
          ) : (
            <span className="inline-flex rounded-lg border border-dashed border-earth-400 bg-earth-50 px-3 py-1.5 text-sm text-ink-700">{t("To be confirmed")}</span>
          )}
        </SpecRow>

        {product.netWeight && (
          <SpecRow icon={Scale} label={t("Net weight")}>
            <span className="font-medium text-ink-900">{product.netWeight}</span>
          </SpecRow>
        )}

        {rows.map((row) => {
          const Icon = icons[row.key];
          return (
            <SpecRow key={row.key} icon={Icon} label={t(row.label)}>
              {row.state === "provided" ? (
                <span className="font-medium text-ink-900">{t(row.value)}</span>
              ) : (
                <span className="inline-flex items-center gap-2 rounded-lg border border-dashed border-earth-400 bg-earth-50 px-3 py-1.5 text-sm text-ink-700">
                  <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-earth-400" />
                  {t("To be confirmed")}
                </span>
              )}
            </SpecRow>
          );
        })}
      </dl>

      {pending && (
        <p className="border-t border-ink-900/10 bg-cream-100 px-5 py-4 text-sm leading-relaxed text-ink-600 sm:px-6">
          {t("These details have not been confirmed yet, so no figures are shown.")}{" "}
          <a
            href={whatsappLink(
              t("Hello Manani Seeds, I'd like to know more about {x}.").replace("{x}", product.name),
            )}
            target="_blank"
            rel="noreferrer"
            className="font-semibold text-sky-700 underline decoration-sky-700/30 underline-offset-4 hover:decoration-sky-700"
          >
            {t("Ask on WhatsApp for current details")}
          </a>
          .
        </p>
      )}
    </section>
  );
}

function SpecRow({
  icon: Icon,
  label,
  children,
}: {
  icon: LucideIcon;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="grid gap-2 px-5 py-4 sm:grid-cols-[11.5rem_1fr] sm:items-center sm:gap-4 sm:px-6">
      <dt className="flex items-center gap-2.5 text-sm font-medium text-ink-600">
        <Icon size={18} className="shrink-0 text-sky-600" aria-hidden="true" />
        {label}
      </dt>
      <dd className="min-w-0 text-[0.9375rem] leading-snug">{children}</dd>
    </div>
  );
}
