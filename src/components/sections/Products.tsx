import { useT } from "@/i18n";
import { motion } from "framer-motion";
import { products } from "@/data/products";
import { ProductCard } from "@/components/product/ProductCard";
import { reveal } from "@/lib/motion";

const categories = [
  { crop: "Paddy", title: "Paddy Seeds" },
  { crop: "Maize", title: "Maize Seeds" },
] as const;

export function Products() {
  const { t } = useT();
  return (
    <section id="products" className="section-y relative bg-gradient-to-b from-transparent via-sky-50/40 to-transparent">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          {...reveal()}
          className="mx-auto mb-10 max-w-2xl text-center sm:mb-14"
        >
          <span className="eyebrow bg-sky-100 text-sky-800">
            {t("Our Products")}
          </span>
          <h2 className="section-title mt-5 text-ink-900">
            {t("Seeds developed for the field, not the shelf.")}
          </h2>
          <p className="section-lead mt-4">
            {t("Every Manani Seeds product is presented here — explore each one for full details, farmer benefits and WhatsApp enquiry.")}
          </p>
        </motion.div>

        <div className="space-y-12 sm:space-y-16">
          {categories.map(({ crop, title }) => (
            <div key={crop} role="group" aria-labelledby={`products-${crop}`}>
              <div className="mb-5 flex items-center gap-4 sm:mb-8">
                <h3 id={`products-${crop}`} className="text-2xl font-semibold text-ink-900 sm:text-3xl">
                  {t(title)}
                </h3>
                <span aria-hidden="true" className="h-0.5 flex-1 rounded-full bg-gradient-to-r from-sky-500/60 via-lime-400/60 to-transparent" />
              </div>

              {/* Two per row on phones and tablets, three on desktop. */}
              <div className="grid auto-rows-fr grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-3 lg:gap-8">
                {products
                  .filter((product) => product.crop === crop)
                  .map((product, i) => (
                    <div key={product.slug} className="min-w-0">
                      <ProductCard product={product} index={i} />
                    </div>
                  ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
