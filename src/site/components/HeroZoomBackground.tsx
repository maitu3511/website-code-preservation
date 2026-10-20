import React from 'react';
import { motion } from 'motion/react';

interface HeroZoomBackgroundProps {
  image: string;
  alt: string;
  overlayOpacity?: string;
  gradientClassName?: string;
}

export const HeroZoomBackground: React.FC<HeroZoomBackgroundProps> = ({
  image,
  alt,
  overlayOpacity = 'bg-white/55 sm:bg-white/50',
  gradientClassName = 'from-white/90 via-transparent to-white/95',
}) => {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
      {/* Zoom In & Zoom Out (Ken Burns slow breathing motion) */}
      <motion.div
        initial={{ scale: 1 }}
        animate={{ scale: [1, 1.12, 1] }}
        transition={{
          duration: 16,
          repeat: Infinity,
          repeatType: 'reverse',
          ease: 'easeInOut',
        }}
        className="absolute inset-0 w-full h-full"
      >
        <img
          src={image}
          alt={alt}
          className="w-full h-full object-cover object-center filter saturate-[1.1] contrast-[1.04]"
        />
      </motion.div>

      {/* Balanced translucent scrim so image is clearly visible while keeping headings 100% crisp */}
      <div className={`absolute inset-0 ${overlayOpacity}`} />
      <div className={`absolute inset-0 bg-gradient-to-b ${gradientClassName}`} />
    </div>
  );
};
