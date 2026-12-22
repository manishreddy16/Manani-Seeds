import { useT } from "@/i18n";
import { useEffect } from "react";
import { usePageMeta } from "@/lib/seo";
import { siteConfig } from "@/data/site";
import { Link, useParams, Navigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, ChevronRight, LayoutGrid, Sprout } from "lucide-react";
import { getProductBySlug, legacySlugs, productCropLabel, productFullName, products } from "@/data/products";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { ProductSpecs } from "@/components/product/ProductSpecs";
import { ProductSwitcher } from "@/components/product/ProductSwitcher";
import { RelatedProductCard } from "@/components/product/RelatedProductCard";
import { whatsappLink } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

export function ProductDetailPage() {
  const { t } = useT();
  const { slug: rawSlug } = useParams<{ slug: string }>();
  // Addresses are case-insensitive for visitors: /products/ZOOMBA works too.
  const slug = rawSlug?.toLowerCase();
  const product = slug ? getProductBySlug(slug) : undefined;

  const displayName = product ? productFullName(product).replace("Maize Seeds", t("Maize Seeds")) : "";
  usePageMeta({
    title: product ? `${displayName} — Manani Seeds` : "Manani Seeds",
    description: product
      ? product.shortDescription.includes(product.name)
        ? t(product.shortDescription)
        : `${displayName}: ${t(product.shortDescription)}`
      : t(siteConfig.description),
    path: product ? `/products/${product.slug}` : "/",
  });

  // Scroll to the top when a different product is opened.
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [product]);

  if (slug && legacySlugs[slug]) return <Navigate to={`/products/${legacySlugs[slug]}`} replace />;

  // Unknown product address: send people to the catalogue, not a blank page.
  if (!product) return <Navigate to="/#products" replace />;

  const others = products.filter((p) => p.slug !== product.slug);
  // Grain is shown only when a genuine asset is mapped (Milestone 03 rule).
  const showGrain = product.images.grain.real;

  return (
    <main id="main-content" tabIndex={-1} className="pt-28 pb-20 outline-none">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <nav aria-label={t("Breadcrumb")}>
          <ol className="flex flex-wrap items-center gap-1.5 text-sm text-ink-600">
            <li className="flex items-center gap-1.5">
              <Link to="/" className="transition-colors hover:text-sky-700">
                {t("Home")}
              </Link>
              <ChevronRight size={14} aria-hidden="true" className="text-ink-500/70" />
            </li>
            <li className="flex items-center gap-1.5">
              <Link to="/#products" className="transition-colors hover:text-sky-700">
                {t("Products")}
              </Link>
              <ChevronRight size={14} aria-hidden="true" className="text-ink-500/70" />
            </li>
            <li aria-current="page" className="font-semibold text-ink-900">
              {product.name}
            </li>
          </ol>
        </nav>

        <ProductSwitcher current={product.slug} />

        {/* key: remount on product change so the entrance replays and no
            state from the previous product lingers. */}
        <div
          key={product.slug}
          className="mt-8 grid items-start gap-y-12 lg:mt-10 lg:grid-cols-2 lg:gap-x-12 xl:gap-x-16"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            // Sticky only when the column is short (no grain panel); a taller
            // sticky column would hide its own bottom until the grid ended.
            className={`mx-auto w-full max-w-xl lg:max-w-none ${showGrain ? "" : "lg:sticky lg:top-28"}`}
          >
            <div className="relative pb-20 sm:pb-24">
              <MediaFrame
                asset={product.images.field}
                tone={product.accent}
                className="aspect-[4/3] h-auto w-full shadow-soft"
                showIcon={false}
              />
              {/* The pack overhangs the field photo by the wrapper's bottom
                  padding (pb-20 / sm:pb-24), so nothing below it is overlapped.
                  object-contain: packaging is never cropped. */}
              <div className="absolute bottom-0 left-1/2 z-10 h-60 w-40 -translate-x-1/2 sm:h-80 sm:w-52 lg:h-[22rem] lg:w-56">
                <MediaFrame
                  asset={product.images.pack}
                  tone={product.accent}
                  rounded="rounded-2xl"
                  fit="contain"
                  label={t("Pack photo to be confirmed")}
                  className="h-full w-full drop-shadow-[0_18px_24px_rgb(22_36_31/0.22)]"
                />
              </div>
            </div>

            {/* Grain close-up: only rendered when a genuine asset is mapped
                (asset.real). Products without one show nothing, not a placeholder. */}
            {showGrain && (
              <div className="relative mt-6">
                <MediaFrame
                  asset={product.images.grain}
                  tone={product.accent}
                  className="aspect-[2/1] h-auto w-full shadow-soft"
                />
                <span className="absolute left-4 top-4 inline-flex items-center rounded-full bg-white/90 px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-ink-700">
                  {t("Grain")}
                </span>
              </div>
            )}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="min-w-0"
          >
            <div className="flex flex-wrap items-center gap-2">
              <span className="eyebrow bg-sky-100 text-sky-800">{t(productCropLabel(product))}</span>
            </div>

            <h1 className="mt-5 break-words font-display text-4xl font-semibold leading-[1.05] tracking-tight text-ink-900 sm:text-5xl xl:text-6xl">
              {product.name}
            </h1>
            <p className="mt-4 font-display text-xl leading-snug text-ink-700 sm:text-2xl">
              {t(product.tagline)}
            </p>
            <span className="brand-rule mt-6" aria-hidden="true" />
            <p className="mt-6 max-w-prose text-base leading-[1.8] text-ink-700 sm:text-lg">
              {t(product.description)}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a
                href={whatsappLink(
                  t("Hello Manani Seeds, I'd like to know more about {x}.").replace("{x}", product.name),
                )}
                target="_blank"
                rel="noreferrer"
                className="btn btn-whatsapp w-full sm:w-auto"
              >
                <WhatsAppIcon size={18} />
                {t("Enquire on WhatsApp")}
              </a>
              <Link to="/#products" className="btn btn-outline w-full sm:w-auto">
                <LayoutGrid size={18} aria-hidden="true" />
                {t("View all products")}
              </Link>
            </div>

            <ProductSpecs product={product} />

            <section aria-labelledby="features-heading" className="mt-10">
              <h2 id="features-heading" className="font-display text-xl font-semibold text-ink-900">
                {t("Key features")}
              </h2>
              {product.features.length > 0 ? (
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {product.features.map((f) => (
                  <li
                    key={f}
                    className="flex items-start gap-3 rounded-2xl border border-ink-900/10 bg-white/70 p-4 text-[0.9375rem] leading-snug text-ink-700"
                  >
                    <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-leaf-600" aria-hidden="true" />
                    <span>{t(f)}</span>
                  </li>
                ))}
              </ul>
              ) : (
                <p className="mt-4 rounded-2xl border border-dashed border-earth-400 bg-earth-50 p-4 text-sm text-ink-700">
                  {t("To be confirmed")}
                </p>
              )}
            </section>

            {product.teluguContent && (
            <section
              aria-labelledby="telugu-heading"
              className="mt-10 rounded-3xl border border-ink-900/10 bg-gradient-to-br from-lime-50 to-sky-50 p-6"
            >
              <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-leaf-700">
                <Sprout size={16} aria-hidden="true" />
                {t("In Telugu")}
              </p>
              <h2
                id="telugu-heading"
                lang="te"
                className="lang-te mt-3 text-lg font-semibold leading-snug text-ink-900"
              >
                {product.teluguContent.heading}
              </h2>
              <p lang="te" className="lang-te mt-2 leading-relaxed text-ink-700">
                {product.teluguContent.body}
              </p>
            </section>
            )}
          </motion.div>
        </div>

        <section aria-labelledby="related-heading" className="mt-20 border-t border-ink-900/10 pt-14 sm:mt-24">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
            <h2 id="related-heading" className="font-display text-2xl font-semibold text-ink-900 sm:text-3xl">
              {t("Explore other products")}
            </h2>
            <Link
              to="/#products"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-700 transition-colors hover:text-sky-800"
            >
              {t("View all products")}
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
          {/* Wrapping flex keeps a short last row centred: 2, 3 or 5 per row. */}
          <div className="flex flex-wrap justify-center gap-3 sm:gap-6">
            {others.map((p) => (
              <div key={p.slug} className="w-[calc((100%-0.75rem)/2)] md:w-[calc((100%-3rem)/3)] xl:w-[calc((100%-6rem)/5)]">
                <RelatedProductCard product={p} />
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
