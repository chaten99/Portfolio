import m1 from "../assets/m1.png";
import m2 from "../assets/m2.png";
import w1 from "../assets/w1.png";
import w2 from "../assets/w2.png";
import { FaQuoteLeft } from "react-icons/fa6";
import SectionHeading from "../components/SectionHeading";

type Testimonial = {
  name: string;
  role: string;
  review: string;
  image: string;
};

const testimonials: Testimonial[] = [
  {
    name: "Mentor – CodeQuotient",
    role: "Full Stack Instructor",
    review:
      "Chaten is a highly dedicated BCA student with strong fundamentals in JavaScript and problem solving. His learning speed and consistency are impressive.",
    image: m1,
  },
  {
    name: "UI Review Team",
    role: "Design Feedback",
    review:
      "Chaten shows great potential in building modern web interfaces. His attention to detail and eagerness to improve stand out clearly.",
    image: w1,
  },
  {
    name: "Project Evaluator",
    role: "Academic Review",
    review:
      "For a second-year student, Chaten demonstrates excellent understanding of full-stack concepts and real-time application development.",
    image: m2,
  },
  {
    name: "Peer Collaboration",
    role: "Team Feedback",
    review:
      "Chaten is proactive, curious, and always ready to help teammates. He brings positive energy and strong technical growth mindset.",
    image: w2,
  },
];

function Card({ t }: { t: Testimonial }) {
  return (
    <figure className="mx-3 flex w-[320px] shrink-0 flex-col rounded-3xl border border-white/10 bg-white/[0.03] p-7 backdrop-blur-xl transition-colors duration-300 hover:border-brand/40 hover:bg-white/[0.06] sm:w-[400px] md:mx-4">
      <FaQuoteLeft className="text-2xl text-brand/70" />
      <blockquote className="mt-5 flex-1 text-base leading-relaxed text-white/75">
        {t.review}
      </blockquote>
      <figcaption className="mt-7 flex items-center gap-4 border-t border-white/10 pt-5">
        <img
          src={t.image}
          alt=""
          loading="lazy"
          className="h-12 w-12 rounded-full border border-white/20 object-cover"
        />
        <div>
          <p className="font-display font-semibold text-white">{t.name}</p>
          <p className="text-sm text-white/45">{t.role}</p>
        </div>
      </figcaption>
    </figure>
  );
}

function Row({ items, reverse }: { items: Testimonial[]; reverse?: boolean }) {
  // Two copies so the -50% loop is seamless.
  const loop = [...items, ...items];
  return (
    <div className="marquee overflow-hidden mask-fade-x">
      <div
        className={`marquee-track flex w-max py-2 ${reverse ? "marquee-reverse" : ""}`}
        style={{ ["--marquee-duration" as string]: "45s" }}
      >
        {loop.map((t, i) => (
          <div key={`${t.name}-${i}`} aria-hidden={i >= items.length}>
            <Card t={t} />
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Testimonials() {
  const doubled = [...testimonials, ...testimonials];
  return (
    <section
      id="testimonials"
      className="relative overflow-hidden bg-ink py-28 text-white md:py-40"
    >
      <div className="pointer-events-none absolute -left-40 top-1/4 h-[420px] w-[420px] rounded-full bg-brand-3 opacity-40 blur-[160px]" />

      <div className="relative z-10 mx-auto mb-16 w-full max-w-7xl px-5 md:mb-24 md:px-10">
        <SectionHeading index="07" eyebrow="Kind Words" title="What People Say" />
      </div>

      <div className="relative z-10 space-y-6">
        <Row items={doubled} />
        <Row items={[...doubled].reverse()} reverse />
      </div>
    </section>
  );
}
