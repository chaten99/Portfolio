import { useRef } from "react";
import { FiArrowUpRight } from "react-icons/fi";
import p from "../assets/p.jpg";
import SectionHeading from "../components/SectionHeading";
import ScrollReveal from "../components/reactbits/ScrollReveal";
import SpotlightCard from "../components/reactbits/SpotlightCard";
import TiltedCard from "../components/reactbits/TiltedCard";
import Magnet from "../components/reactbits/Magnet";
import { gsap, useGSAP, prefersReducedMotion } from "../lib/gsap";

const stats = [
  { label: "Focus", value: "Performance & Optimization" },
  { label: "Specialization", value: "Full Stack Development" },
  { label: "Year", value: "Second Year Student" },
];

export default function About() {
  const rootRef = useRef<HTMLElement | null>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      gsap.fromTo(
        ".about-photo",
        { clipPath: "inset(100% 0% 0% 0%)" },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 1.4,
          ease: "expo.inOut",
          scrollTrigger: { trigger: ".about-photo", start: "top 85%", once: true },
        },
      );
      gsap.fromTo(
        ".about-photo img",
        { scale: 1.4 },
        {
          scale: 1,
          ease: "none",
          scrollTrigger: { trigger: ".about-photo", start: "top bottom", end: "bottom top", scrub: true },
        },
      );
      gsap.from(".about-stat", {
        y: 60,
        opacity: 0,
        duration: 1,
        stagger: 0.12,
        scrollTrigger: { trigger: ".about-stats", start: "top 88%", once: true },
      });
      gsap.from(".about-cta", {
        y: 30,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        scrollTrigger: { trigger: ".about-ctas", start: "top 92%", once: true },
      });
    },
    { scope: rootRef },
  );

  return (
    <section
      id="about"
      ref={rootRef}
      className="relative w-full overflow-hidden bg-ink py-28 text-white md:py-40"
    >
      <div className="pointer-events-none absolute -left-40 top-20 h-[420px] w-[420px] rounded-full bg-brand-3 opacity-30 blur-[160px]" />
      <div className="pointer-events-none absolute -right-20 bottom-10 h-[360px] w-[360px] rounded-full bg-brand-2 opacity-10 blur-[150px]" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 md:px-10">
        <SectionHeading index="01" eyebrow="About Me" title="Who I Am" />

        <div className="mt-16 grid grid-cols-1 gap-12 lg:mt-24 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <TiltedCard className="mx-auto w-full max-w-[340px] lg:sticky lg:top-28" maxTilt={10}>
              <div className="about-photo relative aspect-[4/5] overflow-hidden rounded-3xl border border-white/10 bg-white/5">
                <img src={p} alt="Chaten" className="h-full w-full object-cover" />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-5 right-5" style={{ transform: "translateZ(40px)" }}>
                  <p className="font-display text-2xl font-bold">Chaten</p>
                  <p className="text-sm text-brand">Software Developer</p>
                </div>
              </div>
            </TiltedCard>
          </div>

          <div className="lg:col-span-8">
            <ScrollReveal
              highlight={["innovative", "efficient", "complex", "impactful"]}
              className="font-display text-2xl font-semibold leading-[1.35] text-white sm:text-3xl md:text-4xl lg:text-[2.6rem]"
            >
              I am a software developer with a passion for creating innovative and efficient solutions. I enjoy tackling complex problems, continuously learning new technologies, and contributing to impactful projects that make a difference in people's lives.
            </ScrollReveal>

            <div className="mt-10 grid gap-6 text-base leading-relaxed text-white/60 sm:text-lg md:grid-cols-2">
              <p>
                I'm a Full-Stack Developer passionate about Problem Solving,
                Optimization, and Performance. Currently in my second year of
                Computer Applications.
              </p>
              <p>
                I love turning complex problems into simple, elegant solutions —
                and transforming ideas into scalable, high-performance
                applications.
              </p>
            </div>

            <div className="about-stats mt-12 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {stats.map((s, i) => (
                <SpotlightCard key={s.label} className="about-stat p-6">
                  <span className="font-display text-xs font-semibold text-brand">
                    0{i + 1}
                  </span>
                  <p className="mt-6 text-xs uppercase tracking-[0.25em] text-white/40">
                    {s.label}
                  </p>
                  <p className="mt-2 font-display text-lg font-semibold leading-snug text-white">
                    {s.value}
                  </p>
                </SpotlightCard>
              ))}
            </div>

            <div className="about-ctas mt-10 flex flex-wrap gap-4">
              <Magnet padding={30} strength={4} className="about-cta">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-semibold text-black transition-colors hover:bg-brand"
                >
                  View Projects <FiArrowUpRight />
                </a>
              </Magnet>
              <Magnet padding={30} strength={4} className="about-cta">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 font-semibold text-white transition-colors hover:border-brand hover:text-brand"
                >
                  Get in Touch
                </a>
              </Magnet>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
