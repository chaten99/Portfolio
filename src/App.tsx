import { useCallback, useEffect, useState } from "react";
import { SmoothScroll } from "./lib/lenis";
import { useLenis } from "./lib/lenis-context";
import { ScrollTrigger } from "./lib/gsap";
import Preloader from "./components/Preloader";
import Cursor from "./components/Cursor";
import ScrollProgress from "./components/ScrollProgress";
import Navbar from "./components/Navbar";
import MusicPlayer from "./components/MusicPlayer";
import ClickSpark from "./components/reactbits/ClickSpark";
import Home from "./sections/Home";
import Marquee from "./sections/Marquee";
import About from "./sections/About";
import Skills from "./sections/Skills";
import Projects from "./sections/Projects";
import Experience from "./sections/Experience";
import Education from "./sections/Education";
import Achievements from "./sections/Achievements";
// import Testimonials from "./sections/Testimonials";
import Contact from "./sections/Contact";
import Footer from "./sections/Footer";

function Site() {
  const [ready, setReady] = useState(false);
  const reveal = useCallback(() => setReady(true), []);
  const lenis = useLenis();

  // Hold scroll while the preloader is up.
  useEffect(() => {
    if (!lenis) return;
    if (ready) lenis.start();
    else {
      lenis.scrollTo(0, { immediate: true, force: true });
      lenis.stop();
    }
  }, [lenis, ready]);

  useEffect(() => {
    document.documentElement.style.overflow = ready ? "" : "hidden";
  }, [ready]);

  // Layout settles once fonts/images are in; re-measure every trigger.
  useEffect(() => {
    const refresh = () => ScrollTrigger.refresh();
    document.fonts?.ready.then(refresh);
    window.addEventListener("load", refresh);
    if (ready) requestAnimationFrame(refresh);
    return () => window.removeEventListener("load", refresh);
  }, [ready]);

  return (
    <>
      <Preloader onFinish={reveal} />
      <ScrollProgress />
      <Cursor />
      <ClickSpark />
      <Navbar ready={ready} />

      <main className="relative bg-ink text-white">
        <Home ready={ready} />
        <Marquee />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Education />
        <Achievements />
        {/* <Testimonials /> */}
        <Contact />
      </main>
      <Footer />

      <MusicPlayer />
      <div aria-hidden className="grain pointer-events-none fixed inset-0 z-[9997] opacity-[0.045]" />
    </>
  );
}

export default function App() {
  return (
    <SmoothScroll>
      <Site />
    </SmoothScroll>
  );
}
