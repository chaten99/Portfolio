import { useRef, type CSSProperties, type ElementType } from "react";
import {
  gsap,
  SplitText as GSAPSplitText,
  useGSAP,
  prefersReducedMotion,
} from "../../lib/gsap";

type SplitType = "chars" | "words" | "lines" | "words, chars";

type Props = {
  text: string;
  className?: string;
  style?: CSSProperties;
  tag?: ElementType;
  splitType?: SplitType;
  /** Wrap each line/word in an overflow-hidden mask so pieces slide in from behind it. */
  mask?: "lines" | "words" | "chars";
  /** Stagger between pieces, in seconds. */
  stagger?: number;
  duration?: number;
  ease?: string;
  from?: gsap.TweenVars;
  to?: gsap.TweenVars;
  /** "scroll" plays when it enters the viewport, "mount" plays immediately, "manual" waits for `play`. */
  trigger?: "scroll" | "mount" | "manual";
  play?: boolean;
  delay?: number;
  start?: string;
  /** Tie progress to scroll position instead of playing once. */
  scrub?: boolean | number;
  end?: string;
};

/**
 * React Bits — SplitText (GSAP SplitText powered).
 */
export default function SplitText({
  text,
  className = "",
  style,
  tag: Tag = "p",
  splitType = "chars",
  mask,
  stagger = 0.03,
  duration = 1,
  ease = "power4.out",
  from = { yPercent: 110, opacity: 0 },
  to = { yPercent: 0, opacity: 1 },
  trigger = "scroll",
  play = true,
  delay = 0,
  start = "top 88%",
  scrub,
  end = "bottom 60%",
}: Props) {
  const ref = useRef<HTMLElement | null>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el || prefersReducedMotion()) return;
      if (trigger === "manual" && !play) {
        gsap.set(el, { autoAlpha: 0 });
        return;
      }
      gsap.set(el, { autoAlpha: 1 });

      const split = GSAPSplitText.create(el, {
        type: splitType,
        mask,
        autoSplit: true,
        linesClass: "split-line",
        wordsClass: "split-word",
        charsClass: "split-char",
        onSplit(self: GSAPSplitText) {
          const targets = splitType.includes("chars")
            ? self.chars
            : splitType === "words"
              ? self.words
              : self.lines;

          return gsap.fromTo(targets, from, {
            ...to,
            duration,
            ease: scrub ? "none" : ease,
            stagger,
            delay: trigger === "scroll" ? 0 : delay,
            scrollTrigger:
              trigger === "scroll"
                ? scrub
                  ? { trigger: el, start, end, scrub }
                  : { trigger: el, start, once: true }
                : undefined,
          });
        },
      });

      return () => split.revert();
    },
    { scope: ref, dependencies: [text, play, trigger], revertOnUpdate: true },
  );

  return (
    <Tag ref={ref} className={className} style={style} aria-label={text}>
      {text}
    </Tag>
  );
}
