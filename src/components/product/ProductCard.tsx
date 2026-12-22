import { useT } from "@/i18n";
import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { productCropLabel, type Product } from "@/data/products";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { cn } from "@/lib/cn";

const accentMap = {
  sky: "from-sky-400 to-sky-600",
  lime: "from-lime-400 to-lime-600",
  leaf: "from-leaf-500 to-leaf-700",
  earth: "from-earth-300 to-earth-400",
} as const;

export function ProductCard({
  product,
  index,
}: {
  product: Product;
  index: number;
}) {
  const { t } = useT();
  const ref = useRef<HTMLDivElement>(null);
  const [glow, setGlow] = useState({ x: 50, y: 50 });

  const handleMouseMove: React.MouseEventHandler<HTMLDivElement> = (e) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;

    setGlow({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    });
  };

  return (
    <motion.div
      className="h-full"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{
        duration: 0.6,
        delay: index * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <Link to={`/products/${product.slug}`} className="group block h-full">
        <motion.div
          ref={ref}
          onMouseMove={handleMouseMove}
          whileHover={{ y: -8 }}
          transition={{
            type: "spring",
            stiffness: 300,
            damping: 22,
          }}
          className="relative rounded-3xl border border-ink-900/5 bg-white/70 backdrop-blur-sm shadow-soft overflow-visible h-full"
        >
          <div
            className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
            style={{
              background: `radial-gradient(320px circle at ${glow.x}% ${glow.y}%, rgb(0 176 244 / 0.12), transparent 60%)`,
            }}
          />

          {/* Media stage: the pack is the focus, standing in front of a softened
              field photo. The stage is 4:5 and the pack box a fixed share of it,
              so all cards match at every width; object-contain means the bag is
              never cropped or stretched. */}
          <div className="relative p-3">
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl">
              <MediaFrame
                asset={product.images.field}
                tone={product.accent === "earth" ? "earth" : product.accent}
                rounded="rounded-2xl"
                className="h-full w-full transition-all duration-500 group-hover:scale-[1.03]"
                showIcon={false}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/55 via-white/35 to-white/10"
              />

              <div className="absolute inset-x-[6%] bottom-[3%] top-[4%] z-10 transition-transform duration-500 group-hover:-translate-y-1">
                <MediaFrame
                  asset={product.images.pack}
                  tone={product.accent === "earth" ? "earth" : product.accent}
                  rounded="rounded-xl"
                  fit="contain"
                  label={t("Pack photo to be confirmed")}
                  className="h-full w-full drop-shadow-[0_18px_22px_rgb(22_36_31/0.28)]"
                />
              </div>
            </div>
          </div>

          <div className="relative px-5 pb-5 pt-2">
            <div
              className={cn(
                "h-1 w-10 rounded-full bg-gradient-to-r mb-3",
                accentMap[product.accent],
              )}
            />

            <div className="flex items-start justify-between gap-2">
              <div>
                <h3 className="font-display text-2xl font-semibold text-ink-900">
                  {product.name}
                </h3>

                <p className="text-xs uppercase tracking-wide text-ink-500 mt-0.5">
                  {t(productCropLabel(product))}
                </p>
              </div>

              <span className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-ink-900/10 text-ink-600 group-hover:bg-ink-900 group-hover:text-white transition-colors">
                <ArrowUpRight size={16} />
              </span>
            </div>

            <p className="mt-2 text-sm text-ink-600 leading-relaxed">
              {t(product.shortDescription)}
            </p>
          </div>
        </motion.div>
      </Link>
    </motion.div>
  );
}
