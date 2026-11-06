import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaPlay, FaPause, FaBackwardStep, FaForwardStep } from "react-icons/fa6";
import { playlist } from "../data/playlist";

/**
 * Click to play / pause. Hover (or focus) to reveal previous / next —
 * each only shows when there is a song in that direction.
 */
export default function MusicPlayer() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const shouldAutoplay = useRef(false);
  const [playing, setPlaying] = useState(false);
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState(false);

  const track = playlist[index];
  const hasPrev = index > 0;
  const hasNext = index < playlist.length - 1;

  const togglePlay = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (playing) {
      audio.pause();
      setPlaying(false);
      return;
    }
    try {
      await audio.play();
      setPlaying(true);
    } catch {
      setPlaying(false);
    }
  };

  const go = (to: number) => {
    if (to < 0 || to >= playlist.length) return;
    shouldAutoplay.current = true;
    setIndex(to);
  };

  // New track: load it and keep playing if a skip asked for it.
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !shouldAutoplay.current) return;
    shouldAutoplay.current = false;
    audio.load();
    audio.play().then(
      () => setPlaying(true),
      () => setPlaying(false),
    );
  }, [index]);

  // Touch screens have no hover: a tap opens the controls, a tap elsewhere closes them.
  const rootRef = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [open]);

  const onEnded = () => {
    if (hasNext) go(index + 1);
    else setPlaying(false);
  };

  const sideBtn =
    "flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-ink/70 text-sm text-white/80 backdrop-blur-md transition-colors hover:border-brand hover:text-brand";

  return (
    <div
      ref={rootRef}
      className="fixed bottom-6 right-6 z-50 flex items-center gap-2"
      onPointerDown={(e) => e.pointerType !== "mouse" && setOpen(true)}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onFocus={() => setOpen(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setOpen(false);
      }}
    >
      <audio ref={audioRef} src={track.src} preload="metadata" onEnded={onEnded} />

      <AnimatePresence>
        {open && (
          <motion.div
            key="controls"
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 16 }}
            transition={{ duration: 0.2 }}
            className="flex items-center gap-2"
          >
            <div className="mr-1 max-w-[46vw] rounded-full border border-white/10 bg-ink/80 px-4 py-2 text-right backdrop-blur-md sm:max-w-xs">
              <p className="truncate text-xs font-medium text-white">{track.title}</p>
              <p className="truncate text-[10px] text-white/45">
                {track.artist ? `${track.artist} · ` : ""}
                {index + 1} / {playlist.length}
              </p>
            </div>
            {hasPrev && (
              <button onClick={() => go(index - 1)} aria-label="Previous song" className={sideBtn}>
                <FaBackwardStep />
              </button>
            )}
            {hasNext && (
              <button onClick={() => go(index + 1)} aria-label="Next song" className={sideBtn}>
                <FaForwardStep />
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        onClick={togglePlay}
        aria-label={playing ? `Pause ${track.title}` : `Play ${track.title}`}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.94 }}
        className="relative flex h-14 w-14 select-none items-center justify-center rounded-full border border-white/20 bg-white/10 text-white shadow-xl shadow-black/40 backdrop-blur-md"
      >
        {playing && (
          <motion.span
            className="absolute inset-0 rounded-full border border-white/30"
            initial={{ scale: 1, opacity: 0.6 }}
            animate={{ scale: 1.8, opacity: 0 }}
            transition={{ duration: 1.2, repeat: Infinity, ease: "easeOut" }}
          />
        )}
        {playing ? <FaPause /> : <FaPlay />}
      </motion.button>
    </div>
  );
}
