import { useRef, type ReactNode } from "react";
import { gsap, useGSAP, isFinePointer } from "../../lib/gsap";

type Props = {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
  scaleOnHover?: number;
};

/**
 * React Bits — TiltedCard. 3D tilt that follows the cursor, with a glare.
 */
export default function TiltedCard({
  children,
  className = "",
  maxTilt = 12,
  scaleOnHover = 1.04,
}: Props) {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const cardRef = useRef<HTMLDivElement | null>(null);
  const glareRef = useRef<HTMLDivElement | null>(null);

  useGSAP(
    () => {
      const wrap = wrapRef.current;
      const card = cardRef.current;
      const glare = glareRef.current;
      if (!wrap || !card || !glare || !isFinePointer()) return;

      const rx = gsap.quickTo(card, "rotationX", { duration: 0.5 });
      const ry = gsap.quickTo(card, "rotationY", { duration: 0.5 });

      const onMove = (e: PointerEvent) => {
        const r = wrap.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        rx(-py * maxTilt * 2);
        ry(px * maxTilt * 2);
        gsap.set(glare, {
          background: `radial-gradient(circle at ${(px + 0.5) * 100}% ${(py + 0.5) * 100}%, rgba(255,255,255,0.22), transparent 55%)`,
        });
      };
      const onEnter = () => {
        gsap.to(card, { scale: scaleOnHover, duration: 0.5 });
        gsap.to(glare, { opacity: 1, duration: 0.4 });
      };
      const onLeave = () => {
        rx(0);
        ry(0);
        gsap.to(card, { scale: 1, duration: 0.6 });
        gsap.to(glare, { opacity: 0, duration: 0.4 });
      };

      wrap.addEventListener("pointermove", onMove);
      wrap.addEventListener("pointerenter", onEnter);
      wrap.addEventListener("pointerleave", onLeave);
      return () => {
        wrap.removeEventListener("pointermove", onMove);
        wrap.removeEventListener("pointerenter", onEnter);
        wrap.removeEventListener("pointerleave", onLeave);
      };
    },
    { scope: wrapRef },
  );

  return (
    <div ref={wrapRef} className={className} style={{ perspective: 900 }}>
      <div
        ref={cardRef}
        className="relative h-full w-full will-change-transform"
        style={{ transformStyle: "preserve-3d" }}
      >
        {children}
        <div
          ref={glareRef}
          aria-hidden
          className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 mix-blend-overlay"
        />
      </div>
    </div>
  );
}
