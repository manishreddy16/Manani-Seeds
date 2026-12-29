import { useT } from "@/i18n";
import {
  BadgeCheck,
  Lightbulb,
  Sprout,
  TrendingUp,
  Wheat,
  Handshake,
  type LucideIcon,
} from "lucide-react";
import { useEffect, useLayoutEffect, useRef, useState } from "react";

const features: Array<{ label: string; icon: LucideIcon }> = [
  { label: "Premium Quality Seeds", icon: BadgeCheck },
  { label: "Built for Indian Farms", icon: Wheat },
  { label: "Strong Crop Potential", icon: TrendingUp },
  { label: "Farmer-Focused Innovation", icon: Lightbulb },
  { label: "Rooted in Agriculture", icon: Sprout },
  { label: "Growing with Farmers", icon: Handshake },
];

// How many copies of the feature list make up one half of the loop. One copy is
// ~800-950px wide, so a half of 5 copies (~4,000px+) is wider than any screen up
// to 4K. The loop moves by exactly one half, and both halves are identical, so
// the strip is full at every moment and the restart is invisible.
const COPIES_PER_HALF = 5;

// Scroll speed in CSS pixels per second (about what the previous strip used).
const SPEED_PX_PER_SECOND = 38;

// Only the first copy is exposed to assistive technology; the repeats exist
// purely for the visual loop.
function FeatureGroup({ decorative }: { decorative: boolean }) {
  const { t } = useT();
  return (
    <ul className="feature-marquee__group" aria-hidden={decorative ? "true" : undefined}>
      {features.map(({ label, icon: Icon }) => (
        <li className="feature-marquee__item" key={label}>
          <Icon aria-hidden="true" size={14} strokeWidth={1.8} />
          <span>{t(label)}</span>
          <span className="feature-marquee__separator" aria-hidden="true" />
        </li>
      ))}
    </ul>
  );
}

export function FeatureMarquee() {
  const { t } = useT();
  const anchorRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [floating, setFloating] = useState(true);

  // Keep the speed the same on every screen and in both languages: the duration
  // is derived from the real width of one half of the loop. (Changing the
  // duration of a running CSS animation keeps its position, so nothing jumps.)
  useLayoutEffect(() => {
    const track = trackRef.current;
    const firstGroup = track?.firstElementChild as HTMLElement | null;
    if (!track || !firstGroup) return;

    const apply = () => {
      const half = firstGroup.getBoundingClientRect().width * COPIES_PER_HALF;
      if (half > 0) track.style.setProperty("--marquee-duration", `${(half / SPEED_PX_PER_SECOND).toFixed(1)}s`);
    };

    apply();
    const observer = new ResizeObserver(apply);
    observer.observe(firstGroup);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const updatePosition = () => {
      const anchor = anchorRef.current;
      if (!anchor) return;

      const marqueeHeight = anchor.getBoundingClientRect().height;
      const settleLine = window.innerHeight - marqueeHeight - 6;
      setFloating(anchor.getBoundingClientRect().top > settleLine);
    };

    updatePosition();
    window.addEventListener("scroll", updatePosition, { passive: true });
    window.addEventListener("resize", updatePosition);

    return () => {
      window.removeEventListener("scroll", updatePosition);
      window.removeEventListener("resize", updatePosition);
    };
  }, []);

  return (
    <div ref={anchorRef} className="feature-marquee__anchor">
      <section
        className={`feature-marquee${floating ? " feature-marquee--floating" : ""}`}
        aria-label={t("Manani Seeds features")}
      >
        <div className="feature-marquee__track" ref={trackRef}>
          {Array.from({ length: COPIES_PER_HALF * 2 }, (_, i) => (
            <FeatureGroup key={i} decorative={i > 0} />
          ))}
        </div>
      </section>
    </div>
  );
}
