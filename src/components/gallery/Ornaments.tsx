import { cn } from "@/lib/cn";

/** Gently undulating field rows; decorative, fades out downward. */
export function FurrowLines({ className }: { className?: string }) {
  const rows = Array.from({ length: 9 }, (_, i) => i);
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1440 260"
      preserveAspectRatio="none"
      className={cn("pointer-events-none absolute inset-x-0 top-0 h-52 w-full sm:h-64", className)}
      style={{
        maskImage: "linear-gradient(to bottom, black 0%, transparent 92%)",
        WebkitMaskImage: "linear-gradient(to bottom, black 0%, transparent 92%)",
      }}
      fill="none"
    >
      {rows.map((i) => {
        const y = 26 + i * 24;
        return (
          <path
            key={i}
            d={`M-20 ${y + 10} C 240 ${y - 26 - i * 2}, 480 ${y + 34}, 740 ${y + 4} S 1200 ${y - 30}, 1460 ${y + 8}`}
            stroke={i % 3 === 0 ? "var(--color-sky-400)" : "var(--color-lime-500)"}
            strokeOpacity={0.2 - i * 0.012}
            strokeWidth="1.1"
          />
        );
      })}
    </svg>
  );
}

/** A single paddy stem, drawn by hand in SVG. */
export function PaddySprig({ className }: { className?: string }) {
  const grains = [
    { x: 52, y: 22, r: -38 },
    { x: 41, y: 36, r: 52 },
    { x: 49, y: 50, r: -40 },
    { x: 36, y: 63, r: 56 },
    { x: 43, y: 78, r: -42 },
    { x: 30, y: 92, r: 58 },
  ];
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 72 130"
      className={cn("h-24 w-auto", className)}
      fill="none"
    >
      <path
        d="M22 128 C 22 96, 26 62, 58 8"
        stroke="var(--color-leaf-600)"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M22 118 C 10 108, 4 96, 4 84"
        stroke="var(--color-leaf-500)"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      {grains.map((g, i) => (
        <ellipse
          key={i}
          cx={g.x}
          cy={g.y}
          rx="4.4"
          ry="9"
          transform={`rotate(${g.r} ${g.x} ${g.y})`}
          fill={i % 2 ? "var(--color-lime-300)" : "var(--color-lime-400)"}
          stroke="var(--color-lime-600)"
          strokeWidth="0.9"
        />
      ))}
    </svg>
  );
}
