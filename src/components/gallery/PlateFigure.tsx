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
  /** object-position for the cropped thumbnail (the viewer shows it whole). */
  position?: string;
}

export function PlateFigure({ plate, onOpen, frame, className, position }: PlateFigureProps) {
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
      className={className}
    >
      <button
        type="button"
        onClick={() => onOpen(plate.id)}
        aria-label={t("View {x} full screen").replace("{x}", t(plate.caption))}
        className={cn(
          "group relative block w-full cursor-zoom-in overflow-hidden rounded-sm",
          contain ? "bg-cream-100" : "bg-ink-800",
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
            style={{ objectPosition: position }}
            className={cn(
              "absolute inset-0 h-full w-full select-none transition-transform duration-[1200ms] ease-out group-hover:scale-[1.035]",
              contain ? "object-contain p-[8%]" : "object-cover",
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

      <figcaption className="mt-4 flex items-baseline gap-4 border-t border-cream-50/20 pt-3">
        <span className="font-display text-sm italic text-lime-300">{plate.number}</span>
        <span className="min-w-0 flex-1">
          <span className="block font-display text-lg leading-snug text-cream-50">{t(plate.caption)}</span>
          <span className="mt-0.5 block text-[0.82rem] leading-relaxed text-cream-200/75">{t(plate.detail)}</span>
          {plate.link ? (
            <Link
              to={plate.link.to}
              className="mt-2 inline-block text-[0.82rem] font-semibold text-sky-300 underline underline-offset-4 hover:text-sky-200"
            >
              {t(plate.link.label)}
            </Link>
          ) : null}
        </span>
      </figcaption>
    </motion.figure>
  );
}
