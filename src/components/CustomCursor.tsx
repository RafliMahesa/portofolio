'use client'

import { useEffect, useState } from 'react';
import { motion, useMotionValue } from 'framer-motion';

export default function CustomCursor() {
  const [isVisible, setIsVisible] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!isVisible) setIsVisible(true);
    };

    window.addEventListener('mousemove', moveCursor);
    return () => window.removeEventListener('mousemove', moveCursor);
  }, [mouseX, mouseY, isVisible]);

  if (!isVisible) return null;

  return (
    <>
      <motion.div
        className="fixed top-0 left-0 w-125 h-125 bg-cyan-500/20 rounded-full blur-[100px] pointer-events-none z-9998 mix-blend-screen"
        style={{
          x: mouseX, 
          y: mouseY,
          translateX: '-50%',
          translateY: '-50%',
        }}
      />

      <motion.div
        className="fixed top-0 left-0 w-4 h-4 bg-cyan-400 rounded-full pointer-events-none z-9999 shadow-[0_0_10px_#22d3ee]"
        style={{
          x: mouseX, 
          y: mouseY,
          translateX: '-50%',
          translateY: '-50%',
        }}
      />
      
      <motion.div
        className="fixed top-0 left-0 w-12 h-12 border border-cyan-500/50 rounded-full pointer-events-none z-9999"
        style={{
          x: mouseX, 
          y: mouseY,
          translateX: '-50%',
          translateY: '-50%',
        }}
      />
    </>
  );
}