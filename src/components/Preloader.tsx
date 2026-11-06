import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useMemo, useState } from "react";

/**
 * The original greeting intro. `onFinish` fires as the screen starts sliding
 * up, so the hero animates in underneath it.
 */
export default function Preloader({ onFinish }: { onFinish: () => void }) {
  const greetings = useMemo<string[]>(
    () => [
      "Hola",
      "Bonjour",
      "Ciao",
      "Olá",
      "Здравствуйте",
      "Merhaba",
      "Γειά",
      "Hej",
      "Hallo",
      "Salam",
      "Hello",
      "नमस्ते",
    ],
    [],
  );
  const [index, setIndex] = useState<number>(0);
  const [visible, setVisible] = useState<boolean>(true);

  useEffect(() => {
    if (index < greetings.length - 1) {
      const id = setInterval(() => setIndex((i) => i + 1), 200);
      return () => clearInterval(id);
    }
    const t = setTimeout(() => {
      setVisible(false);
      onFinish();
    }, 600);
    return () => clearTimeout(t);
  }, [index, greetings.length, onFinish]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[10000] flex items-center justify-center overflow-hidden bg-black text-white"
          initial={{ y: 0 }}
          exit={{
            y: "-100%",
            transition: { duration: 1.05, ease: [0.22, 1, 0.36, 1] },
          }}
        >
          <motion.h1
            key={index}
            className="font-[Roboto,sans-serif] text-5xl font-bold md:text-7xl lg:text-8xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.12 }}
          >
            {greetings[index]}
          </motion.h1>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
