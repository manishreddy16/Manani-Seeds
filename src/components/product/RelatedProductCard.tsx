import { useT } from "@/i18n";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { productCropLabel, type Product } from "@/data/products";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { ProductTiltSurface } from "@/components/product/ProductTiltSurface";

/**
 * Compact product tile for the "other products" row. The pack is shown whole
 * (object-contain) in a fixed stage, so nothing is cropped or stretched.
 */
export function RelatedProductCard({ product }: { product: Product }) {
  const { t } = useT();
  return (
    <ProductTiltSurface className="h-full">
      <Link
        to={`/products/${product.slug}`}
        className="group flex h-full flex-col rounded-2xl border border-ink-900/10 bg-white/75 p-3 shadow-soft transition-transform duration-300 hover:-translate-y-1 sm:p-4"
      >
        <div className="relative">
          <MediaFrame
            asset={product.images.pack}
            tone={product.accent}
            rounded="rounded-xl"
            fit="contain"
            label={t("Pack photo to be confirmed")}
            className="h-44 w-full sm:h-56 lg:h-64"
          />
        </div>

        <div className="mt-3 flex flex-1 flex-col sm:mt-4">
          <h3 className="font-display text-base font-semibold text-ink-900 sm:text-lg">
            {product.name}
          </h3>
          <p className="mt-0.5 text-xs uppercase tracking-wide text-ink-500">
            {t(productCropLabel(product))}
          </p>
          <p className="mt-2 hidden text-sm leading-relaxed text-ink-600 sm:line-clamp-3">
            {t(product.shortDescription)}
          </p>
          <span className="mt-3 inline-flex items-center gap-1.5 pt-1 text-sm font-semibold text-sky-700 sm:mt-auto sm:pt-4">
            {t("View details")}
            <ArrowRight
              size={15}
              aria-hidden="true"
              className="transition-transform group-hover:translate-x-1"
            />
          </span>
        </div>
      </Link>
    </ProductTiltSurface>
  );
}
