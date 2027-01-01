import {
  useCallback,
  useEffect,
  useRef,
  type PointerEvent,
  type ReactNode,
} from "react";
import { cn } from "@/lib/cn";

interface ProductTiltSurfaceProps {
  children: ReactNode;
  className?: string;
}

export function ProductTiltSurface({ children, className }: ProductTiltSurfaceProps) {
  const surfaceRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<number | null>(null);
  const canTiltRef = useRef(false);
  const pointRef = useRef({ x: 0, y: 0 });

  const resetTilt = useCallback(() => {
    if (frameRef.current !== null) {
      window.cancelAnimationFrame(frameRef.current);
      frameRef.current = null;
    }

    const surface = surfaceRef.current;
    if (!surface) return;
    surface.style.transform = "rotateX(0deg) rotateY(0deg)";
    surface.style.filter = "";
  }, []);

  useEffect(() => {
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateCapability = () => {
      canTiltRef.current = finePointer.matches && !reducedMotion.matches;
      if (!canTiltRef.current) resetTilt();
    };

    updateCapability();
    finePointer.addEventListener("change", updateCapability);
    reducedMotion.addEventListener("change", updateCapability);
    return () => {
      finePointer.removeEventListener("change", updateCapability);
      reducedMotion.removeEventListener("change", updateCapability);
      resetTilt();
    };
  }, [resetTilt]);

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse" || !canTiltRef.current) return;
    const surface = surfaceRef.current;
    if (!surface) return;

    const bounds = event.currentTarget.getBoundingClientRect();
    if (bounds.width === 0 || bounds.height === 0) return;

    pointRef.current = {
      x: Math.max(-1, Math.min(1, ((event.clientX - bounds.left) / bounds.width) * 2 - 1)),
      y: Math.max(-1, Math.min(1, ((event.clientY - bounds.top) / bounds.height) * 2 - 1)),
    };

    if (frameRef.current !== null) return;
    frameRef.current = window.requestAnimationFrame(() => {
      frameRef.current = null;
      const currentSurface = surfaceRef.current;
      if (!currentSurface) return;

      const { x, y } = pointRef.current;
      const rotateX = -y * 4;
      const rotateY = x * 4;
      const depth = Math.hypot(x, y);
      currentSurface.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
      currentSurface.style.filter = `drop-shadow(0 18px ${24 + depth * 8}px rgba(22, 36, 31, ${0.13 + depth * 0.08}))`;
    });
  };

  return (
    <div
      className={cn("product-tilt-stage", className)}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetTilt}
      onPointerCancel={resetTilt}
    >
      <div ref={surfaceRef} className="product-tilt-surface h-full">
        {children}
      </div>
    </div>
  );
}
