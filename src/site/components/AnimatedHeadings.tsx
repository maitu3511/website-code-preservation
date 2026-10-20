import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

// ============================================================================
// 1. SLIDE UP HEADING (Niche se Upar Jaye)
// Words/Phrases smoothly rise up from below with soft fade and subtle blur
// ============================================================================
interface SlideUpTextProps {
  words?: string[];
  staticText?: string;
  interval?: number;
  className?: string;
  gradientClassName?: string;
}

export const SlideUpText: React.FC<SlideUpTextProps> = ({
  words = [],
  staticText,
  interval = 2800,
  className = '',
  gradientClassName = 'bg-clip-text text-transparent bg-gradient-to-r from-[#1E5FFF] via-[#8B2FE8] to-[#7C3AED]',
}) => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (!words || words.length <= 1) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % words.length);
    }, interval);
    return () => clearInterval(timer);
  }, [words, interval]);

  if (staticText) {
    return (
      <motion.span
        initial={{ opacity: 0, y: 35, filter: 'blur(4px)' }}
        whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        className={`inline-block ${gradientClassName} ${className}`}
      >
        {staticText}
      </motion.span>
    );
  }

  return (
    <span className={`inline-block relative overflow-hidden align-baseline ${className}`}>
      <AnimatePresence mode="wait">
        <motion.span
          key={words[index]}
          initial={{ opacity: 0, y: 40, filter: 'blur(4px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          exit={{ opacity: 0, y: -35, filter: 'blur(4px)' }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className={`inline-block ${gradientClassName}`}
        >
          {words[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
};

// ============================================================================
// 2. SLIDE LEFT TO RIGHT HEADING (Left Side se Right Side me Jaye)
// Smooth entrance gliding from left to right with subtle glow trail
// ============================================================================
interface SlideLeftToRightTextProps {
  words?: string[];
  staticText?: string;
  interval?: number;
  className?: string;
  gradientClassName?: string;
}

export const SlideLeftToRightText: React.FC<SlideLeftToRightTextProps> = ({
  words = [],
  staticText,
  interval = 3000,
  className = '',
  gradientClassName = 'bg-clip-text text-transparent bg-gradient-to-r from-[#1E5FFF] via-[#8B2FE8] to-[#06B6D4]',
}) => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (!words || words.length <= 1) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % words.length);
    }, interval);
    return () => clearInterval(timer);
  }, [words, interval]);

  if (staticText) {
    return (
      <motion.span
        initial={{ opacity: 0, x: -60, filter: 'blur(3px)' }}
        whileInView={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className={`inline-block ${gradientClassName} ${className}`}
      >
        {staticText}
      </motion.span>
    );
  }

  return (
    <span className={`inline-block relative overflow-hidden align-baseline ${className}`}>
      <AnimatePresence mode="wait">
        <motion.span
          key={words[index]}
          initial={{ opacity: 0, x: -50, filter: 'blur(4px)' }}
          animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
          exit={{ opacity: 0, x: 50, filter: 'blur(4px)' }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className={`inline-block ${gradientClassName}`}
        >
          {words[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
};

// ============================================================================
// 3. SLIDE RIGHT TO LEFT HEADING (Right Side se Left Side me Aaye)
// Smooth entrance gliding in from the right edge with elegant arrival
// ============================================================================
interface SlideRightToLeftTextProps {
  words?: string[];
  staticText?: string;
  interval?: number;
  className?: string;
  gradientClassName?: string;
}

export const SlideRightToLeftText: React.FC<SlideRightToLeftTextProps> = ({
  words = [],
  staticText,
  interval = 3000,
  className = '',
  gradientClassName = 'bg-clip-text text-transparent bg-gradient-to-r from-[#D4AF37] via-[#F59E0B] to-[#7C3AED]',
}) => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (!words || words.length <= 1) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % words.length);
    }, interval);
    return () => clearInterval(timer);
  }, [words, interval]);

  if (staticText) {
    return (
      <motion.span
        initial={{ opacity: 0, x: 60, filter: 'blur(3px)' }}
        whileInView={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className={`inline-block ${gradientClassName} ${className}`}
      >
        {staticText}
      </motion.span>
    );
  }

  return (
    <span className={`inline-block relative overflow-hidden align-baseline ${className}`}>
      <AnimatePresence mode="wait">
        <motion.span
          key={words[index]}
          initial={{ opacity: 0, x: 50, filter: 'blur(4px)' }}
          animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
          exit={{ opacity: 0, x: -50, filter: 'blur(4px)' }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className={`inline-block ${gradientClassName}`}
        >
          {words[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
};

// ============================================================================
// 4. STAGGERED REVEAL HEADING (Word-by-word fade up)
// Each word animates sequentially upward with spring physics
// ============================================================================
interface StaggeredRevealHeadingProps {
  text: string;
  className?: string;
  delay?: number;
}

export const StaggeredRevealHeading: React.FC<StaggeredRevealHeadingProps> = ({
  text,
  className = '',
  delay = 0,
}) => {
  const words = text.split(' ');

  return (
    <span className={`inline-block ${className}`}>
      {words.map((word, i) => (
        <motion.span
          key={`${word}-${i}`}
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: 0.45,
            delay: delay + i * 0.06,
            ease: [0.2, 0.65, 0.3, 0.9],
          }}
          className="inline-block mr-[0.28em] last:mr-0"
        >
          {word}
        </motion.span>
      ))}
    </span>
  );
};
