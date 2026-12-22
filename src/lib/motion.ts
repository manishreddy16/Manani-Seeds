/**
 * Shared motion values so every section reveals the same way: a short, soft
 * upward fade, once. Reduced-motion is handled globally by <MotionConfig
 * reducedMotion="user"> in App.tsx, which turns these into plain fades.
 */
export const easeOut: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function reveal(delay = 0) {
  return {
    initial: { opacity: 0, y: 24 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-10% 0px" as const },
    transition: { duration: 0.7, delay, ease: easeOut },
  };
}

/** Smooth scrolling unless the visitor asked their system for reduced motion. */
export function scrollBehavior(): ScrollBehavior {
  return typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ? "auto"
    : "smooth";
}
