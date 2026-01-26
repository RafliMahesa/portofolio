'use client'

import { useState } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";
import WorldGlobe from "./WorldGlobe";

const experiences = [
  {
    id: 1,
    role: "Data Engineer Intern",
    company: "Otoritas Jasa Keuangan (OJK)",
    period: "July 2025 - Nov 2025",
    desc: "Developing CSV importing system utilizing LLM models (Groq & Ollama) and designing Django web interface.",
  },
  {
    id: 2,
    role: "Teaching Assistant (Adv. Prog)",
    company: "Fasilkom UI",
    period: "Jan 2025 - June 2025",
    desc: "Guiding 20+ students in Advanced Programming (TDD, CI/CD, SOLID, Design Patterns).",
  },
  {
    id: 3,
    role: "Teaching Assistant (Prog. Found 1)",
    company: "Fasilkom UI",
    period: "Aug 2024 - Jan 2025",
    desc: "Supervised lab sessions and graded assignments for Programming Foundations using Python.",
  },
];

export default function ExperienceCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);

  const getMod = (n: number, m: number) => ((n % m) + m) % m;

  const nextSlide = () => {
    setActiveIndex((prev) => getMod(prev + 1, experiences.length));
  };

  const prevSlide = () => {
    setActiveIndex((prev) => getMod(prev - 1, experiences.length));
  };

  const getCardVariant = (index: number) => {
    const total = experiences.length;
    
    if (index === activeIndex) {
      return "center";
    } else if (index === getMod(activeIndex + 1, total)) {
      return "right";
    } else if (index === getMod(activeIndex - 1, total)) {
      return "left";
    } else {
      return "hidden"; 
    }
  };

  return (
    <section id="experience" className="py-24 relative overflow-hidden bg-gradient-to-b from-slate-950 to-slate-900 flex flex-col items-center min-h-[800px]">
        
        <div className="text-center z-10 mb-8">
          <h2 className="text-4xl md:text-5xl font-bold">
            My <span className="text-cyan-400">Journey</span>
          </h2>
        </div>

        {/* BACKGROUND GLOBE */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 scale-75 md:scale-125 opacity-40 pointer-events-none z-0">
           <WorldGlobe /> 
        </div>

        {/* 3D CAROUSEL CONTAINER */}
        <div className="relative w-full max-w-6xl h-[400px] flex items-center justify-center mt-10 perspective-1000">
            {experiences.map((item, index) => {
              const position = getCardVariant(index);
              
              return (
                <motion.div
                  key={item.id}
                  initial="center"
                  animate={position}
                  variants={{
                    center: { 
                      x: "0%", 
                      scale: 1, 
                      zIndex: 50,
                      opacity: 1,
                      y: "0%",
                      filter: "blur(0px)",
                      transition: { duration: 0.5, ease: "easeInOut" } 
                    },
                    left: { 
                      x: "-60%", 
                      scale: 0.8,
                      zIndex: 10,
                      opacity: 0.6,
                      y: "-10%", 
                      filter: "blur(2px)",
                      transition: { duration: 0.5, ease: "easeInOut" }
                    },
                    right: { 
                      x: "60%", 
                      scale: 0.8, 
                      zIndex: 10, 
                      opacity: 0.6,
                      y: "-10%", 
                      filter: "blur(2px)",
                      transition: { duration: 0.5, ease: "easeInOut" }
                    },
                    hidden: { 
                        x: "0%", 
                        scale: 0.5, 
                        zIndex: 0, 
                        opacity: 0 
                    }
                  }}
                  className="absolute w-[350px] md:w-[500px] h-[320px] bg-slate-900/80 backdrop-blur-xl border border-slate-700/50 rounded-3xl p-8 flex flex-col justify-center text-center shadow-2xl cursor-pointer select-none"
                  onClick={() => {
                    if(position === 'left') prevSlide();
                    if(position === 'right') nextSlide();
                  }}
                >
                  {/* Badge Tahun */}
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-cyan-600/20 text-cyan-300 border border-cyan-500/30 px-6 py-1 rounded-full text-sm font-bold backdrop-blur-md shadow-lg">
                    {item.period}
                  </div>

                  {/* Isi Kartu */}
                  <h3 className="text-2xl font-bold text-white mb-2">{item.role}</h3>
                  <p className="text-cyan-400 font-medium mb-4">{item.company}</p>
                  <p className="text-slate-300 text-sm leading-relaxed">{item.desc}</p>
                </motion.div>
              );
            })}
        </div>

        {/* NAVIGATION BUTTONS */}
        <div className="flex gap-8 mt-12 z-40">
           <button onClick={prevSlide} className="p-4 rounded-full border border-slate-700 hover:bg-cyan-500 hover:text-black transition text-white shadow-lg group">
             <FaChevronLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
           </button>
           <button onClick={nextSlide} className="p-4 rounded-full border border-slate-700 hover:bg-cyan-500 hover:text-black transition text-white shadow-lg group">
             <FaChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
           </button>
        </div>
      </section>
  );
}