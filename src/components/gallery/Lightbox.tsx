import { useT } from "@/i18n";
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, type PanInfo } from "framer-motion";
import { ChevronLeft, ChevronRight, ImageOff, X } from "lucide-react";
import { Link } from "react-router-dom";
import { galleryChapters, type GalleryPlate } from "@/data/gallery";
import { easeOut } from "@/lib/motion";
import { cn } from "@/lib/cn";

interface LightboxProps {
  items: GalleryPlate[];
  open: boolean;
  index: number;
  onIndexChange: (index: number) => void;
  onClose: () => void;
}

const slide = {
  enter: (d: number) => ({ x: d * 56, opacity: 0, scale: 0.985 }),
  center: { x: 0, opacity: 1, scale: 1 },
  exit: (d: number) => ({ x: d * -56, opacity: 0, scale: 0.985 }),
};

const navButton =
  "flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-ink-900/10 bg-white/80 text-ink-900 shadow-soft transition hover:bg-white hover:scale-105 active:scale-95";

/**
 * Full-screen viewer. Light, paper-toned overlay (the site is light only).
 * Keyboard: Esc closes, ←/→ navigate, Home/End jump, Tab stays inside.
 * Touch: swipe left/right. Focus returns to the plate that opened it.
 */
export function Lightbox({
  items,
  open,
  index,
  onIndexChange,
  onClose,
}: LightboxProps) {
  const { t } = useT();
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const [direction, setDirection] = useState(1);
  const [failed, setFailed] = useState<Record<string, boolean>>({});
  const count = items.length;
  const current = items[index];

  const goTo = useCallback(
    (next: number, dir: number) => {
      setDirection(dir);
      onIndexChange(next);
    },
    [onIndexChange],
  );
  const step = useCallback(
    (delta: number) => goTo((index + delta + count) % count, delta),
    [goTo, index, count],
  );

  // Lock page scroll (without the scrollbar-gutter jump) and restore focus.
  useEffect(() => {
    if (!open) return;
    const trigger = document.activeElement as HTMLElement | null;
    const html = document.documentElement;
    const { overflow, paddingRight } = html.style;
    const gutter = window.innerWidth - html.clientWidth;
    html.style.overflow = "hidden";
    if (gutter > 0) html.style.paddingRight = `${gutter}px`;
    closeRef.current?.focus();
    return () => {
      html.style.overflow = overflow;
      html.style.paddingRight = paddingRight;
      trigger?.focus?.();
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      switch (event.key) {
        case "Escape":
          event.preventDefault();
          onClose();
          break;
        case "ArrowRight":
          event.preventDefault();
          step(1);
          break;
        case "ArrowLeft":
          event.preventDefault();
          step(-1);
          break;
        case "Home":
          event.preventDefault();
          goTo(0, -1);
          break;
        case "End":
          event.preventDefault();
          goTo(count - 1, 1);
          break;
        case "Tab": {
          const nodes = dialogRef.current?.querySelectorAll<HTMLElement>(
            "button:not([disabled]), a[href]",
          );
          if (!nodes || nodes.length === 0) return;
          const first = nodes[0];
          const last = nodes[nodes.length - 1];
          const active = document.activeElement;
          if (!dialogRef.current?.contains(active)) {
            event.preventDefault();
            first.focus();
          } else if (event.shiftKey && active === first) {
            event.preventDefault();
            last.focus();
          } else if (!event.shiftKey && active === last) {
            event.preventDefault();
            first.focus();
          }
          break;
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose, step, goTo, count]);

  // Warm the neighbours so arrows feel instant.
  useEffect(() => {
    if (!open || count < 2) return;
    [1, -1].forEach((d) => {
      const neighbour = items[(index + d + count) % count];
      const img = new Image();
      img.src = neighbour.asset.src;
    });
  }, [open, index, items, count]);

  const onDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.x < -70 || info.velocity.x < -520) step(1);
    else if (info.offset.x > 70 || info.velocity.x > 520) step(-1);
  };

  if (typeof document === "undefined" || count === 0) return null;
  const chapter = galleryChapters.find((c) => c.n === current.chapter);

  return createPortal(
    <AnimatePresence>
      {open ? (
        <motion.div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label={t("Photo viewer")}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4, ease: easeOut }}
          className="fixed inset-0 z-[100] flex flex-col bg-cream-100/[0.97] text-ink-900 backdrop-blur-xl"
          style={{
            backgroundImage:
              "radial-gradient(ellipse 60% 50% at 12% 0%, rgb(169 213 52 / 0.16), transparent), radial-gradient(ellipse 60% 50% at 95% 100%, rgb(62 195 251 / 0.14), transparent)",
          }}
        >
          <div className="flex items-center justify-between gap-4 px-4 pb-2 pt-4 sm:px-8 sm:pt-6">
            <div className="flex items-baseline gap-3">
              <span className="font-display text-2xl tabular-nums sm:text-3xl">
                {current.number}
                <span className="text-ink-500"> / {String(count).padStart(2, "0")}</span>
              </span>
              {chapter ? (
                <span className="hidden text-[0.68rem] font-bold uppercase tracking-[0.2em] text-lime-700 sm:inline">
                  {chapter.numeral} · {t(chapter.title)}
                </span>
              ) : null}
            </div>
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label={t("Close viewer")}
              className="inline-flex h-12 items-center gap-2 rounded-full border border-ink-900/10 bg-white/85 pl-5 pr-4 text-sm font-semibold shadow-soft transition hover:bg-white active:scale-95"
            >
              <span className="hidden sm:inline">{t("Close")}</span>
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <div className="relative min-h-0 flex-1 px-3 sm:px-24">
            <button
              type="button"
              aria-label={t("Previous photo")}
              onClick={() => step(-1)}
              className={cn(navButton, "absolute left-5 top-1/2 z-10 hidden -translate-y-1/2 sm:flex")}
            >
              <ChevronLeft className="h-6 w-6" aria-hidden="true" />
            </button>
            <button
              type="button"
              aria-label={t("Next photo")}
              onClick={() => step(1)}
              className={cn(navButton, "absolute right-5 top-1/2 z-10 hidden -translate-y-1/2 sm:flex")}
            >
              <ChevronRight className="h-6 w-6" aria-hidden="true" />
            </button>

            <AnimatePresence initial={false} custom={direction} mode="popLayout">
              <motion.div
                key={current.id}
                custom={direction}
                variants={slide}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.5, ease: easeOut }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.3}
                onDragEnd={onDragEnd}
                style={{ touchAction: "pan-y" }}
                className="absolute inset-x-3 inset-y-0 flex cursor-grab items-center justify-center active:cursor-grabbing sm:inset-x-24"
              >
                {failed[current.id] ? (
                  <div className="flex flex-col items-center gap-3 text-ink-500">
                    <ImageOff className="h-10 w-10" strokeWidth={1.4} aria-hidden="true" />
                    <span className="text-sm">{t("This photograph is not available.")}</span>
                  </div>
                ) : (
                  <img
                    src={current.asset.src}
                    alt={t(current.asset.alt)}
                    draggable={false}
                    onError={() => setFailed((f) => ({ ...f, [current.id]: true }))}
                    className={cn(
                      "max-h-full max-w-full select-none object-contain",
                      current.asset.scale === 0.75 && "scale-75",
                      current.fit === "contain"
                        ? "h-full w-auto p-4 drop-shadow-[0_24px_30px_rgba(22,36,31,0.25)] sm:p-8"
                        : "rounded-xl shadow-[0_30px_70px_-30px_rgba(22,36,31,0.55)] sm:rounded-2xl",
                    )}
                  />
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="px-4 pb-4 pt-3 text-center sm:px-8 sm:pb-6">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: easeOut }}
              aria-live="polite"
            >
              <p className="font-display text-xl italic sm:text-2xl">{t(current.caption)}</p>
              <p className="mt-0.5 text-sm text-ink-600">
                {t(current.detail)}
                {current.link ? (
                  <>
                    {" "}
                    <Link
                      to={current.link.to}
                      onClick={onClose}
                      className="font-semibold text-sky-700 underline decoration-sky-300 underline-offset-4 hover:text-sky-900"
                    >
                      {t(current.link.label)}
                    </Link>
                  </>
                ) : null}
              </p>
            </motion.div>

            <div className="mt-4 hidden items-center justify-center gap-2.5 sm:flex">
              {items.map((item, i) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => goTo(i, i > index ? 1 : -1)}
                  aria-label={`${t("Show photo {n}").replace("{n}", item.number)}: ${t(item.caption)}`}
                  aria-current={i === index ? "true" : undefined}
                  className={cn(
                    "relative h-12 w-12 overflow-hidden rounded-lg border bg-white transition duration-300",
                    i === index
                      ? "scale-105 border-ink-900 opacity-100"
                      : "border-transparent opacity-55 hover:opacity-100",
                  )}
                >
                  <img
                    src={item.asset.src}
                    alt=""
                    loading="lazy"
                    className={cn(
                      "h-full w-full",
                      item.fit === "contain" ? "object-contain p-1" : "object-cover",
                    )}
                  />
                </button>
              ))}
            </div>

            <div className="mt-3 flex items-center justify-between sm:hidden">
              <button type="button" aria-label={t("Previous photo")} onClick={() => step(-1)} className={navButton}>
                <ChevronLeft className="h-6 w-6" aria-hidden="true" />
              </button>
              <div className="flex items-center gap-2" aria-hidden="true">
                {items.map((item, i) => (
                  <span
                    key={item.id}
                    className={cn(
                      "h-1.5 rounded-full transition-all duration-300",
                      i === index ? "w-6 bg-ink-900" : "w-1.5 bg-ink-900/25",
                    )}
                  />
                ))}
              </div>
              <button type="button" aria-label={t("Next photo")} onClick={() => step(1)} className={navButton}>
                <ChevronRight className="h-6 w-6" aria-hidden="true" />
              </button>
            </div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>,
    document.body,
  );
}
