import { useCallback, useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { useT } from "@/i18n";
import { Lightbox } from "@/components/gallery/Lightbox";
import { PlateFigure } from "@/components/gallery/PlateFigure";
import { galleryPlates, type PlateId } from "@/data/gallery";
import { siteConfig } from "@/data/site";
import { reveal } from "@/lib/motion";

export function Gallery() {
  const { t } = useT();
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);

  const openPlate = useCallback((id: PlateId) => {
    const i = galleryPlates.findIndex((p) => p.id === id);
    if (i < 0) return;
    setIndex(i);
    setOpen(true);
  }, []);
  const close = useCallback(() => setOpen(false), []);

  const plate = (id: PlateId, frame: string, className?: string) => {
    const p = galleryPlates.find((x) => x.id === id);
    return p ? <PlateFigure plate={p} onOpen={openPlate} frame={frame} className={className} /> : null;
  };
  const productPlates = galleryPlates.filter((p) => p.chapter === 3);

  if (galleryPlates.length === 0) return null;

  return (
    <section id="gallery" aria-labelledby="gallery-title" className="section-y relative px-2 sm:px-4">
      {/* A rounded deep-green panel with two soft light pools. */}
      <div className="relative mx-auto max-w-[90rem] overflow-hidden rounded-[2rem] bg-ink-950 px-4 py-14 sm:rounded-[3rem] sm:px-10 sm:py-20 lg:px-16">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_90%_0%,rgb(169_213_52/0.16),transparent_55%),radial-gradient(ellipse_at_0%_75%,rgb(116_170_90/0.18),transparent_50%)]" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-2 rounded-[1.6rem] border border-cream-50/10 sm:inset-4 sm:rounded-[2.25rem]" />

        <div className="relative mx-auto max-w-6xl">
          <motion.div {...reveal()} className="mx-auto max-w-3xl text-center">
            <span className="eyebrow bg-white/10 text-lime-200">{t("Gallery")}</span>
            <h2 id="gallery-title" className="mt-6 text-4xl font-medium leading-[1.1] tracking-tight text-cream-50 sm:text-6xl lg:text-7xl">
              {t("Life in the field,")}
              <em className="block italic text-lime-300">{t("in every frame.")}</em>
            </h2>
            <span aria-hidden="true" className="mx-auto mt-7 flex w-40 items-center gap-3">
              <span className="h-px flex-1 bg-gradient-to-r from-transparent to-lime-300/70" />
              <span className="h-2 w-2 rotate-45 border border-lime-300" />
              <span className="h-px flex-1 bg-gradient-to-l from-transparent to-lime-300/70" />
            </span>
            <p className="mx-auto mt-6 max-w-md text-base leading-relaxed text-cream-200/85 sm:text-lg">
              {t("Farmers, their paddy and the pack they carry: a short walk through the world of")} MANANI SEEDS.
            </p>
          </motion.div>

          <div className="mt-12 grid items-start gap-10 md:grid-cols-12 md:gap-8 lg:mt-20 lg:gap-12">
            {plate("farmer-field", "aspect-[4/3]", "md:col-span-7")}
            {plate("farmer-portrait", "aspect-[27/34]", "mx-3 sm:mx-12 md:col-span-5 md:row-span-2 md:mx-0 md:mt-20")}
            <div className="md:col-span-12">
              <div className="grid grid-cols-2 items-start gap-x-4 gap-y-8 sm:grid-cols-3 sm:gap-6 lg:grid-cols-5 lg:gap-7">
                {productPlates.map((productPlate) => (
                  <PlateFigure
                    key={productPlate.id}
                    plate={productPlate}
                    onOpen={openPlate}
                    frame="aspect-[4/5]"
                    className="min-w-0"
                  />
                ))}
              </div>
              <motion.div {...reveal()} className="mt-12 text-center">
                <p className="font-display text-3xl italic leading-snug text-cream-50 lg:text-4xl">{t(siteConfig.tagline)}</p>
                <Link to="/#products" className="btn btn-light mt-6">
                  {t("Explore our seeds")}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      <Lightbox
        items={galleryPlates}
        open={open}
        index={index}
        onIndexChange={setIndex}
        onClose={close}
      />
    </section>
  );
}
