import { useRef } from "react";
import { FaXTwitter, FaGithub, FaLinkedin } from "react-icons/fa6";
import { FiArrowUp } from "react-icons/fi";
import Magnet from "../components/reactbits/Magnet";
import { MUSIC_CREDIT } from "../data/playlist";
import { gsap, SplitText, useGSAP, prefersReducedMotion } from "../lib/gsap";
import { scrollToTarget, useLenis } from "../lib/lenis-context";

const socials = [
  { Icon: FaXTwitter, label: "X", href: "https://x.com/chaten_toor" },
  { Icon: FaLinkedin, label: "LinkedIn", href: "https://www.linkedin.com/in/chaten" },
  { Icon: FaGithub, label: "GitHub", href: "https://github.com/chaten99" },
];

const nav = ["About", "Skills", "Projects", "Experience", "Contact"];

export default function Footer() {
  const rootRef = useRef<HTMLElement | null>(null);
  const lenis = useLenis();

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const split = SplitText.create(".footer-name", {
        type: "chars",
        mask: "chars",
        charsClass: "footer-char",
      });
      gsap.from(split.chars, {
        yPercent: 110,
        duration: 1.2,
        stagger: 0.06,
        ease: "expo.out",
        scrollTrigger: { trigger: ".footer-name", start: "top 95%", once: true },
      });
      gsap.from(".footer-fade", {
        y: 30,
        opacity: 0,
        duration: 0.8,
        stagger: 0.08,
        scrollTrigger: { trigger: rootRef.current, start: "top 85%", once: true },
      });
      return () => split.revert();
    },
    { scope: rootRef },
  );

  return (
    <footer ref={rootRef} className="relative overflow-hidden border-t border-white/10 bg-ink text-white">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(55%_60%_at_70%_100%,rgba(28,216,210,0.18),transparent_70%)]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(50%_55%_at_20%_100%,rgba(48,43,99,0.6),transparent_70%)]" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pt-20 md:px-10">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
          <div className="footer-fade">
            <p className="text-xs uppercase tracking-[0.3em] text-white/40">Menu</p>
            <ul className="mt-4 space-y-2">
              {nav.map((n) => (
                <li key={n}>
                  <a href={`#${n.toLowerCase()}`} className="text-white/70 transition-colors hover:text-brand">
                    {n}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="footer-fade">
            <p className="text-xs uppercase tracking-[0.3em] text-white/40">Socials</p>
            <div className="mt-4 flex gap-5 text-2xl">
              {socials.map(({ Icon, label, href }) => (
                <Magnet key={label} padding={20} strength={2.5}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="block text-white/60 transition-colors hover:text-brand"
                  >
                    <Icon />
                  </a>
                </Magnet>
              ))}
            </div>
            <p className="mt-6 max-w-xs italic text-white/50">
              “Success is when preparation meets opportunity.”
            </p>
          </div>
          <div className="footer-fade flex md:justify-end">
            <Magnet padding={40} strength={3}>
              <button
                onClick={() => scrollToTarget(lenis, 0)}
                aria-label="Back to top"
                className="group flex h-24 w-24 flex-col items-center justify-center gap-1 rounded-full border border-white/15 text-xs uppercase tracking-[0.2em] text-white/70 transition-colors hover:border-brand hover:text-brand"
              >
                <FiArrowUp className="text-xl transition-transform duration-300 group-hover:-translate-y-1" />
                Top
              </button>
            </Magnet>
          </div>
        </div>

        <h2
          className="footer-name mt-16 select-none whitespace-nowrap text-center font-display text-[min(11vw,9.25rem)] font-extrabold uppercase leading-[0.85] tracking-tighter"
          aria-label="Chaten"
        >
          Chaten
        </h2>

        <div className="footer-fade flex flex-col items-center justify-between gap-2 border-t border-white/10 py-6 text-xs text-white/40 md:flex-row">
          <p>&copy; {new Date().getFullYear()} Chaten. All rights reserved.</p>
          <p>Designed &amp; built with React, GSAP &amp; Lenis</p>
        </div>
        <p className="pb-6 text-center text-[10px] leading-relaxed text-white/30">
          {MUSIC_CREDIT}{" "}
          <a
            href="https://creativecommons.org/licenses/by/4.0/"
            target="_blank"
            rel="noopener noreferrer"
            className="underline-offset-2 hover:text-white/60 hover:underline"
          >
            (license)
          </a>
        </p>
      </div>
    </footer>
  );
}
