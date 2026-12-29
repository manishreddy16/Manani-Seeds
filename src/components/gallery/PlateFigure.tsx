import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Maximize2 } from "lucide-react";
import { Link } from "react-router-dom";
import { useT } from "@/i18n";
import type { GalleryPlate, PlateId } from "@/data/gallery";
import { easeOut } from "@/lib/motion";
import { cn } from "@/lib/cn";

interface PlateFigureProps {
  plate: GalleryPlate;
  onOpen: (id: PlateId) => void;
  /** Aspect-ratio classes of the frame; fixed so the spread never shifts. */
  frame: string;
  className?: string;
}

export function PlateFigure({ plate, onOpen, frame, className }: PlateFigureProps) {
  const { t } = useT();
  const reduce = useReducedMotion();
  const [failed, setFailed] = useState(false);
  const contain = plate.fit === "contain";

  return (
    <motion.figure
      initial={reduce ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-6% 0px" }}
      transition={{ duration: 0.8, ease: easeOut }}
      className={cn("relative", className)}
    >
      {/* Offset lime keyline behind a cream print mount. */}
      <span aria-hidden="true" className="absolute inset-0 translate-x-2 translate-y-2 rounded-[1.75rem] border border-lime-300/40 sm:translate-x-3 sm:translate-y-3" />
      <div className="relative rounded-[1.75rem] bg-cream-50 p-2.5 shadow-[0_30px_60px_-30px_rgb(0_0_0/0.7)] sm:p-3.5">
      <button
        type="button"
        onClick={() => onOpen(plate.id)}
        aria-label={t("View {x} full screen").replace("{x}", t(plate.caption))}
        className={cn(
          "group relative block w-full cursor-zoom-in overflow-hidden rounded-[1.25rem]",
          contain ? "bg-gradient-to-b from-sky-50 to-lime-100" : "bg-ink-800",
          frame,
        )}
      >
        {failed ? (
          <span className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-ink-700 via-ink-800 to-ink-900 p-6">
            <span className="absolute inset-3 border border-cream-50/20 sm:inset-5" />
            <span className="relative text-center font-display text-lg italic text-cream-100">
              {t("Photograph to be added")}
            </span>
          </span>
        ) : (
          <img
            src={plate.asset.src}
            alt={t(plate.asset.alt)}
            loading="lazy"
            decoding="async"
            onError={() => setFailed(true)}
            className={cn(
              "absolute inset-0 h-full w-full select-none transition-transform duration-[1200ms] ease-out group-hover:scale-[1.035]",
              plate.asset.scale === 0.75 && "scale-75 group-hover:scale-75",
              contain ? "object-contain p-[5%]" : "object-cover",
            )}
          />
        )}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-3 right-3 flex h-10 w-10 items-center justify-center rounded-full bg-cream-50/90 text-ink-900 transition duration-500 sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-visible:opacity-100"
        >
          <Maximize2 className="h-4 w-4" />
        </span>
      </button>

      <figcaption className="px-2 pb-2 pt-4 sm:px-3">
        <span className="block break-words font-display text-base leading-snug text-ink-900 sm:text-xl">{t(plate.caption)}</span>
        <span className="mt-1 block text-sm leading-relaxed text-ink-600">{t(plate.detail)}</span>
        {plate.link ? (
          <Link to={plate.link.to} className="mt-2 inline-block text-sm font-semibold text-ink-900 underline decoration-lime-500 decoration-2 underline-offset-4">
            {t(plate.link.label)}
          </Link>
        ) : null}
      </figcaption>
      </div>
    </motion.figure>
  );
}
