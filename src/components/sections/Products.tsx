import { useT } from "@/i18n";
import { motion } from "framer-motion";
import { useRef, useState } from "react";
import { products } from "@/data/products";
import { ProductCard } from "@/components/product/ProductCard";
import { reveal } from "@/lib/motion";

export function Products() {
  const { t } = useT();
  const carouselRef = useRef<HTMLDivElement>(null);
  const [activeProduct, setActiveProduct] = useState(0);

  const handleCarouselScroll = () => {
    const carousel = carouselRef.current;
    if (!carousel || carousel.children.length === 0) return;

    const firstCard = carousel.children[0] as HTMLElement;
    const cardStep = firstCard.offsetWidth + 16;
    // At the end of the rail the last card cannot reach the left edge.
    const atEnd = carousel.scrollLeft >= carousel.scrollWidth - carousel.clientWidth - 2;
    setActiveProduct(atEnd ? products.length - 1 : Math.round(carousel.scrollLeft / cardStep));
  };

  const scrollToProduct = (index: number) => {
    const carousel = carouselRef.current;
    const card = carousel?.children[index] as HTMLElement | undefined;
    if (!carousel || !card) return;

    carousel.scrollTo({ left: card.offsetLeft, behavior: "smooth" });
  };

  return (
    <section id="products" className="section-y relative bg-gradient-to-b from-transparent via-sky-50/40 to-transparent">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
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

        <div
          ref={carouselRef}
          onScroll={handleCarouselScroll}
          className="-mx-6 flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain px-6 pb-4 sm:hidden"
          aria-label={t("Product carousel")}
        >
          {products.map((product, i) => (
            <div key={product.slug} className="w-[84vw] max-w-[22rem] shrink-0 snap-start">
              <ProductCard product={product} index={i} />
            </div>
          ))}
        </div>

        <div className="mt-1 flex justify-center gap-1.5 sm:hidden" aria-label={t("Product carousel pagination")}>
          {products.map((product, index) => (
            <button
              key={product.slug}
              type="button"
              aria-label={t("Go to {x}").replace("{x}", product.name)}
              aria-current={activeProduct === index ? "true" : undefined}
              onClick={() => scrollToProduct(index)}
              className={`h-1.5 rounded-full transition-all ${
                activeProduct === index
                  ? "w-5 bg-ink-900"
                  : "w-1.5 bg-ink-900/20"
              }`}
            />
          ))}
        </div>

        {/* Six products: 3 rows of 2 on tablets, 2 rows of 3 on desktop. */}
        <div className="hidden auto-rows-fr gap-6 sm:grid sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {products.map((product, i) => (
            <div
              key={product.slug}
              className="flex"
            >
              <ProductCard product={product} index={i} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
