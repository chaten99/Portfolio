import { useRef, type JSX } from "react";
import { DiJavascript, DiNodejsSmall } from "react-icons/di";
import { FaGitAlt, FaGithub, FaReact, FaAws, FaDocker, FaLinux, FaHtml5, FaCss3Alt } from "react-icons/fa6";
import {
  SiExpress,
  SiMongodb,
  SiTailwindcss,
  SiTypescript,
  SiRedis,
  SiSocketdotio,
  SiPostgresql,
  SiAntdesign,
  SiShadcnui,
  SiPostman,
  SiC,
} from "react-icons/si";
import { TbBrandCpp, TbStack2 } from "react-icons/tb";
import { GiBearFace } from "react-icons/gi";
import SectionHeading from "../components/SectionHeading";
import { VelocityRow } from "../components/reactbits/ScrollVelocity";
import SpotlightCard from "../components/reactbits/SpotlightCard";
import { gsap, useGSAP, prefersReducedMotion } from "../lib/gsap";

type Skill = { icon: JSX.Element; name: string };

const frontend: Skill[] = [
  { icon: <FaReact />, name: "React" },
  { icon: <SiTypescript />, name: "TypeScript" },
  { icon: <DiJavascript />, name: "JavaScript" },
  { icon: <TbBrandCpp />, name: "C++" },
  { icon: <SiC />, name: "C" },
  { icon: <SiTailwindcss />, name: "Tailwind CSS" },
  { icon: <SiAntdesign />, name: "Ant Design" },
  { icon: <SiShadcnui />, name: "ShadCN UI" },
  { icon: <GiBearFace />, name: "Zustand" },
  { icon: <FaHtml5 />, name: "HTML5" },
  { icon: <FaCss3Alt />, name: "CSS3" },
];

const backend: Skill[] = [
  { icon: <DiNodejsSmall />, name: "Node.js" },
  { icon: <SiExpress />, name: "Express" },
  { icon: <SiSocketdotio />, name: "Socket.IO" },
  { icon: <TbStack2 />, name: "BullMQ" },
  { icon: <SiMongodb />, name: "MongoDB" },
  { icon: <SiPostgresql />, name: "PostgreSQL" },
  { icon: <SiRedis />, name: "Redis" },
  { icon: <FaAws />, name: "AWS S3" },
  { icon: <FaDocker />, name: "Docker" },
  { icon: <SiPostman />, name: "Postman" },
  { icon: <FaLinux />, name: "Linux" },
  { icon: <FaGitAlt />, name: "Git" },
  { icon: <FaGithub />, name: "GitHub" },
];

const groups = [
  {
    title: "Frontend",
    text: "Reusable React components with custom hooks, Tailwind CSS, Ant Design, ShadCN UI and Zustand.",
  },
  {
    title: "Backend",
    text: "REST APIs, JWT & OAuth 2.0 auth, Socket.IO real-time systems and BullMQ background jobs.",
  },
  {
    title: "Data & Cloud",
    text: "MongoDB, PostgreSQL and Redis caching, with storage on AWS S3 and Docker for tooling.",
  },
];

function Chip({ s }: { s: Skill }) {
  return (
    <div className="mx-3 flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] px-6 py-4 backdrop-blur-md transition-colors duration-300 hover:border-brand/60 hover:bg-brand/10 md:mx-4 md:px-8 md:py-5">
      <span className="text-3xl text-brand md:text-4xl">{s.icon}</span>
      <span className="whitespace-nowrap font-display text-xl font-semibold text-white md:text-2xl">
        {s.name}
      </span>
    </div>
  );
}

export default function Skills() {
  const rootRef = useRef<HTMLElement | null>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.from(".skill-group", {
        y: 80,
        opacity: 0,
        duration: 1,
        stagger: 0.12,
        scrollTrigger: { trigger: ".skill-groups", start: "top 85%", once: true },
      });
    },
    { scope: rootRef },
  );

  return (
    <section
      id="skills"
      ref={rootRef}
      className="relative w-full overflow-hidden bg-ink py-28 text-white md:py-40"
    >
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[500px] w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-3 opacity-25 blur-[180px]" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 md:px-10">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionHeading index="02" eyebrow="Toolkit" title="My Skills" />
          <p className="max-w-sm text-white/50 md:text-right">
            Modern applications built with modern technologies. Scroll faster to
            speed up the belts below.
          </p>
        </div>
      </div>

      <div className="relative z-10 mt-16 space-y-5 md:mt-24 mask-fade-x">
        <VelocityRow baseVelocity={45} velocityFactor={1.4}>
          {frontend.map((s) => (
            <Chip key={s.name} s={s} />
          ))}
        </VelocityRow>
        <VelocityRow baseVelocity={-45} velocityFactor={1.4}>
          {backend.map((s) => (
            <Chip key={s.name} s={s} />
          ))}
        </VelocityRow>
      </div>

      <div className="skill-groups relative z-10 mx-auto mt-20 grid w-full max-w-7xl grid-cols-1 gap-5 px-5 md:grid-cols-3 md:px-10">
        {groups.map((g, i) => (
          <SpotlightCard key={g.title} className="skill-group p-8">
            <span className="font-display text-sm text-brand">0{i + 1}</span>
            <h3 className="mt-8 font-display text-2xl font-bold">{g.title}</h3>
            <p className="mt-3 text-white/55">{g.text}</p>
          </SpotlightCard>
        ))}
      </div>
    </section>
  );
}
