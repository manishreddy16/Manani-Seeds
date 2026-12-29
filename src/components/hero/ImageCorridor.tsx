import { useEffect, useRef } from "react";
import { media, type MediaAsset } from "@/data/media";

const trackPanels = 5;
const trackDuration = 18_000;

const corridorSlots = [
  { depth: 0, x: 3, y: -5, z: -2600, scale: 0.34, opacity: 0.34 },
  { depth: 0.12, x: 7, y: -3, z: -1900, scale: 0.46, opacity: 0.56 },
  { depth: 0.32, x: 17, y: -1, z: -1150, scale: 0.64, opacity: 0.8 },
  { depth: 0.55, x: 32, y: 2, z: -550, scale: 0.84, opacity: 0.96 },
  { depth: 0.76, x: 50, y: 6, z: -120, scale: 1.1, opacity: 1 },
  { depth: 0.93, x: 74, y: 11, z: 250, scale: 1.42, opacity: 1 },
  { depth: 1, x: 98, y: 14, z: 450, scale: 1.6, opacity: 0 },
] as const;

function interpolateSlot(depth: number) {
  const nextIndex = corridorSlots.findIndex((slot) => slot.depth >= depth);
  const index = Math.max(1, nextIndex);
  const from = corridorSlots[index - 1];
  const to = corridorSlots[index];
  const amount = (depth - from.depth) / (to.depth - from.depth);

  return {
    x: from.x + (to.x - from.x) * amount,
    y: from.y + (to.y - from.y) * amount,
    z: from.z + (to.z - from.z) * amount,
    scale: from.scale + (to.scale - from.scale) * amount,
    opacity: from.opacity + (to.opacity - from.opacity) * amount,
  };
}

function setPanelPosition(
  panel: HTMLElement,
  direction: -1 | 1,
  depth: number,
) {
  const slot = interpolateSlot(depth);
  const width = window.innerWidth || 1440;
  const isMobile = width < 640;
  const responsiveScale = isMobile ? 0.32 : width < 1024 ? 0.8 : 1;
  const x = slot.x * responsiveScale;
  const y = slot.y * (isMobile ? 0.8 : 1);
  const z = slot.z * (isMobile ? 0.28 : width < 1024 ? 0.72 : 1);
  const scale = slot.scale * (isMobile ? 0.72 : width < 1024 ? 0.92 : 1);
  const rotation = isMobile ? 8 : 12;

  panel.style.opacity = `${slot.opacity}`;
  panel.style.transform = `translate(-50%, -50%) translate3d(${direction * x}vw, ${y}vh, ${z}px) rotateY(${direction * -rotation}deg) scale(${scale})`;
}

interface ImageCorridorProps {
  assets?: MediaAsset[];
}

export function ImageCorridor({ assets = media.hero.corridor }: ImageCorridorProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const panelRefs = useRef<Array<HTMLDivElement | null>>([]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    let frame = 0;
    let startedAt = 0;
    let running = !prefersReducedMotion;
    let visible = true;

    const render = (timestamp: number) => {
      if (!startedAt) startedAt = timestamp;
      const elapsed = prefersReducedMotion
        ? 0.5
        : (timestamp - startedAt) / trackDuration;
      const progress = elapsed % 1;

      panelRefs.current.forEach((panel, index) => {
        if (!panel) return;
        const direction: -1 | 1 = index < trackPanels ? -1 : 1;
        const trackIndex = index % trackPanels;
        const cycle = Math.floor(elapsed + trackIndex / trackPanels);
        const startIndex = direction === -1 ? 0 : trackPanels;
        const assetIndex = (startIndex + trackIndex + cycle * trackPanels) % assets.length;
        const image = panel.querySelector<HTMLImageElement>("img");
        if (image && Number(image.dataset.assetIndex) !== assetIndex) {
          image.src = assets[assetIndex].src;
          image.style.objectPosition = assets[assetIndex].objectPosition ?? "center";
          image.dataset.assetIndex = String(assetIndex);
        }
        const depth = (progress + trackIndex / trackPanels) % 1;
        setPanelPosition(panel, direction, depth);
      });

      if (running) frame = requestAnimationFrame(render);
    };

    // Only animate while the hero is on screen and the tab is visible.
    const sync = () => {
      const shouldRun = !prefersReducedMotion && visible && !document.hidden;
      if (shouldRun && !running) {
        running = true;
        frame = requestAnimationFrame(render);
      } else if (!shouldRun && running) {
        running = false;
        cancelAnimationFrame(frame);
      }
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    if (rootRef.current) observer.observe(rootRef.current);
    document.addEventListener("visibilitychange", sync);

    frame = requestAnimationFrame(render);
    return () => {
      running = false;
      cancelAnimationFrame(frame);
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
    };
  }, [assets]);

  return (
    <div ref={rootRef} className="image-corridor" aria-hidden="true">
      <div className="image-corridor__wash" />
      <div className="image-corridor__track">
        {[-1, 1].flatMap((direction) =>
          Array.from({ length: trackPanels }, (_, index) => {
            const directionStart = direction === -1 ? 0 : trackPanels;
            const assetIndex = (directionStart + index) % assets.length;
            const asset = assets[assetIndex];

            return (
              <div
                key={`${direction}-${index}`}
                className="image-corridor__panel"
                ref={(panel) => {
                  panelRefs.current[direction === -1 ? index : trackPanels + index] = panel;
                }}
              >
                <img
                  src={asset.src}
                  data-asset-index={assetIndex}
                  alt=""
                  className="h-full w-full rounded-[1.25rem] object-cover"
                  style={{ objectPosition: asset.objectPosition ?? "center" }}
                  loading="eager"
                  onError={(event) => {
                    const panel = event.currentTarget.parentElement;
                    if (panel) panel.style.display = "none";
                  }}
                />
              </div>
            );
          }),
        )}
      </div>
    </div>
  );
}
