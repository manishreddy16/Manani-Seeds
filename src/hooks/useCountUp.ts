import { useEffect, useRef, useState } from "react";

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Animates a number from 0 to `target` exactly once, the first time
 * `start` becomes true. Never re-triggers, never loops.
 *
 * With reduced motion the final value is returned directly (derived during
 * render, no animation and no state update inside an effect).
 */
export function useCountUp(target: number, start: boolean, duration = 1800) {
  const [value, setValue] = useState(0);
  const finished = useRef(false);
  const reduced = prefersReducedMotion();

  useEffect(() => {
    if (!start || reduced || finished.current) return;

    let raf = 0;
    const startTime = performance.now();
    const easeOutExpo = (t: number) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t));

    const tick = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      if (progress < 1) {
        setValue(Math.round(easeOutExpo(progress) * target));
        raf = requestAnimationFrame(tick);
      } else {
        finished.current = true;
        setValue(target);
      }
    };

    raf = requestAnimationFrame(tick);
    // Cancelling here (instead of marking the run as done up front) keeps the
    // count working when React StrictMode mounts, unmounts and re-mounts effects.
    return () => cancelAnimationFrame(raf);
  }, [start, reduced, target, duration]);

  return start && reduced ? target : value;
}
