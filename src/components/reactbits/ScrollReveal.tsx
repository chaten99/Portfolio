import { useMemo, useRef, type ElementType } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "../../lib/gsap";

type Props = {
  children: string;
  className?: string;
  tag?: ElementType;
  baseOpacity?: number;
  blurStrength?: number;
  baseRotation?: number;
  start?: string;
  end?: string;
  /** Words to tint with the accent gradient. */
  highlight?: string[];
};

/**
 * React Bits — ScrollReveal. Words brighten, unblur and settle as you scroll.
 */
export default function ScrollReveal({
  children,
  className = "",
  tag: Tag = "p",
  baseOpacity = 0.12,
  blurStrength = 6,
  baseRotation = 3,
  start = "top 85%",
  end = "bottom 55%",
  highlight = [],
}: Props) {
  const ref = useRef<HTMLElement | null>(null);

  const words = useMemo(() => {
    const hl = new Set(highlight.map((w) => w.toLowerCase()));
    return children.split(/(\s+)/).map((word, i) => {
      if (/^\s+$/.test(word)) return word;
      const clean = word.replace(/[^\p{L}\p{N}-]/gu, "").toLowerCase();
      return (
        <span
          key={i}
          className={`sr-word inline-block ${hl.has(clean) ? "text-gradient-brand" : ""}`}
        >
          {word}
        </span>
      );
    });
  }, [children, highlight]);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el || prefersReducedMotion()) return;
      const wordEls = el.querySelectorAll(".sr-word");

      gsap.fromTo(
        el,
        { rotate: baseRotation, transformOrigin: "0% 50%" },
        {
          rotate: 0,
          ease: "none",
          scrollTrigger: { trigger: el, start, end, scrub: true },
        },
      );

      gsap.fromTo(
        wordEls,
        { opacity: baseOpacity, filter: `blur(${blurStrength}px)` },
        {
          opacity: 1,
          filter: "blur(0px)",
          ease: "none",
          stagger: 0.05,
          scrollTrigger: { trigger: el, start, end, scrub: true },
        },
      );
    },
    { scope: ref, dependencies: [children] },
  );

  return (
    <Tag ref={ref} className={className}>
      {words}
    </Tag>
  );
}
