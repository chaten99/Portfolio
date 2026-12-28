import { useEffect, useRef } from "react";
import { FiX } from "react-icons/fi";
import { FaXTwitter, FaGithub, FaLinkedin } from "react-icons/fa6";
import { gsap, useGSAP } from "../lib/gsap";
import { useLenis } from "../lib/lenis-context";

const links = [
  "Home",
  "About",
  "Skills",
  "Projects",
  "Experience",
  "Education",
  "Achievements",
  // "Testimonials",
  "Contact",
];

const socials = [
  { Icon: FaXTwitter, label: "X", href: "https://x.com/chaten_toor" },
  { Icon: FaLinkedin, label: "LinkedIn", href: "https://www.linkedin.com/in/chaten" },
  { Icon: FaGithub, label: "GitHub", href: "https://github.com/chaten99" },
];

export default function OverlayMenu({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const tl = useRef<gsap.core.Timeline | null>(null);
  const lenis = useLenis();

  useGSAP(
    () => {
      tl.current = gsap
        .timeline({ paused: true })
        .set(rootRef.current, { visibility: "visible" })
        .fromTo(
          ".menu-bg",
          { clipPath: "circle(0% at 50% 4%)" },
          { clipPath: "circle(150% at 50% 4%)", duration: 0.9, ease: "power3.inOut" },
        )
        .fromTo(
          ".menu-link",
          { yPercent: 120 },
          { yPercent: 0, duration: 0.8, stagger: 0.045, ease: "power4.out" },
          "-=0.45",
        )
        .fromTo(
          ".menu-fade",
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.6, stagger: 0.05 },
          "-=0.6",
        );
    },
    { scope: rootRef },
  );

  useEffect(() => {
    if (!tl.current) return;
    if (isOpen) {
      lenis?.stop();
      tl.current.timeScale(1).play();
    } else {
      lenis?.start();
      tl.current.timeScale(1.6).reverse();
    }
  }, [isOpen, lenis]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, onClose]);

  return (
    <div
      ref={rootRef}
      className="invisible fixed inset-0 z-[70] overflow-hidden"
      role="dialog"
      aria-modal="true"
      aria-hidden={!isOpen}
    >
      <div className="menu-bg absolute inset-0 overflow-hidden bg-ink/95 backdrop-blur-2xl">
        <div className="absolute -left-40 top-1/3 h-[500px] w-[500px] rounded-full bg-brand-3 opacity-40 blur-[160px]" />
        <div className="absolute -right-40 bottom-0 h-[400px] w-[400px] rounded-full bg-brand-2 opacity-20 blur-[160px]" />
      </div>

      <button
        onClick={onClose}
        className="menu-fade absolute right-6 top-6 z-10 flex h-12 w-12 items-center justify-center rounded-full border border-white/15 text-2xl text-white transition-colors hover:border-brand hover:text-brand"
        aria-label="Close menu"
      >
        <FiX />
      </button>

      <div className="relative flex h-full flex-col justify-center px-6 md:px-16 lg:px-24">
        <ul className="flex flex-col">
          {links.map((item, i) => (
            <li key={item} className="overflow-hidden">
              <a
                href={`#${item.toLowerCase()}`}
                onClick={onClose}
                className="menu-link group flex items-baseline gap-4 py-0.5 font-display text-4xl font-bold uppercase leading-[1.05] text-white/90 transition-colors duration-300 hover:text-brand sm:text-5xl md:text-6xl"
              >
                <span className="text-xs font-medium text-white/30 md:text-sm">
                  0{i + 1}
                </span>
                <span className="transition-transform duration-500 ease-out group-hover:translate-x-4">
                  {item}
                </span>
              </a>
            </li>
          ))}
        </ul>

        <div className="mt-10 flex flex-wrap items-center gap-6">
          {socials.map(({ Icon, label, href }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="menu-fade text-2xl text-white/60 transition-colors hover:text-brand"
            >
              <Icon />
            </a>
          ))}
          <a
            href="/Resume.pdf"
            download
            className="menu-fade ml-auto text-sm uppercase tracking-[0.25em] text-white/60 underline-offset-4 hover:text-white hover:underline"
          >
            Download Resume
          </a>
        </div>
      </div>
    </div>
  );
}
