import { useT } from "@/i18n";
import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { productCropLabel, type Product } from "@/data/products";
import { media } from "@/data/media";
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
  const background = product.crop === "Maize" ? product.images.field : media.products.zoomba.field;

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
          className="relative rounded-2xl sm:rounded-3xl border border-ink-900/5 bg-white/70 backdrop-blur-sm shadow-soft overflow-visible h-full"
        >
          <div
            className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
            style={{
              background: `radial-gradient(320px circle at ${glow.x}% ${glow.y}%, rgb(0 176 244 / 0.12), transparent 60%)`,
            }}
          />

          {/* Media stage: a plain tinted backdrop, so the pack is the only
              picture. 4:5 keeps all cards matched; object-contain never crops. */}
          <div className="relative p-1 sm:p-3">
            <div
              className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-cover bg-center"
              style={{ backgroundImage: `url("${background.src}")` }}
            >
              <div className="absolute inset-x-0 bottom-[1%] top-[1%] sm:inset-x-[6%] sm:bottom-[3%] sm:top-[4%] z-10 transition-transform duration-500 group-hover:-translate-y-1">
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

          <div className="relative px-2.5 pb-3 pt-1 sm:px-5 sm:pb-5 sm:pt-2">
            <div
              className={cn(
                "h-1 w-10 rounded-full bg-gradient-to-r mb-3",
                accentMap[product.accent],
              )}
            />

            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <h4 className="break-words font-display text-[0.95rem] leading-tight min-[360px]:text-lg sm:text-2xl font-semibold text-ink-900">
                  {product.name}
                </h4>

                <p className="text-[0.65rem] sm:text-xs uppercase tracking-wide text-ink-500 mt-0.5">
                  {t(productCropLabel(product))}
                </p>
              </div>

              <span className="mt-1 hidden sm:flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-ink-900/10 text-ink-600 group-hover:bg-ink-900 group-hover:text-white transition-colors">
                <ArrowUpRight size={16} />
              </span>
            </div>

            {product.shortDescription && (
              <p className="mt-2 text-xs sm:text-sm text-ink-600 leading-relaxed">
                {t(product.shortDescription)}
              </p>
            )}
          </div>
        </motion.div>
      </Link>
    </motion.div>
  );
}
