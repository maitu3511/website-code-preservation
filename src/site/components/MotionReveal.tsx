import React, { ReactNode } from 'react';
import { motion, Variants } from 'motion/react';

// Ease curve: Premium professional cubic-bezier
export const PREMIUM_EASE = [0.16, 1, 0.3, 1] as const;

// 1. Reveal from LEFT to RIGHT
interface RevealLeftProps {
  children: ReactNode;
  delay?: number;
  duration?: number;
  className?: string;
  distance?: number;
}
export const RevealLeft: React.FC<RevealLeftProps> = ({
  children,
  delay = 0,
  duration = 0.7,
  className = '',
  distance = 45,
}) => (
  <motion.div
    initial={{ opacity: 0, x: -distance }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true, margin: '-40px' }}
    transition={{ duration, delay, ease: PREMIUM_EASE }}
    className={className}
  >
    {children}
  </motion.div>
);

// 2. Reveal from RIGHT to LEFT
interface RevealRightProps {
  children: ReactNode;
  delay?: number;
  duration?: number;
  className?: string;
  distance?: number;
}
export const RevealRight: React.FC<RevealRightProps> = ({
  children,
  delay = 0,
  duration = 0.7,
  className = '',
  distance = 45,
}) => (
  <motion.div
    initial={{ opacity: 0, x: distance }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true, margin: '-40px' }}
    transition={{ duration, delay, ease: PREMIUM_EASE }}
    className={className}
  >
    {children}
  </motion.div>
);

// 3. Reveal from BOTTOM to TOP (Upward fade)
interface RevealUpProps {
  children: ReactNode;
  delay?: number;
  duration?: number;
  className?: string;
  distance?: number;
}
export const RevealUp: React.FC<RevealUpProps> = ({
  children,
  delay = 0,
  duration = 0.65,
  className = '',
  distance = 25,
}) => (
  <motion.div
    initial={{ opacity: 0, y: distance }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-40px' }}
    transition={{ duration, delay, ease: PREMIUM_EASE }}
    className={className}
  >
    {children}
  </motion.div>
);

// 4. Subtle Scale Reveal (95% to 100%)
interface RevealScaleProps {
  children: ReactNode;
  delay?: number;
  duration?: number;
  className?: string;
  startScale?: number;
}
export const RevealScale: React.FC<RevealScaleProps> = ({
  children,
  delay = 0,
  duration = 0.75,
  className = '',
  startScale = 0.95,
}) => (
  <motion.div
    initial={{ opacity: 0, scale: startScale }}
    whileInView={{ opacity: 1, scale: 1 }}
    viewport={{ once: true, margin: '-40px' }}
    transition={{ duration, delay, ease: PREMIUM_EASE }}
    className={className}
  >
    {children}
  </motion.div>
);

// 5. Staggered Container for Cards / Features / Items
interface StaggerContainerProps {
  children: ReactNode;
  className?: string;
  staggerDelay?: number;
  delayChildren?: number;
}
export const StaggerContainer: React.FC<StaggerContainerProps> = ({
  children,
  className = '',
  staggerDelay = 0.08,
  delayChildren = 0.1,
}) => {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: staggerDelay,
        delayChildren,
      },
    },
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-50px' }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

// 6. Stagger Item (To place inside StaggerContainer)
interface StaggerItemProps {
  children: ReactNode;
  className?: string;
  distance?: number;
}
export const StaggerItem: React.FC<StaggerItemProps> = ({
  children,
  className = '',
  distance = 24,
}) => {
  const itemVariants: Variants = {
    hidden: { opacity: 0, y: distance, scale: 0.98 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: PREMIUM_EASE,
      },
    },
  };

  return (
    <motion.div variants={itemVariants} className={className}>
      {children}
    </motion.div>
  );
};
