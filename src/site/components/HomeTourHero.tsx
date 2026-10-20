import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SCENES } from './CompanyVirtualTourHero';

// Full-screen, text-free office walkthrough that plays like a video:
// entry gate -> entrance -> reception -> ... in order, with slow zoom + cross-fade.
const SLIDE_MS = 4500;

export const HomeTourHero: React.FC = () => {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setIdx((i) => (i + 1) % SCENES.length), SLIDE_MS);
    return () => clearInterval(t);
  }, []);

  // Preload the next image so transitions stay smooth
  useEffect(() => {
    const next = SCENES[(idx + 1) % SCENES.length];
    if (next) new Image().src = next.image;
  }, [idx]);

  const scene = SCENES[idx % SCENES.length] ?? SCENES[0];
  if (!scene) return null;

  return (
    <section className="relative w-full h-[calc(100vh-74px)] min-h-[420px] overflow-hidden bg-black">
      <AnimatePresence initial={false}>
        <motion.img
          key={scene.id}
          src={scene.image}
          alt={scene.name}
          initial={{ opacity: 0, scale: 1 }}
          animate={{ opacity: 1, scale: 1.1 }}
          exit={{ opacity: 0 }}
          transition={{ opacity: { duration: 1.2 }, scale: { duration: SLIDE_MS / 1000 + 1.2, ease: 'linear' } }}
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
      </AnimatePresence>
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/15 z-10">
        <motion.div
          key={idx}
          initial={{ width: '0%' }}
          animate={{ width: '100%' }}
          transition={{ duration: SLIDE_MS / 1000, ease: 'linear' }}
          className="h-full bg-gradient-to-r from-emerald-400 via-cyan-400 to-purple-500"
        />
      </div>
    </section>
  );
};
