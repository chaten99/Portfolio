import { useRef } from "react";
import { FaGraduationCap } from "react-icons/fa6";
import { FiArrowRight } from "react-icons/fi";
import SectionHeading from "../components/SectionHeading";
import SpotlightCard from "../components/reactbits/SpotlightCard";
import { gsap, useGSAP, prefersReducedMotion } from "../lib/gsap";

type EducationItem = {
  institution: string;
  degree: string;
  duration: string;
  description: string;
};

const educationList: EducationItem[] = [
  {
    institution: "CodeQuotient School of Technology",
    degree: "UG Program in Software Engineering",
    duration: "2024 – Present",
    description:
      "Pursuing an undergraduate program focused on full-stack development, data structures & algorithms, and modern software engineering practices.",
  },
  {
    institution: "Kurukshetra University",
    degree: "BCA (Artificial Intelligence)",
    duration: "2024 – Present",
    description:
      "Bachelor of Computer Applications with specialization in Artificial Intelligence, covering core CS fundamentals and emerging AI technologies.",
  },
  {
    institution: "D.A.V Centenary Public School",
    degree: "Senior Secondary (Class XII) – Science",
    duration: "2023",
    description:
      "Completed senior secondary education with Science stream, building strong analytical and problem-solving foundations.",
  },
];

export default function Education() {
  const rootRef = useRef<HTMLElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const mm = gsap.matchMedia();

      mm.add("(min-width: 1024px)", () => {
        const track = trackRef.current;
        if (!track) return;
        const distance = () => track.scrollWidth - window.innerWidth;

        const tween = gsap.to(track, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: rootRef.current,
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
          },
        });

        gsap.to(".edu-progress", {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: rootRef.current,
            start: "top top",
            end: () => `+=${distance()}`,
            scrub: true,
            invalidateOnRefresh: true,
          },
        });

        // Each card tilts into place as it travels across the screen.
        gsap.utils.toArray<HTMLElement>(".edu-card").forEach((card) => {
          gsap.fromTo(
            card,
            { rotateY: -18, scale: 0.9, opacity: 0.4 },
            {
              rotateY: 0,
              scale: 1,
              opacity: 1,
              ease: "none",
              scrollTrigger: {
                trigger: card,
                containerAnimation: tween,
                start: "left right",
                end: "center 60%",
                scrub: true,
              },
            },
          );
        });
      });

      mm.add("(max-width: 1023px)", () => {
        gsap.utils.toArray<HTMLElement>(".edu-card").forEach((card) => {
          gsap.from(card, {
            y: 60,
            opacity: 0,
            duration: 1,
            scrollTrigger: { trigger: card, start: "top 88%", once: true },
          });
        });
      });
    },
    { scope: rootRef },
  );

  return (
    <section
      id="education"
      ref={rootRef}
      className="relative overflow-hidden bg-ink py-28 text-white md:py-40 lg:flex lg:h-svh lg:items-center lg:py-0"
    >
      <div className="pointer-events-none absolute right-1/4 top-0 h-[460px] w-[460px] rounded-full bg-brand-3 opacity-40 blur-[170px]" />

      <div
        ref={trackRef}
        className="relative z-10 flex flex-col gap-6 px-5 md:px-10 lg:w-max lg:flex-row lg:items-center lg:gap-10 lg:px-[8vw]"
        style={{ perspective: 1200 }}
      >
        <div className="mb-8 shrink-0 lg:mb-0 lg:w-[34vw] lg:pr-10">
          <SectionHeading index="05" eyebrow="Academic Background" title="Education" />
          <p className="mt-6 max-w-sm text-white/50">
            Where I built my foundations in computer science, AI and software
            engineering.
          </p>
          <p className="mt-8 hidden items-center gap-3 text-xs uppercase tracking-[0.3em] text-white/40 lg:flex">
            Keep scrolling <FiArrowRight className="text-brand" />
          </p>
        </div>

        {educationList.map((item, i) => (
          <div key={item.institution} className="edu-card shrink-0 lg:w-[38vw] xl:w-[34vw]">
            <SpotlightCard className="flex h-full flex-col p-7 sm:p-10 lg:min-h-[58vh]">
              <div className="flex items-start justify-between">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-brand/25 bg-brand/10">
                  <FaGraduationCap className="text-2xl text-brand" />
                </div>
                <span className="font-display text-7xl font-extrabold leading-none text-outline lg:text-8xl">
                  0{i + 1}
                </span>
              </div>

              <span className="mt-10 inline-block w-fit rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-medium text-brand">
                {item.duration}
              </span>
              <h3 className="mt-5 font-display text-2xl font-bold leading-tight text-white sm:text-3xl">
                {item.institution}
              </h3>
              <p className="mt-2 font-medium text-white/70">{item.degree}</p>
              <p className="mt-auto pt-8 leading-relaxed text-white/50">
                {item.description}
              </p>
            </SpotlightCard>
          </div>
        ))}
      </div>

      <div className="absolute bottom-10 left-[8vw] right-[8vw] z-10 hidden h-px bg-white/10 lg:block">
        <div className="edu-progress h-full origin-left scale-x-0 bg-gradient-to-r from-brand to-brand-2" />
      </div>
    </section>
  );
}
