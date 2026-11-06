import ScrollVelocity from "../components/reactbits/ScrollVelocity";

/** Scroll-reactive band of oversized type between sections. */
export default function Marquee() {
  return (
    <section aria-hidden className="relative overflow-hidden bg-ink py-10 md:py-16">
      <div className="-rotate-2 border-y border-white/10 bg-gradient-to-r from-brand via-brand-2 to-brand py-4 text-black">
        <ScrollVelocity
          texts={["Full Stack Developer"]}
          velocity={70}
          rowClassName="font-display text-4xl font-extrabold uppercase md:text-6xl"
          separator={<span className="mx-6 md:mx-10">✦</span>}
        />
      </div>
      <div className="mt-2 rotate-1 py-3">
        <ScrollVelocity
          texts={["Problem Solver — Performance — Clean Code"]}
          velocity={-50}
          rowClassName="font-display text-4xl font-extrabold uppercase text-outline md:text-6xl"
          separator={<span className="mx-6 text-brand md:mx-10">✦</span>}
        />
      </div>
    </section>
  );
}
