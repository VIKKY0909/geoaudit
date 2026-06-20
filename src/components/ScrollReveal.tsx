import React from 'react';
import { motion, HTMLMotionProps, Variants } from 'motion/react';

interface RevealContainerProps extends HTMLMotionProps<'div'> {
  children: React.ReactNode;
  delay?: number;
  staggerDelay?: number;
  once?: boolean;
  margin?: string;
}

/**
 * A container component that controls scroll-triggered staggered reveals for its children.
 */
export function RevealContainer({
  children,
  delay = 0.05,
  staggerDelay = 0.12,
  once = true,
  margin = '-80px',
  ...props
}: RevealContainerProps) {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: staggerDelay,
        delayChildren: delay,
      },
    },
  };

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once, margin }}
      variants={containerVariants}
      {...props}
    >
      {children}
    </motion.div>
  );
}

interface RevealItemProps extends HTMLMotionProps<'div'> {
  children: React.ReactNode;
  yOffset?: number;
  xOffset?: number;
  scaleOffset?: number;
  duration?: number;
  customVariants?: Variants;
}

/**
 * An individual item within a RevealContainer that fades, slides, or scales into view.
 */
export function RevealItem({
  children,
  yOffset = 30,
  xOffset = 0,
  scaleOffset = 1,
  duration = 0.85,
  customVariants,
  ...props
}: RevealItemProps) {
  const defaultVariants: Variants = {
    hidden: { 
      opacity: 0, 
      y: yOffset,
      x: xOffset,
      scale: scaleOffset
    },
    visible: {
      opacity: 1,
      y: 0,
      x: 0,
      scale: 1,
      transition: {
        duration: duration,
        ease: [0.16, 1, 0.3, 1], // Ultra-premium Swiss custom deceleration cubic-bezier
      },
    },
  };

  return (
    <motion.div 
      variants={customVariants || defaultVariants} 
      {...props}
    >
      {children}
    </motion.div>
  );
}
