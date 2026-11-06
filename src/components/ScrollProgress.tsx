import { useRef } from "react";
import { gsap, useGSAP } from "../lib/gsap";

export default function ScrollProgress() {
  const ref = useRef<HTMLDivElement | null>(null);

  useGSAP(() => {
    gsap.to(ref.current, {
      scaleX: 1,
      ease: "none",
      scrollTrigger: {
        trigger: document.documentElement,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.3,
      },
    });
  });

  return (
    <div className="fixed left-0 right-0 top-0 z-[60] h-[2px] bg-transparent">
      <div
        ref={ref}
        className="h-full origin-left scale-x-0 bg-gradient-to-r from-brand via-brand-2 to-[#8b7cf6]"
      />
    </div>
  );
}
