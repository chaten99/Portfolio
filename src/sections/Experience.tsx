import { useRef } from "react";
import SectionHeading from "../components/SectionHeading";
import SpotlightCard from "../components/reactbits/SpotlightCard";
import { gsap, useGSAP, prefersReducedMotion } from "../lib/gsap";

type ExperienceItem = {
  role: string;
  company: string;
  duration: string;
  description: string;
  highlights: string[];
};

const experiences: ExperienceItem[] = [
  {
    role: "Software Developer Intern",
    company: "CodeQuotient",
    duration: "Feb 2026 – Present",
    description:
      "Shipping features and bug fixes across multiple internal products and client-facing projects, working on frontend and backend in existing production codebases.",
    highlights: [
      "Built end-to-end features for an internal content management system where mentors author questions, run review cycles and create tasks, feeding downstream test and course platforms",
      "Extended an internal operations platform across multiple workflows (sites, visits, leads, certificates) supporting college and bootcamp programs",
      "Developed reusable React.js components with custom hooks, Tailwind CSS, Ant Design and Zustand; added Redis caching to cut redundant database queries and improve API response times",
      "Collaborated with mentors and teammates, documenting trade-offs in Architecture Decision Records (ADRs) and validating every fix through testing before handoff",
    ],
  },
  {
    role: "Full Stack Developer Intern",
    company: "CodeQuotient",
    duration: "Aug 2025 – Oct 2025",
    description:
      "Focused on building robust server-side APIs, database design, and authentication systems.",
    highlights: [
      "Built RESTful API endpoints independently using Node.js and Express.js, following MVC architecture and REST design principles",
      "Designed and optimized PostgreSQL schemas with indexing and normalization, reducing self-tested query times in personal backend projects",
      "Developed a layered authentication system covering JWT, role-based authorization, and request validation middleware — applied across personal full-stack projects",
    ],
  },
  {
    role: "Summer Trainee",
    company: "CodeQuotient",
    duration: "Jul 2025 – Aug 2025",
    description:
      "Completed an intensive training program covering core JavaScript and foundational problem-solving skills.",
    highlights: [
      "Completed JavaScript projects independently — including a To-Do App, Stopwatch, and API Compiler — building proficiency in DOM manipulation and async programming",
      "Practiced DSA fundamentals daily, solving problems covering arrays, strings, and recursion to strengthen core problem-solving ability",
    ],
  },
];

export default function Experience() {
  const rootRef = useRef<HTMLElement | null>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      gsap.fromTo(
        ".exp-line-fill",
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: { trigger: ".exp-list", start: "top 65%", end: "bottom 65%", scrub: true },
        },
      );

      gsap.utils.toArray<HTMLElement>(".exp-item").forEach((item) => {
        const left = item.dataset.side === "left";
        gsap.from(item.querySelector(".exp-card"), {
          x: left ? -80 : 80,
          opacity: 0,
          rotate: left ? -2 : 2,
          duration: 1.1,
          ease: "expo.out",
          scrollTrigger: { trigger: item, start: "top 80%", once: true },
        });
        gsap.from(item.querySelectorAll(".exp-bullet"), {
          y: 16,
          opacity: 0,
          duration: 0.6,
          stagger: 0.08,
          delay: 0.35,
          scrollTrigger: { trigger: item, start: "top 80%", once: true },
        });
        gsap.to(item.querySelector(".exp-node"), {
          scale: 1.25,
          backgroundColor: "#1cd8d2",
          boxShadow: "0 0 0 6px rgba(28,216,210,0.15), 0 0 30px rgba(28,216,210,0.7)",
          duration: 0.4,
          scrollTrigger: { trigger: item, start: "top 65%", toggleActions: "play none none reverse" },
        });
      });
    },
    { scope: rootRef },
  );

  return (
    <section
      id="experience"
      ref={rootRef}
      className="relative overflow-hidden bg-ink py-28 text-white md:py-40"
    >
      <div className="pointer-events-none absolute -left-40 top-1/3 h-[420px] w-[420px] rounded-full bg-brand-2 opacity-10 blur-[160px]" />
      <div className="pointer-events-none absolute -right-40 bottom-1/4 h-[420px] w-[420px] rounded-full bg-brand-3 opacity-40 blur-[160px]" />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 md:px-10">
        <SectionHeading index="04" eyebrow="Career Path" title="Experience" align="center" />

        <div className="exp-list relative mt-20 md:mt-28">
          <div className="absolute bottom-0 left-4 top-0 w-px bg-white/10 md:left-1/2 md:-translate-x-1/2">
            <div className="exp-line-fill h-full w-full origin-top bg-gradient-to-b from-brand via-brand-2 to-[#8b7cf6]" />
          </div>

          <div className="space-y-16 md:space-y-24">
            {experiences.map((exp, i) => {
              const left = i % 2 === 0;
              return (
                <div
                  key={exp.role + exp.duration}
                  data-side={left ? "left" : "right"}
                  className="exp-item relative flex items-start"
                >
                  <div className="absolute left-4 top-8 z-10 -translate-x-1/2 md:left-1/2">
                    <div className="exp-node h-4 w-4 rounded-full border-2 border-brand bg-ink" />
                  </div>

                  <div
                    className={`hidden font-display text-6xl font-extrabold text-outline md:absolute md:top-2 md:block lg:text-7xl ${
                      left ? "md:left-[calc(50%+3rem)]" : "md:right-[calc(50%+3rem)]"
                    }`}
                    aria-hidden
                  >
                    {exp.duration.split(" ")[1]}
                  </div>

                  <div
                    className={`ml-12 w-full md:ml-0 md:w-[calc(50%-3rem)] ${
                      left ? "md:mr-auto" : "md:ml-auto"
                    }`}
                  >
                    <SpotlightCard className="exp-card p-6 sm:p-8">
                      <span className="inline-block rounded-full border border-brand/30 bg-brand/10 px-3 py-1 text-xs font-medium text-brand">
                        {exp.duration}
                      </span>
                      <h3 className="mt-5 font-display text-2xl font-bold text-white">
                        {exp.role}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-white/50">
                        @ {exp.company}
                      </p>
                      <p className="mt-4 text-sm leading-relaxed text-white/70">
                        {exp.description}
                      </p>
                      <ul className="mt-5 space-y-3">
                        {exp.highlights.map((h) => (
                          <li
                            key={h}
                            className="exp-bullet flex items-start gap-3 text-sm leading-relaxed text-white/55"
                          >
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r from-brand to-brand-2" />
                            {h}
                          </li>
                        ))}
                      </ul>
                    </SpotlightCard>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
