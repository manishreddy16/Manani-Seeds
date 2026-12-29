import { useState } from "react";
import { translateAlt, useT } from "@/i18n";
import { ImageOff, type LucideIcon } from "lucide-react";
import type { MediaAsset } from "@/data/media";
import { cn } from "@/lib/cn";

interface MediaFrameProps {
  asset: MediaAsset;
  className?: string;
  icon?: LucideIcon;
  tone?: "sky" | "lime" | "leaf" | "earth" | "neutral";
  rounded?: string;
  fit?: "cover" | "contain";
  /** Words shown in place of a missing photo. */
  label?: string;
  showIcon?: boolean;
  /** Above-the-fold image (e.g. the navbar logo): load immediately, not lazily. */
  priority?: boolean;
}

const toneMap: Record<NonNullable<MediaFrameProps["tone"]>, string> = {
  sky: "from-sky-100 via-sky-50 to-cream-100",
  lime: "from-lime-100 via-lime-50 to-cream-100",
  leaf: "from-lime-100 via-cream-100 to-sky-50",
  earth: "from-earth-100 via-cream-100 to-earth-50",
  neutral: "from-cream-200 via-cream-100 to-sky-50",
};

/**
 * Renders a real photograph when `asset.real` is true (falling back to the
 * placeholder if the file cannot be loaded), otherwise a tasteful
 * gradient placeholder in the exact same aspect ratio/position — so swapping
 * in real media later never requires layout changes.
 */
export function MediaFrame({
  asset,
  className,
  icon: Icon = ImageOff,
  tone = "neutral",
  rounded = "rounded-3xl",
  fit = "cover",
  label,
  showIcon = true,
  priority = false,
}: MediaFrameProps) {
  const { lang } = useT();
  // If a mapped file is missing or fails to load, show the same placeholder a
  // `real: false` entry would, instead of the browser's broken-image icon.
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  if (asset.real && failedSrc !== asset.src) {
    return (
      <img
        src={asset.src}
        alt={translateAlt(asset.alt, lang)}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        onError={() => setFailedSrc(asset.src)}
        className={cn(
          rounded,
          fit === "contain" ? "object-contain" : "object-cover",
          asset.scale === 0.75 && "scale-75",
          className,
        )}
      />
    );
  }

  return (
    <div
      role="img"
      aria-label={translateAlt(asset.alt, lang)}
      className={cn(
        rounded,
        "relative flex items-center justify-center overflow-hidden bg-gradient-to-br",
        toneMap[tone],
        className,
      )}
    >
      <div className="absolute inset-0 opacity-[0.06] bg-[radial-gradient(circle_at_1px_1px,var(--color-ink-900)_1px,transparent_0)] bg-[length:16px_16px]" />
      {label ? (
        <span className="relative flex h-full w-full items-center justify-center rounded-[inherit] border border-dashed border-earth-400 bg-cream-100/80 p-2 text-center text-xs font-medium leading-snug text-ink-600">
          {label}
        </span>
      ) : (
        showIcon && <Icon className="relative h-8 w-8 text-ink-700/30" strokeWidth={1.5} />
      )}
    </div>
  );
}
