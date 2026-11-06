import { useRef } from "react";
import { gsap, useGSAP, isFinePointer } from "../lib/gsap";

const INTERACTIVE = "a, button, input, textarea, [data-cursor]";

/** Lagging ring + glow that grows over interactive elements. Desktop only. */
export default function Cursor() {
  const rootRef = useRef<HTMLDivElement | null>(null);

  useGSAP(
    () => {
      if (!isFinePointer()) return;
      const ring = rootRef.current?.querySelector(".cursor-ring");
      const dot = rootRef.current?.querySelector(".cursor-dot");
      const glow = rootRef.current?.querySelector(".cursor-glow");
      const label = rootRef.current?.querySelector(".cursor-label");
      if (!ring || !dot || !glow || !label) return;

      gsap.set([ring, dot, glow], { xPercent: -50, yPercent: -50, opacity: 0 });

      const ringX = gsap.quickTo(ring, "x", { duration: 0.45, ease: "power3" });
      const ringY = gsap.quickTo(ring, "y", { duration: 0.45, ease: "power3" });
      const dotX = gsap.quickTo(dot, "x", { duration: 0.08 });
      const dotY = gsap.quickTo(dot, "y", { duration: 0.08 });
      const glowX = gsap.quickTo(glow, "x", { duration: 1.1, ease: "power3" });
      const glowY = gsap.quickTo(glow, "y", { duration: 1.1, ease: "power3" });

      let shown = false;
      const onMove = (e: MouseEvent) => {
        if (!shown) {
          shown = true;
          gsap.to([ring, dot], { opacity: 1, duration: 0.3 });
          gsap.to(glow, { opacity: 0.55, duration: 0.6 });
        }
        ringX(e.clientX);
        ringY(e.clientY);
        dotX(e.clientX);
        dotY(e.clientY);
        glowX(e.clientX);
        glowY(e.clientY);
      };

      const onOver = (e: MouseEvent) => {
        const target = (e.target as HTMLElement).closest(INTERACTIVE) as HTMLElement | null;
        const text = target?.dataset.cursor ?? "";
        label.textContent = text;
        gsap.to(ring, {
          scale: target ? (text ? 2.6 : 1.8) : 1,
          backgroundColor: target ? "rgba(28,216,210,0.12)" : "rgba(28,216,210,0)",
          duration: 0.35,
        });
        gsap.to(dot, { scale: target ? 0 : 1, duration: 0.25 });
      };

      const onLeave = () => {
        shown = false;
        gsap.to([ring, dot, glow], { opacity: 0, duration: 0.3 });
      };

      window.addEventListener("mousemove", onMove, { passive: true });
      window.addEventListener("mouseover", onOver, { passive: true });
      document.documentElement.addEventListener("mouseleave", onLeave);
      return () => {
        window.removeEventListener("mousemove", onMove);
        window.removeEventListener("mouseover", onOver);
        document.documentElement.removeEventListener("mouseleave", onLeave);
      };
    },
    { scope: rootRef },
  );

  return (
    <div ref={rootRef} aria-hidden className="pointer-events-none hidden [@media(hover:hover)_and_(pointer:fine)]:block">
      <div className="cursor-glow fixed left-0 top-0 z-[1] h-72 w-72 rounded-full bg-gradient-to-r from-brand-3 via-brand-2 to-brand opacity-0 blur-[110px]" />
      <div className="cursor-ring fixed left-0 top-0 z-[9999] flex h-9 w-9 items-center justify-center rounded-full border border-brand/70 opacity-0">
        <span className="cursor-label text-[5px] font-semibold uppercase tracking-widest text-white" />
      </div>
      <div className="cursor-dot fixed left-0 top-0 z-[9999] h-1.5 w-1.5 rounded-full bg-brand opacity-0" />
    </div>
  );
}
