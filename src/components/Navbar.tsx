import { useEffect, useRef, useState } from "react";
import OverlayMenu from "./OverlayMenu";
import Logo from "../assets/Logo.png";
import Magnet from "./reactbits/Magnet";
import { gsap, useGSAP } from "../lib/gsap";

export default function Navbar({ ready }: { ready: boolean }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef<HTMLElement | null>(null);
  const lastY = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      setHidden(y > lastY.current && y > window.innerHeight * 0.6);
      lastY.current = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useGSAP(
    () => {
      if (!ready) {
        gsap.set(".nav-item", { yPercent: -150, opacity: 0 });
        return;
      }
      gsap.to(".nav-item", {
        yPercent: 0,
        opacity: 1,
        duration: 1,
        stagger: 0.08,
        delay: 0.6,
        ease: "power4.out",
      });
    },
    { scope: navRef, dependencies: [ready] },
  );

  return (
    <>
      <nav
        ref={navRef}
        className={`fixed left-0 top-0 z-50 w-full transition-transform duration-500 ease-out ${
          hidden && !menuOpen ? "-translate-y-full" : "translate-y-0"
        }`}
      >
        <div
          className={`mx-auto flex items-center justify-between px-5 py-4 transition-all duration-500 md:px-10 ${
            scrolled ? "bg-ink/60 backdrop-blur-xl" : ""
          }`}
        >
          <a href="#home" className="nav-item flex items-center gap-2" aria-label="Back to top">
            <img src={Logo} alt="" className="pointer-events-none h-10 w-10 select-none md:h-11 md:w-11" />
            <span className="hidden font-display text-2xl font-bold tracking-tight text-white sm:block">
              Chaten
            </span>
          </a>

          <div className="nav-item lg:absolute lg:left-1/2 lg:-translate-x-1/2">
            <Magnet padding={30} strength={4}>
              <button
                onClick={() => setMenuOpen(true)}
                aria-label="Open menu"
                className="group flex items-center gap-3 rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-medium uppercase tracking-[0.2em] text-white backdrop-blur-md transition-colors hover:border-brand/60"
              >
                <span className="flex flex-col gap-[5px]">
                  <span className="block h-px w-5 bg-white transition-all group-hover:w-3" />
                  <span className="block h-px w-5 bg-white" />
                </span>
                Menu
              </button>
            </Magnet>
          </div>

          <div className="nav-item hidden lg:block">
            <Magnet padding={30} strength={4}>
              <a
                href="#contact"
                className="group relative inline-flex overflow-hidden rounded-full bg-white px-6 py-2.5 text-sm font-semibold text-black"
              >
                <span className="relative z-10">Reach Out</span>
                <span className="absolute inset-0 translate-y-full rounded-full bg-linear-to-r from-brand to-brand-2 transition-transform duration-500 ease-out group-hover:translate-y-0" />
              </a>
            </Magnet>
          </div>
        </div>
      </nav>
      <OverlayMenu isOpen={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}
