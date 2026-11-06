import { useRef, type ReactNode } from "react";
import {
  gsap,
  ScrollTrigger,
  useGSAP,
  prefersReducedMotion,
} from "../../lib/gsap";

type RowProps = {
  children: ReactNode;
  /** Base speed in px/s. Negative values move right. */
  baseVelocity?: number;
  className?: string;
  copies?: number;
  /** How strongly scroll speed boosts the marquee. */
  velocityFactor?: number;
};

/**
 * React Bits — ScrollVelocity. An infinite marquee that speeds up and flips
 * direction with the user's scroll velocity.
 */
export function VelocityRow({
  children,
  baseVelocity = 60,
  className = "",
  copies = 4,
  velocityFactor = 1,
}: RowProps) {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);

  useGSAP(
    () => {
      const track = trackRef.current;
      const wrap = wrapRef.current;
      if (!track || !wrap) return;

      const reduced = prefersReducedMotion();
      let x = 0;
      let direction = baseVelocity < 0 ? -1 : 1;
      let smoothVel = 0;
      let copyWidth = (track.firstElementChild as HTMLElement)?.offsetWidth ?? 0;
      let visible = true;

      const st = ScrollTrigger.create({
        trigger: wrap,
        start: "top bottom",
        end: "bottom top",
        onToggle: (self) => (visible = self.isActive),
      });

      const ro = new ResizeObserver(() => {
        copyWidth =
          (track.firstElementChild as HTMLElement)?.offsetWidth ?? copyWidth;
      });
      ro.observe(track);

      const tick = (_t: number, deltaMs: number) => {
        if (!visible || !copyWidth) return;
        const dt = Math.min(deltaMs, 64) / 1000;
        const raw = reduced ? 0 : st.getVelocity() / 1000;
        smoothVel += (raw - smoothVel) * 0.12;
        const boost = gsap.utils.clamp(-6, 6, smoothVel) * velocityFactor;

        if (boost < -0.05) direction = baseVelocity < 0 ? 1 : -1;
        else if (boost > 0.05) direction = baseVelocity < 0 ? -1 : 1;

        const speed = Math.abs(baseVelocity) * (1 + Math.abs(boost));
        x -= direction * speed * dt;
        x = gsap.utils.wrap(-copyWidth, 0, x);
        gsap.set(track, { x });
      };

      gsap.ticker.add(tick);
      return () => {
        gsap.ticker.remove(tick);
        ro.disconnect();
        st.kill();
      };
    },
    { scope: wrapRef },
  );

  return (
    <div ref={wrapRef} className={`relative overflow-hidden ${className}`}>
      <div ref={trackRef} className="flex w-max will-change-transform">
        {Array.from({ length: copies }).map((_, i) => (
          <div key={i} className="flex shrink-0" aria-hidden={i > 0}>
            {children}
          </div>
        ))}
      </div>
    </div>
  );
}

type Props = {
  texts: string[];
  velocity?: number;
  className?: string;
  rowClassName?: string;
  separator?: ReactNode;
};

export default function ScrollVelocity({
  texts,
  velocity = 80,
  className = "",
  rowClassName = "",
  separator = <span className="mx-6 md:mx-10 text-brand">✦</span>,
}: Props) {
  return (
    <div className={className}>
      {texts.map((t, i) => (
        <VelocityRow
          key={t}
          baseVelocity={i % 2 === 0 ? velocity : -velocity}
          className={rowClassName}
        >
          <span className="flex items-center whitespace-nowrap">
            {t}
            {separator}
          </span>
        </VelocityRow>
      ))}
    </div>
  );
}
