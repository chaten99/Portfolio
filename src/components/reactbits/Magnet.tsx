import { useRef, type ReactNode } from "react";
import { gsap, useGSAP, isFinePointer } from "../../lib/gsap";

type Props = {
  children: ReactNode;
  /** Extra hit area around the element, in px. */
  padding?: number;
  /** Higher = weaker pull. */
  strength?: number;
  className?: string;
};

/**
 * React Bits — Magnet. The element is pulled toward the cursor when it's nearby.
 */
export default function Magnet({
  children,
  padding = 60,
  strength = 3,
  className = "",
}: Props) {
  const ref = useRef<HTMLDivElement | null>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el || !isFinePointer()) return;

      const xTo = gsap.quickTo(el, "x", { duration: 0.6, ease: "power3.out" });
      const yTo = gsap.quickTo(el, "y", { duration: 0.6, ease: "power3.out" });
      let active = false;

      const onMove = (e: MouseEvent) => {
        const r = el.getBoundingClientRect();
        const cx = r.left + r.width / 2;
        const cy = r.top + r.height / 2;
        const dx = e.clientX - cx;
        const dy = e.clientY - cy;
        const inside =
          Math.abs(dx) < r.width / 2 + padding &&
          Math.abs(dy) < r.height / 2 + padding;

        if (inside) {
          active = true;
          xTo(dx / strength);
          yTo(dy / strength);
        } else if (active) {
          active = false;
          gsap.to(el, {
            x: 0,
            y: 0,
            duration: 1,
            ease: "elastic.out(1, 0.4)",
            overwrite: true,
          });
        }
      };

      window.addEventListener("mousemove", onMove, { passive: true });
      return () => window.removeEventListener("mousemove", onMove);
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className={`inline-block will-change-transform ${className}`}>
      {children}
    </div>
  );
}
