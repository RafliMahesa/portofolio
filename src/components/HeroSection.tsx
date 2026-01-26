'use client'

import { motion } from "framer-motion";
import { useState, useEffect, useRef } from "react";
import Image from "next/image";

import BackgroundStars from "./BackgroundStars";

export default function HeroSection() {
  
  const fullText = "Computer Science student eager to learn and explore Software Engineering and Cybersecurity.";
  const [displayedText, setDisplayedText] = useState("");
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    setDisplayedText(""); 

    timeoutRef.current = setTimeout(() => {
      let index = 0;
      intervalRef.current = setInterval(() => {
        if (index <= fullText.length) {
          setDisplayedText(fullText.slice(0, index));
          index++;
        } else {
          if (intervalRef.current) clearInterval(intervalRef.current);
        }
      }, 30);
    }, 1000);

    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  return (
    <section id="home" className="flex min-h-screen flex-col md:flex-row items-center justify-between p-8 md:p-24 relative overflow-hidden">
      
      <BackgroundStars />
      <div className="absolute top-0 right-0 w-125 h-125 bg-cyan-600/20 blur-[150px] rounded-full -z-10 animate-pulse"></div>
      <div className="absolute bottom-0 left-0 w-125 h-125 bg-purple-600/10 blur-[150px] rounded-full -z-10"></div>

      <div className="flex-1 flex justify-center mb-12 md:mb-0 relative order-1 md:order-1 z-10">
        <motion.div 
           initial={{ scale: 0.8, opacity: 0 }}
           animate={{ scale: 1, opacity: 1 }}
           transition={{ duration: 0.8 }}
           className="relative w-56 h-56 md:w-80 md:h-80 shrink-0"
        >
            <div className="absolute inset-0 border-2 border-cyan-500 rounded-full animate-[spin_10s_linear_infinite] border-t-transparent border-l-transparent opacity-60"></div>
            <div className="absolute inset-2 border-2 border-blue-500 rounded-full animate-[spin_15s_linear_infinite_reverse] border-b-transparent border-r-transparent opacity-60"></div>
            
            <div className="absolute inset-6 rounded-full overflow-hidden border-4 border-slate-800 shadow-[0_0_30px_rgba(6,182,212,0.4)]">
                 <Image 
                  src="/foto-rafli.png"  
                  alt="Muhammad Rafli Mahesa"
                  fill
                  className="object-cover" 
                  priority               
                 />
            </div>
        </motion.div>
      </div>

      <div className="flex-1 text-center md:text-left z-10 md:pl-12 order-2 md:order-2">
        
        <motion.div
           initial={{ opacity: 0, x: 50 }}
           animate={{ opacity: 1, x: 0 }}
           transition={{ duration: 0.8 }}
        >
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight font-sans tracking-tight">
              Hi, I'm <br/>
              <span className="text-shimmer inline-block font-extrabold pb-2">
                Muhammad Rafli Mahesa
              </span>
            </h1>
            
            <div className="min-h-20 md:min-h-15 flex items-start justify-center md:justify-start"> 
                <p className="text-lg text-slate-400 mb-8 max-w-md font-mono leading-relaxed">
                    {displayedText}
                    <span className="cursor-blink"></span>
                </p>
            </div>
            
            <div className="flex gap-4 justify-center md:justify-start mt-4">
                <a href="#projects" className="px-6 py-3 bg-cyan-500 text-slate-900 rounded-full font-bold hover:bg-cyan-400 transition shadow-[0_0_20px_rgba(6,182,212,0.5)] hover:shadow-[0_0_30px_rgba(6,182,212,0.8)] hover:scale-105 active:scale-95">
                View Projects
                </a>
                <a href="#contact" className="px-6 py-3 border border-slate-700 rounded-full font-medium hover:bg-slate-800 transition text-slate-300 hover:text-white hover:border-white">
                Contact Me
                </a>
            </div>
        </motion.div>

      </div>
    </section>
  );
}