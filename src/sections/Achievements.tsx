import { useRef } from "react";
import { FaTrophy, FaCertificate, FaHackerrank } from "react-icons/fa6";
import type { IconType } from "react-icons";
import SectionHeading from "../components/SectionHeading";
import SpotlightCard from "../components/reactbits/SpotlightCard";
import TiltedCard from "../components/reactbits/TiltedCard";
import { gsap, useGSAP, prefersReducedMotion } from "../lib/gsap";

type Achievement = {
  title: string;
  event: string;
  description: string;
  Icon: IconType;
};

const achievements: Achievement[] = [
  {
    title: "Runner-Up",
    event: "CodeMasters 2025 Hackathon",
    description:
      "Ranked in the top out of all participating teams, solving algorithmic challenges without using built-in library functions under strict time pressure.",
    Icon: FaTrophy,
  },
  {
    title: "HackerRank Certifications",
    event: "HackerRank",
    description:
      "Certified in Problem Solving (Intermediate), REST API (Intermediate), and the Software Engineer Intern role assessment.",
    Icon: FaHackerrank,
  },
  {
    title: "Industrial Training Program",
    event: "CodeQuotient Pvt. Ltd.",
    description:
      "Successfully completed a structured software engineering internship program covering full-stack development, backend systems, and professional engineering workflows.",
    Icon: FaCertificate,
  },
];

export default function Achievements() {
  const rootRef = useRef<HTMLElement | null>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.from(".ach-card", {
        yPercent: 30,
        rotate: (i) => (i % 2 ? 6 : -6),
        opacity: 0,
        duration: 1.3,
        stagger: 0.15,
        ease: "expo.out",
        scrollTrigger: { trigger: ".ach-grid", start: "top 80%", once: true },
      });
      gsap.from(".ach-icon", {
        scale: 0,
        rotate: -90,
        duration: 1,
        stagger: 0.15,
        delay: 0.4,
        ease: "back.out(2)",
        scrollTrigger: { trigger: ".ach-grid", start: "top 80%", once: true },
      });
    },
    { scope: rootRef },
  );

  return (
    <section
      id="achievements"
      ref={rootRef}
      className="relative overflow-hidden bg-ink py-28 text-white md:py-40"
    >
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[480px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-2 opacity-10 blur-[180px]" />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 md:px-10">
        <SectionHeading index="06" eyebrow="Highlights" title="Achievements" align="center" />

        <div className="ach-grid mx-auto mt-20 grid max-w-6xl grid-cols-1 gap-6 md:grid-cols-2 md:gap-8 lg:grid-cols-3">
          {achievements.map(({ title, event, description, Icon }, i) => (
            <TiltedCard key={title} className="ach-card" maxTilt={8} scaleOnHover={1.02}>
              <SpotlightCard
                className="flex h-full flex-col p-8 sm:p-10"
                spotlightColor={i % 2 ? "rgba(0,191,143,0.18)" : "rgba(28,216,210,0.2)"}
              >
                <div className="flex items-center justify-between">
                  <div className="ach-icon relative flex h-16 w-16 items-center justify-center rounded-2xl border border-brand/30 bg-brand/10">
                    <div className="absolute inset-0 rounded-2xl bg-brand opacity-20 blur-xl" />
                    <Icon className="relative text-3xl text-brand" />
                  </div>
                  <span className="font-display text-6xl font-extrabold text-outline">
                    0{i + 1}
                  </span>
                </div>
                <h3 className="mt-10 font-display text-2xl font-bold text-white">
                  {title}
                </h3>
                <p className="mt-2 text-sm font-medium uppercase tracking-[0.2em] text-brand/90">
                  {event}
                </p>
                <p className="mt-5 flex-1 leading-relaxed text-white/55">
                  {description}
                </p>
              </SpotlightCard>
            </TiltedCard>
          ))}
        </div>
      </div>
    </section>
  );
}
