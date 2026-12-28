import { useRef } from "react";
import { FaGithub } from "react-icons/fa6";
import { FiArrowUpRight } from "react-icons/fi";
import photo1 from "../assets/photo1.png";
import img1 from "../assets/img1.png";
import faultLineDesktop from "../assets/faultline-desktop.png";
import faultLineMobile from "../assets/faultline-mobile.png";
import resumeLabDesktop from "../assets/resumelab-desktop.png";
import resumeLabMobile from "../assets/resumelab-mobile.png";
import SectionHeading from "../components/SectionHeading";
import Magnet from "../components/reactbits/Magnet";
import { gsap, useGSAP, prefersReducedMotion } from "../lib/gsap";

type Project = {
  name: string;
  tagline: string;
  category: string;
  description: string;
  desktopImage: string;
  mobileImage: string;
  tech: string[];
  highlights: string[];
  github: string;
  demo: string;
  isLive: boolean;
  accent: string;
};

const projects: Project[] = [
  {
    name: "FaultLine",
    tagline: "Real-Time API Monitoring & Incident Response Platform",
    category: "API Monitoring · DevOps",
    description:
      "Monitors API health with scheduled HTTP and HTTPS checks, tracks uptime and response times, and helps teams manage incidents from detection through resolution.",
    desktopImage: faultLineDesktop,
    mobileImage: faultLineMobile,
    tech: [
      "React",
      "TypeScript",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Redis",
      "BullMQ",
      "Socket.IO",
      "Docker",
      "Nginx",
      "GitHub Actions",
      "AWS EC2",
    ],
    highlights: [
      "Dedicated BullMQ workers run scheduled health checks, with Redis locks to prevent overlapping probes",
      "Configurable failure and recovery thresholds, incident timelines, and retryable email, Slack, and webhook alerts",
      "Redis Pub/Sub and Socket.IO stream check and incident updates to workspace dashboards",
    ],
    github: "https://github.com/chaten99/FaultLine",
    demo: "https://faultline.chaten.in",
    isLive: true,
    accent: "#00bf8f",
  },
  {
    name: "ResumeLab",
    tagline: "AI Resume Analyzer & Builder",
    category: "AI · SaaS",
    description:
      "An AI-powered SaaS platform that analyzes resumes for ATS compatibility and builds polished resumes from an uploaded video, powered by Gemini AI on a MERN + AWS stack.",
    desktopImage: resumeLabDesktop,
    mobileImage: resumeLabMobile,
    tech: [
      "React",
      "TypeScript",
      "Node.js",
      "Express.js",
      "MongoDB",
      "AWS S3",
      "Gemini AI",
      "Redis",
      "BullMQ",
      "Socket.IO",
      "Stripe",
      "Tailwind CSS",
    ],
    highlights: [
      "Create a complete resume just by uploading a video",
      "AI-driven ATS scoring, job-match analysis, and bullet point enhancement",
      "Video uploads stored on AWS S3 with background transcription via BullMQ & Redis",
      "Real-time job progress updates with Socket.IO",
      "Credit-based billing with Stripe, JWT auth, and an admin dashboard",
    ],
    github: "https://github.com/chaten99/ResumeLab",
    demo: "https://resume-lab.chaten.in",
    isLive: true,
    accent: "#1cd8d2",
  },
  {
    name: "QuickTalk",
    tagline: "Real-Time Chat Application",
    category: "Real-time · MERN",
    description:
      "A full-stack real-time messaging platform built with the MERN stack, featuring secure authentication, live user presence tracking, and seamless communication.",
    desktopImage: img1,
    mobileImage: photo1,
    tech: [
      "React",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Socket.IO",
      "Redis",
      "JWT",
      "OAuth 2.0",
      "Tailwind CSS",
    ],
    highlights: [
      "Real-time messaging with Socket.IO",
      "OTP, JWT, and OAuth-based authentication",
      "Live online/offline user presence",
      "Redis-powered session management",
      "Responsive and intuitive chat interface",
    ],
    github: "https://github.com/chaten99/Quick-Talk-A-Chat-App",
    demo: "",
    isLive: false,
    accent: "#8b7cf6",
  },
];

const STACK_MEDIA = "(min-width: 1024px) and (min-height: 700px)";

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const num = String(index + 1).padStart(2, "0");
  const link = project.isLive ? project.demo : project.github;

  return (
    <article
      className="project-card [@media(min-width:1024px)_and_(min-height:700px)]:sticky"
      style={{ top: `calc(11vh + ${index * 26}px)` }}
    >
      <div
        className="project-inner relative origin-top overflow-hidden rounded-[2rem] border border-white/10 bg-[#0b0b10] shadow-2xl shadow-black/60 will-change-transform"
        style={{ ["--accent" as string]: project.accent }}
      >
        <div
          className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full opacity-25 blur-[120px]"
          style={{ background: project.accent }}
        />
        <div className="project-dim pointer-events-none absolute inset-0 z-20 bg-black opacity-0" />

        <div className="relative grid grid-cols-1 lg:min-h-[min(78vh,760px)] lg:grid-cols-12">
          {/* Copy */}
          <div className="order-2 flex flex-col p-6 sm:p-8 lg:order-1 lg:col-span-5 lg:p-10">
            <div className="flex items-center justify-between text-xs uppercase tracking-[0.25em] text-white/40">
              <span>{project.category}</span>
              <span className="font-display text-sm font-bold" style={{ color: project.accent }}>
                {num} / {String(projects.length).padStart(2, "0")}
              </span>
            </div>

            <h3 className="mt-6 whitespace-nowrap font-display text-4xl font-bold leading-none tracking-tight text-white sm:text-5xl lg:text-[2.6rem] xl:text-5xl">
              {project.name}
            </h3>
            <p className="mt-2 font-display text-lg font-medium" style={{ color: project.accent }}>
              {project.tagline}
            </p>

            <p className="mt-5 text-sm leading-relaxed text-white/60 sm:text-base">
              {project.description}
            </p>

            <ul className="mt-5 space-y-2">
              {project.highlights.map((h, i) => (
                <li
                  key={h}
                  className={`flex items-start gap-3 text-sm text-white/70 ${
                    i >= 3 ? "[@media(min-width:1024px)_and_(max-height:880px)]:hidden" : ""
                  }`}
                >
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                    style={{ background: project.accent }}
                  />
                  {h}
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-wrap gap-1.5">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[11px] font-medium text-white/70"
                >
                  {t}
                </span>
              ))}
            </div>

            <div className="mt-auto flex flex-wrap gap-3 pt-8">
              <Magnet padding={24} strength={4}>
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View ${project.name} on GitHub`}
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:border-white/40"
                >
                  <FaGithub /> Source
                </a>
              </Magnet>
              {project.isLive ? (
                <Magnet padding={24} strength={4}>
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open ${project.name} live demo`}
                    className="group inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-black"
                    style={{ background: project.accent }}
                  >
                    Live Demo
                    <FiArrowUpRight className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </a>
                </Magnet>
              ) : (
                <span className="inline-flex cursor-not-allowed select-none items-center gap-2 rounded-full border border-white/5 bg-white/[0.03] px-5 py-2.5 text-sm font-semibold text-white/30">
                  Coming Soon
                </span>
              )}
            </div>
          </div>

          {/* Preview */}
          <a
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor={project.isLive ? "Visit" : "Code"}
            aria-label={`${project.name} preview`}
            className="group order-1 block p-3 sm:p-4 lg:order-2 lg:col-span-7 lg:p-5 lg:pl-0"
          >
            <div className="relative h-full overflow-hidden rounded-[1.4rem] border border-white/10 bg-black">
              <div className="flex items-center gap-1.5 border-b border-white/10 bg-white/[0.03] px-4 py-3">
                <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                <span className="ml-3 truncate rounded-md bg-white/5 px-3 py-0.5 text-[11px] text-white/40">
                  {project.isLive ? project.demo.replace(/^https?:\/\//, "") : "github.com/chaten99"}
                </span>
              </div>
              <div className="relative aspect-[16/10] overflow-hidden lg:absolute lg:inset-x-0 lg:bottom-0 lg:top-[45px] lg:aspect-auto">
                <picture className="block h-full w-full">
                  <source media="(max-width: 767px)" srcSet={project.mobileImage} />
                  <img
                    src={project.desktopImage}
                    alt={`${project.name} preview`}
                    loading={index === 0 ? "eager" : "lazy"}
                    className="project-img h-[116%] w-full object-cover object-top transition-[filter] duration-700 group-hover:brightness-110"
                  />
                </picture>
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
              </div>
            </div>
          </a>
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  const rootRef = useRef<HTMLElement | null>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const cards = gsap.utils.toArray<HTMLElement>(".project-card");

      cards.forEach((card) => {
        gsap.fromTo(
          card.querySelector(".project-img"),
          { yPercent: -10 },
          {
            yPercent: 0,
            ease: "none",
            scrollTrigger: { trigger: card, start: "top bottom", end: "bottom top", scrub: true },
          },
        );
      });

      const mm = gsap.matchMedia();

      // Desktop: sticky stack — earlier cards recede as the next one slides over.
      mm.add(STACK_MEDIA, () => {
        cards.forEach((card, i) => {
          const next = cards[i + 1];
          if (!next) return;
          const depth = cards.length - 1 - i;
          gsap.to(card.querySelector(".project-inner"), {
            scale: 1 - depth * 0.05,
            rotationX: 4,
            transformPerspective: 1400,
            ease: "none",
            scrollTrigger: { trigger: next, start: "top bottom", end: "top 15%", scrub: true },
          });
          gsap.to(card.querySelector(".project-dim"), {
            opacity: 0.55,
            ease: "none",
            scrollTrigger: { trigger: next, start: "top bottom", end: "top 15%", scrub: true },
          });
        });
      });

      // Smaller screens: simple rise-in.
      mm.add(`not all and ${STACK_MEDIA}`, () => {
        cards.forEach((card) => {
          gsap.from(card, {
            y: 80,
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
      id="projects"
      ref={rootRef}
      className="relative overflow-x-clip bg-ink py-28 text-white md:py-40"
    >
      <div className="pointer-events-none absolute left-1/4 top-0 h-[500px] w-[500px] rounded-full bg-brand-3 opacity-30 blur-[180px]" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 md:px-10">
        <div className="mb-16 flex flex-col justify-between gap-8 md:mb-24 md:flex-row md:items-end">
          <SectionHeading index="03" eyebrow="Selected Work" title="Projects" />
          <p className="max-w-sm text-white/50 md:text-right">
            Full-stack applications built with performance, usability, and
            polished interfaces in mind.
          </p>
        </div>

        <div className="flex flex-col gap-10 [@media(min-width:1024px)_and_(min-height:700px)]:gap-[16vh]">
          {projects.map((project, index) => (
            <ProjectCard key={project.name} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
