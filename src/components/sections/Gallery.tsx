import { useCallback, useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { useT } from "@/i18n";
import { Lightbox } from "@/components/gallery/Lightbox";
import { PlateFigure } from "@/components/gallery/PlateFigure";
import { galleryChapters, galleryPlates, type PlateId } from "@/data/gallery";
import { siteConfig } from "@/data/site";
import { reveal } from "@/lib/motion";
import { cn } from "@/lib/cn";

/** Chapter title and lead, set as magazine-style running text. */
function ChapterHead({ n, className }: { n: 0 | 1 | 2; className?: string }) {
  const { t } = useT();
  const chapter = galleryChapters[n];
  return (
    <motion.div {...reveal()} className={className}>
      <h3 className="text-balance text-3xl font-medium leading-[1.1] text-cream-50 lg:text-[2.6rem]">
        {t(chapter.title)}
      </h3>
      <p className="mt-4 max-w-sm text-base leading-relaxed text-cream-200/80">{t(chapter.lead)}</p>
    </motion.div>
  );
}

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

  const plate = (id: PlateId, frame: string, className?: string, position?: string) => {
    const p = galleryPlates.find((x) => x.id === id);
    return p ? (
      <PlateFigure plate={p} onOpen={openPlate} frame={frame} className={className} position={position} />
    ) : null;
  };

  if (galleryPlates.length === 0) return null;

  return (
    <section id="gallery" aria-labelledby="gallery-title" className="section-y relative bg-ink-950">
      <div className="mx-auto max-w-[90rem] px-5 sm:px-8 lg:px-12">
        <motion.div {...reveal()} className="grid items-end gap-6 md:grid-cols-12 md:gap-x-8">
          <div className="md:col-span-8">
            <span className="eyebrow bg-white/10 text-lime-200">{t("Gallery")}</span>
            <h2
              id="gallery-title"
              className="mt-6 text-[2.75rem] font-medium leading-[1.02] tracking-tight text-cream-50 sm:text-6xl lg:text-7xl xl:text-[5.5rem]"
            >
              {t("Life in the field,")}
              <em className="block italic text-lime-300 md:pl-[1.2em]">{t("in every frame.")}</em>
            </h2>
          </div>
          <p className="max-w-sm text-base leading-relaxed text-cream-200/80 md:col-span-4 md:pb-2 lg:text-lg">
            {t("Fields, farmers, grain and seed: a short walk through the world of")} MANANI SEEDS.
          </p>
        </motion.div>

        {/* Opening photograph: edge to edge and tall on phones, cinematic on desktop. */}
        {plate("paddy-field", "aspect-[4/5] sm:aspect-[3/2] lg:aspect-[21/10]", "-mx-5 mt-12 sm:mx-0 lg:mt-20 [&_figcaption]:mx-5 sm:[&_figcaption]:mx-0")}

        <div className={cn("grid grid-cols-1 gap-y-10 md:grid-cols-12 md:gap-x-8 lg:gap-x-10", "mt-20 md:items-end lg:mt-32")}>
          <ChapterHead n={0} className="md:col-span-4 md:pb-24" />
          {plate("maize-field", "aspect-[4/3] lg:aspect-[16/10]", "md:col-span-7 md:col-start-6")}
        </div>

        <div className={cn("grid grid-cols-1 gap-y-10 md:grid-cols-12 md:gap-x-8 lg:gap-x-10", "mt-24 lg:mt-40")}>
          <ChapterHead n={1} className="md:col-span-5 md:col-start-8 md:row-start-1" />
          {plate("farmer-portrait", "aspect-[4/5]", "md:col-span-6 md:col-start-1 md:row-span-2 md:row-start-1 lg:col-span-5", "50% 30%")}
          {plate("farmer-field", "aspect-[4/3]", "ml-10 sm:ml-24 md:col-span-6 md:col-start-7 md:row-start-2 md:ml-0 md:self-end lg:col-span-6 lg:col-start-7")}
        </div>

        <div className={cn("grid grid-cols-1 gap-y-10 md:grid-cols-12 md:gap-x-8 lg:gap-x-10", "mt-24 md:items-start lg:mt-40")}>
          <ChapterHead n={2} className="md:col-span-4 md:col-start-9 md:row-start-1" />
          {plate("paddy-grain", "aspect-square sm:aspect-[3/2]", "-mx-5 sm:mx-0 md:col-span-7 md:row-span-2 md:row-start-1 md:mt-24 [&_figcaption]:mx-5 sm:[&_figcaption]:mx-0")}
          {plate("seed-pack", "aspect-[3/4]", "mx-auto w-4/5 max-w-sm md:col-span-4 md:col-start-9 md:row-start-2 md:w-full")}
        </div>

        <motion.div
          {...reveal()}
          className="mt-24 flex flex-col items-start gap-6 border-t border-cream-50/20 pt-10 sm:flex-row sm:items-center sm:justify-between lg:mt-36"
        >
          <p className="font-display text-3xl italic text-cream-50 lg:text-4xl">{t(siteConfig.tagline)}</p>
          <Link to="/#products" className="btn btn-light">
            {t("Explore our seeds")}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </motion.div>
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
