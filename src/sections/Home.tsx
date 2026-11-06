import { useRef } from "react";
import { FaXTwitter, FaGithub, FaLinkedin } from "react-icons/fa6";
import { FiArrowDownRight, FiDownload } from "react-icons/fi";
import avator from "../assets/avator.png";
import Aurora from "../components/reactbits/Aurora";
import Magnet from "../components/reactbits/Magnet";
import {
  gsap,
  SplitText,
  useGSAP,
  isFinePointer,
  prefersReducedMotion,
} from "../lib/gsap";

const socials = [
  { Icon: FaXTwitter, label: "X", href: "https://x.com/chaten_toor" },
  { Icon: FaLinkedin, label: "LinkedIn", href: "https://www.linkedin.com/in/chaten" },
  { Icon: FaGithub, label: "GitHub", href: "https://github.com/chaten99" },
];

const roles = ["Web Developer", "Software Engineer", "Tech Enthusiast"];

export default function Home({ ready }: { ready: boolean }) {
  const rootRef = useRef<HTMLElement | null>(null);

  // Hidden until the preloader lifts, then a single choreographed entrance.
  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const name = SplitText.create(".hero-name", { type: "chars", mask: "chars" });

      if (!ready) {
        gsap.set(name.chars, { yPercent: 120 });
        gsap.set(".hero-fade", { y: 40, opacity: 0 });
        gsap.set(".hero-avatar", { yPercent: 18, opacity: 0, scale: 0.92 });
        gsap.set(".hero-line", { scaleX: 0 });
        return () => name.revert();
      }

      const tl = gsap.timeline({ delay: 0.15 });
      tl.from(name.chars, {
        yPercent: 120,
        duration: 1.4,
        stagger: 0.06,
        ease: "expo.out",
      })
        .from(
          ".hero-avatar",
          { yPercent: 18, opacity: 0, scale: 0.92, duration: 1.6, ease: "expo.out" },
          0.1,
        )
        .from(".hero-line", { scaleX: 0, duration: 1.2, ease: "expo.inOut" }, 0.3)
        .from(
          ".hero-fade",
          { y: 40, opacity: 0, duration: 1, stagger: 0.08, ease: "power3.out" },
          0.45,
        );

      // Rolling job titles.
      const roleTl = gsap.timeline({ repeat: -1, delay: 1.6 });
      roles.forEach((_, i) => {
        roleTl.to(".hero-roles", {
          yPercent: (-100 * (i + 1)) / (roles.length + 1),
          duration: 0.8,
          ease: "expo.inOut",
          delay: 1.6,
        });
      });
      roleTl.set(".hero-roles", { yPercent: 0 });

      return () => name.revert();
    },
    { scope: rootRef, dependencies: [ready], revertOnUpdate: true },
  );

  // Scroll-out parallax + mouse parallax.
  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const st = { trigger: rootRef.current, start: "top top", end: "bottom top", scrub: true };

      gsap.to(".hero-content", { yPercent: -35, opacity: 0, ease: "none", scrollTrigger: st });
      gsap.to(".hero-avatar-wrap", { yPercent: 22, scale: 1.08, ease: "none", scrollTrigger: st });
      gsap.to(".hero-aurora", { opacity: 0, yPercent: -20, ease: "none", scrollTrigger: st });
      gsap.to(".hero-big", { xPercent: -18, ease: "none", scrollTrigger: st });

      if (!isFinePointer()) return;
      const ax = gsap.quickTo(".hero-avatar-mouse", "x", { duration: 1.2, ease: "power3" });
      const ay = gsap.quickTo(".hero-avatar-mouse", "y", { duration: 1.2, ease: "power3" });
      const gx = gsap.quickTo(".hero-glow", "x", { duration: 2, ease: "power3" });
      const gy = gsap.quickTo(".hero-glow", "y", { duration: 2, ease: "power3" });
      const onMove = (e: MouseEvent) => {
        const px = e.clientX / window.innerWidth - 0.5;
        const py = e.clientY / window.innerHeight - 0.5;
        ax(px * -28);
        ay(py * -18);
        gx(px * 60);
        gy(py * 40);
      };
      window.addEventListener("mousemove", onMove, { passive: true });
      return () => window.removeEventListener("mousemove", onMove);
    },
    { scope: rootRef },
  );

  return (
    <section
      id="home"
      ref={rootRef}
      className="relative h-svh min-h-[640px] w-full overflow-hidden bg-ink"
    >
      <div className="hero-aurora pointer-events-none absolute inset-x-0 top-0 h-[75%] opacity-90">
        <Aurora amplitude={1.1} blend={0.55} speed={0.5} />
      </div>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-ink to-transparent" />

      {/* Oversized outline word drifting behind everything */}
      <div className="hero-big pointer-events-none absolute bottom-[8%] left-0 select-none whitespace-nowrap font-display text-[22vw] font-extrabold uppercase leading-none text-outline opacity-40 lg:text-[16vw]">
        Full Stack · Developer
      </div>

      <div className="relative z-10 mx-auto grid h-full w-full max-w-7xl grid-cols-1 px-5 md:px-10 lg:grid-cols-12">
        <div className="hero-content flex h-full flex-col justify-center pt-16 lg:col-span-7">
          <div className="hero-fade mb-6 inline-flex w-fit items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-medium text-white/80 backdrop-blur-md">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-2 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-2" />
            </span>
            Open to opportunities
          </div>

          <p className="hero-fade mb-2 font-display text-lg font-medium text-white/70 sm:text-xl">
            Hello, I'm
          </p>

          <h1
            className="hero-name whitespace-nowrap font-display text-[12.5vw] font-extrabold uppercase leading-[0.9] tracking-tighter text-white sm:text-[11vw] lg:text-[7vw] xl:text-[6.4rem]"
            aria-label="Chaten"
          >
            Chaten
          </h1>

          <div className="hero-line mt-5 h-px w-full max-w-xl origin-left bg-gradient-to-r from-brand via-brand-2 to-transparent" />

          <div className="hero-fade mt-5 flex items-center gap-3 font-display text-xl font-semibold text-white sm:text-2xl md:text-3xl">
            <span className="text-white/50">I'm a</span>
            <span className="relative block h-[1.25em] overflow-hidden">
              <span className="hero-roles block">
                {[...roles, roles[0]].map((r, i) => (
                  <span key={i} className="block h-[1.25em] text-gradient-brand">
                    {r}
                  </span>
                ))}
              </span>
            </span>
          </div>

          <p className="hero-fade mt-5 max-w-xl text-base leading-relaxed text-white/60 sm:text-lg">
            I turn complex ideas into seamless, high-impact web experiences —
            building modern, scalable, and lightning-fast applications that
            leave a lasting impression.
          </p>

          <div className="hero-fade mt-9 flex flex-wrap items-center gap-4">
            <Magnet padding={40} strength={3.5}>
              <a
                href="#projects"
                data-cursor="View"
                className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-brand to-brand-2 px-7 py-3.5 font-semibold text-black"
              >
                <span className="relative z-10">View My Work</span>
                <FiArrowDownRight className="relative z-10 transition-transform duration-300 group-hover:rotate-[-45deg]" />
                <span className="absolute inset-0 translate-y-full bg-white transition-transform duration-500 ease-out group-hover:translate-y-0" />
              </a>
            </Magnet>
            <Magnet padding={40} strength={3.5}>
              <a
                href="/Resume.pdf"
                download
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-7 py-3.5 font-semibold text-white backdrop-blur-md transition-colors hover:border-white/50 hover:bg-white/10"
              >
                My Resume
                <FiDownload />
              </a>
            </Magnet>
          </div>

          <div className="hero-fade mt-9 flex items-center gap-6 text-2xl text-white/50">
            {socials.map(({ Icon, label, href }) => (
              <Magnet key={label} padding={20} strength={2.5}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="block transition-colors duration-300 hover:text-brand"
                >
                  <Icon />
                </a>
              </Magnet>
            ))}
          </div>
        </div>

        <div className="hero-avatar-wrap relative hidden lg:col-span-5 lg:block">
          <div
            className="hero-glow absolute right-[8%] top-1/2 h-[62vh] w-[26vw] -translate-y-1/2 rounded-full opacity-40 blur-[60px]"
            style={{
              background: "conic-gradient(from 0deg, #1cd8d2, #00bf8f, #302b63, #1cd8d2)",
            }}
          />
          <div className="hero-avatar-mouse absolute inset-0">
            <img
              src={avator}
              alt="Chaten"
              className="hero-avatar pointer-events-none absolute bottom-0 right-[-6%] max-h-[88vh] w-[min(42vw,720px)] select-none object-contain object-bottom"
            />
          </div>
        </div>
      </div>

      <div className="hero-fade absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-[10px] uppercase tracking-[0.35em] text-white/50">
        Scroll
        <span className="relative block h-10 w-px overflow-hidden bg-white/15">
          <span className="absolute inset-x-0 top-0 h-1/2 animate-[scrollcue_1.8s_ease-in-out_infinite] bg-brand" />
        </span>
      </div>
    </section>
  );
}
