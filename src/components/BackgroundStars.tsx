'use client'

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function BackgroundStars() {
  const [stars, setStars] = useState<{ id: number; top: number; left: number; delay: number }[]>([]);

  useEffect(() => {
    const starArray = Array.from({ length: 50 }).map((_, i) => ({
      id: i,
      top: Math.random() * 100, 
      left: Math.random() * 100, 
      delay: Math.random() * 5,  
    }));
    setStars(starArray);
  }, []);

  return (
    <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
      {stars.map((star) => (
        <motion.div
          key={star.id}
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: [0, 1, 0], scale: [0.5, 1.5, 0.5] }}
          transition={{
            duration: 3,
            repeat: Infinity,
            delay: star.delay,
            ease: "easeInOut",
          }}
          className="absolute bg-white rounded-full w-1 h-1 shadow-[0_0_5px_white]"
          style={{ top: `${star.top}%`, left: `${star.left}%` }}
        />
      ))}
    </div>
  );
}