import { useEffect, useRef, useState, type CSSProperties } from "react";
import { useT } from "@/i18n";
import type { GalleryPlate, PlateId } from "@/data/gallery";
import { cn } from "@/lib/cn";

interface CircularGalleryProps {
  items: GalleryPlate[];
  onSelect: (id: PlateId) => void;
  className?: string;
  autoRotateSpeed?: number;
}

export function CircularGallery({
  items,
  onSelect,
  className,
  autoRotateSpeed = 0.12,
}: CircularGalleryProps) {
  const { t } = useT();
  const trackRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const pointerOverRef = useRef(false);
  const [wideScreen, setWideScreen] = useState(
    () => typeof window !== "undefined" && window.matchMedia("(min-width: 1280px)").matches,
  );
  const visibleItems = wideScreen ? items : items.slice(0, Math.ceil(items.length / 2));

  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 1280px)");
    const updateLayout = () => setWideScreen(mediaQuery.matches);
    updateLayout();
    mediaQuery.addEventListener("change", updateLayout);
    return () => mediaQuery.removeEventListener("change", updateLayout);
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    const ring = ringRef.current;
    if (!track || !ring || visibleItems.length === 0) return;

    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const cards = Array.from(
      ring.querySelectorAll<HTMLElement>("[data-gallery-orbit]"),
    );
    const anglePerItem = 360 / visibleItems.length;
    let rotation = 0;
    let frame = 0;
    let visible = false;

    const animate = () => {
      frame = 0;
      if (!visible) return;

      if (!motionPreference.matches && !pointerOverRef.current) {
        rotation -= autoRotateSpeed;
      }

      const normalizedRotation = ((rotation % 360) + 360) % 360;
      ring.style.transform = `rotateY(${rotation}deg)`;
      cards.forEach((card, index) => {
        const angle = (index * anglePerItem + normalizedRotation) % 360;
        const distance = Math.min(angle, 360 - angle);
        card.style.opacity = String(Math.max(0.3, 1 - distance / 180));
      });

      frame = window.requestAnimationFrame(animate);
    };

    const start = () => {
      if (visible && frame === 0) frame = window.requestAnimationFrame(animate);
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) {
        start();
      } else if (frame !== 0) {
        window.cancelAnimationFrame(frame);
        frame = 0;
      }
    });

    observer.observe(track);

    return () => {
      observer.disconnect();
      if (frame !== 0) window.cancelAnimationFrame(frame);
    };
  }, [autoRotateSpeed, visibleItems.length]);

  return (
    <div
      ref={trackRef}
      className={cn("relative h-[40rem] sm:h-[42rem]", className)}
    >
      <div className="absolute inset-0 flex items-center justify-center overflow-hidden">
        <div
          className="relative h-full w-full"
          style={{ perspective: "2000px", perspectiveOrigin: "50% 48%" }}
          role="region"
          aria-label={t("Rotating farmer and field photo gallery")}
          onPointerEnter={(event) => {
            if (event.pointerType === "mouse") pointerOverRef.current = true;
          }}
          onPointerLeave={() => {
            pointerOverRef.current = false;
          }}
        >
          <div
            ref={ringRef}
            className="absolute inset-0"
            style={{
              transformStyle: "preserve-3d",
              "--gallery-radius": wideScreen
                ? "clamp(460px, 36vw, 540px)"
                : "clamp(235px, 25vw, 330px)",
            } as CSSProperties}
          >
            {visibleItems.map((item, index) => (
              <div
                key={`${item.id}-${index}`}
                data-gallery-orbit
                className="absolute left-1/2 top-1/2 h-0 w-0"
                style={{
                  transform: `rotateY(${index * (360 / visibleItems.length)}deg) translateZ(var(--gallery-radius))`,
                  transformStyle: "preserve-3d",
                  backfaceVisibility: "hidden",
                  transition: "opacity 250ms ease-out",
                }}
              >
                <button
                  type="button"
                  onClick={() => onSelect(item.id)}
                  aria-label={t("View {x} photo").replace("{x}", t(item.caption))}
                  className="absolute left-0 top-0 h-[min(78vw,18rem)] w-[min(58vw,14rem)] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-[1.5rem] border border-white/30 bg-gradient-to-br from-sky-100 to-lime-100 text-left shadow-[0_30px_70px_-24px_rgb(0_0_0/0.65)] outline-none transition-[box-shadow,scale] duration-300 hover:scale-[1.025] hover:shadow-[0_35px_80px_-20px_rgb(0_0_0/0.75)] focus-visible:ring-2 focus-visible:ring-lime-300 sm:h-[clamp(18rem,22vw,21rem)] sm:w-[clamp(13rem,15vw,14.5rem)] sm:rounded-[1.75rem]"
                  style={{ backfaceVisibility: "hidden", transformStyle: "preserve-3d" }}
                >
                  <img
                    src={item.asset.src}
                    alt={t(item.asset.alt)}
                    draggable={false}
                    loading="lazy"
                    decoding="async"
                    className={cn(
                      "absolute inset-0 h-full w-full",
                      item.fit === "contain" ? "object-contain p-2" : "object-cover",
                    )}
                    style={{ objectPosition: item.asset.objectPosition ?? "center" }}
                  />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
