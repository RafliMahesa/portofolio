'use client'

import { useState, useEffect, useRef } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { motion } from "framer-motion";
import WorldGlobe from "./WorldGlobe";

const experiences = [
  {
    id: 1,
    role: "Data Engineer Intern",
    company: "Otoritas Jasa Keuangan (OJK)",
    period: "Jul 2025 - Nov 2025",
    desc: "Developing CSV importing system utilizing LLM models (Groq & Ollama) and designing Django web interface.",
    tag: "Industry",
    stack: ["Python", "Django", "Groq", "Ollama", "SQL Server"],
  },
  {
    id: 2,
    role: "Teaching Assistant (Adv. Prog)",
    company: "Fasilkom UI",
    period: "Jan 2025 - Jun 2025",
    desc: "Guiding 20+ students in Advanced Programming (TDD, CI/CD, SOLID, Design Patterns).",
    tag: "Academic",
    stack: ["Java", "Spring Boot", "Docker", "SOLID", "Unit Testing", "GCP"],
  },
  {
    id: 3,
    role: "Teaching Assistant (Software Eng.)",
    company: "Fasilkom UI",
    period: "Jul 2025 - Jan 2026",
    desc: "Teaching UML, Use Case Diagrams, and software engineering fundamentals to undergraduate students.",
    tag: "Academic",
    stack: ["UML", "Use Case Diagrams", "Figma"],
  },
  {
    id: 4,
    role: "Teaching Assistant (Prog. Found 1)",
    company: "Fasilkom UI",
    period: "Aug 2024 - Jan 2025",
    desc: "Supervised lab sessions and graded assignments for Programming Foundations using Python.",
    tag: "Academic",
    stack: ["Python"],
  },
  {
    id: 5,
    role: "Teaching Assistant (Prog. Found 2)",
    company: "Fasilkom UI",
    period: "Jan 2026 - Jun 2026",
    desc: "Guiding students in Java fundamentals and Unit Testing principles.",
    tag: "Academic",
    stack: ["Java", "Unit Testing"],
  },
  {
    id: 6,
    role: "Teaching Assistant (Systems Prog.)",
    company: "Fasilkom UI",
    period: "Jan 2026 - Jun 2026",
    desc: "Teaching Rust programming language and systems-level programming concepts.",
    tag: "Academic",
    stack: ["Rust", "Systems Programming"],
  },
];

const tagColors: Record<string, string> = {
  Industry: "bg-cyan-600/20 text-cyan-300 border-cyan-500/30",
  Academic: "bg-violet-600/20 text-violet-300 border-violet-500/30",
};

const badgeColors: Record<string, string> = {
  Industry: "bg-cyan-950/60 text-cyan-300 border-cyan-700/40",
  Academic: "bg-violet-950/60 text-violet-300 border-violet-700/40",
};

export default function ExperienceCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const autoPlayRef = useRef<NodeJS.Timeout | null>(null);

  const total = experiences.length;
  const getMod = (n: number, m: number) => ((n % m) + m) % m;

  const nextSlide = () => setActiveIndex((prev) => getMod(prev + 1, total));
  const prevSlide = () => setActiveIndex((prev) => getMod(prev - 1, total));

  useEffect(() => {
    if (!isHovered) {
      autoPlayRef.current = setInterval(nextSlide, 3500);
    }
    return () => {
      if (autoPlayRef.current) clearInterval(autoPlayRef.current);
    };
  }, [isHovered, activeIndex]);

  const getPosition = (index: number) => {
    if (index === activeIndex) return "center";
    if (index === getMod(activeIndex + 1, total)) return "right";
    if (index === getMod(activeIndex - 1, total)) return "left";
    if (index === getMod(activeIndex + 2, total)) return "farRight";
    if (index === getMod(activeIndex - 2, total)) return "farLeft";
    return "hidden";
  };

  const EASE = [0.25, 0.46, 0.45, 0.94] as any;

  const variants = {
    center: {
      x: "0%",
      rotateY: 0,
      scale: 1,
      zIndex: 50,
      opacity: 1,
      filter: "blur(0px)",
      transition: { duration: 0.6, ease: EASE },
    },
    left: {
      x: "-55%",
      rotateY: 30,
      scale: 0.82,
      zIndex: 20,
      opacity: 0.65,
      filter: "blur(1.5px)",
      transition: { duration: 0.6, ease: EASE },
    },
    right: {
      x: "55%",
      rotateY: -30,
      scale: 0.82,
      zIndex: 20,
      opacity: 0.65,
      filter: "blur(1.5px)",
      transition: { duration: 0.6, ease: EASE },
    },
    farLeft: {
      x: "-90%",
      rotateY: 45,
      scale: 0.65,
      zIndex: 10,
      opacity: 0.25,
      filter: "blur(3px)",
      transition: { duration: 0.6, ease: EASE },
    },
    farRight: {
      x: "90%",
      rotateY: -45,
      scale: 0.65,
      zIndex: 10,
      opacity: 0.25,
      filter: "blur(3px)",
      transition: { duration: 0.6, ease: EASE },
    },
    hidden: {
      x: "0%",
      rotateY: 0,
      scale: 0.4,
      zIndex: 0,
      opacity: 0,
      transition: { duration: 0.3 },
    },
  };

  return (
    <section
      id="experience"
      className="py-24 relative overflow-hidden bg-gradient-to-b from-slate-950 to-slate-900 flex flex-col items-center min-h-[900px]"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Title */}
      <div className="text-center z-10 mb-4">
        <h2 className="text-4xl md:text-5xl font-bold">
          My <span className="text-cyan-400">Journey</span>
        </h2>
        <p className="text-slate-400 mt-2 text-sm tracking-widest uppercase">
          {activeIndex + 1} / {total}
        </p>
      </div>

      {/* Background Globe */}
      <div
        className="absolute top-1/2 left-1/2 opacity-50 pointer-events-none z-0"
        style={{ transform: "translate(-50%, -50%) scale(1.75)" }}
      >
        <WorldGlobe />
      </div>

      {/* 3D Carousel */}
      <div
        className="relative w-full max-w-6xl h-[460px] flex items-center justify-center mt-10"
        style={{ perspective: "1200px" }}
      >
        {experiences.map((item, index) => {
          const position = getPosition(index);
          const isCenter = position === "center";

          return (
            <motion.div
              key={item.id}
              initial="hidden"
              animate={position}
              variants={variants}
              style={{ transformStyle: "preserve-3d", minHeight: "360px" }}
              className="absolute w-[320px] md:w-[480px] bg-slate-900/80 backdrop-blur-xl border border-slate-700/50 rounded-3xl p-8 flex flex-col justify-between text-center shadow-2xl cursor-pointer select-none"
              onClick={() => {
                if (position === "left" || position === "farLeft") prevSlide();
                if (position === "right" || position === "farRight") nextSlide();
              }}
            >
              {/* Glow on center */}
              {isCenter && (
                <div className="absolute inset-0 rounded-3xl bg-cyan-500/5 border border-cyan-500/20 pointer-events-none" />
              )}

              {/* Top section */}
              <div className="flex flex-col items-center">
                {/* Tag */}
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className={`${tagColors[item.tag]} border px-5 py-1 rounded-full text-xs font-bold backdrop-blur-md shadow-lg`}>
                    {item.tag}
                  </span>
                </div>

                {/* Period */}
                <p className="text-slate-500 text-xs tracking-widest uppercase mt-2 mb-3">
                  {item.period}
                </p>

                {/* Role */}
                <h3 className="text-xl md:text-2xl font-bold text-white mb-2 leading-snug">
                  {item.role}
                </h3>

                {/* Company */}
                <p className="text-cyan-400 font-medium text-sm mb-4">{item.company}</p>

                {/* Divider */}
                <div className="w-12 h-px bg-slate-600 mx-auto mb-4" />

                {/* Desc */}
                <p className="text-slate-400 text-sm leading-relaxed">{item.desc}</p>
              </div>

              {/* Bottom: Stack badges */}
              <div className="mt-5">
                <p className="text-slate-400 font-bold text-xs tracking-widest uppercase mb-2">
                  Tech Stack
                </p>
                <div className="flex flex-wrap gap-2 justify-center">
                  {item.stack.map((tech) => (
                    <span
                      key={tech}
                      className={`${badgeColors[item.tag]} border text-xs px-3 py-1 rounded-md font-medium`}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Dot indicators */}
      <div className="flex gap-2 mt-8 z-40">
        {experiences.map((_, i) => (
          <button
            key={i}
            onClick={() => setActiveIndex(i)}
            className={`rounded-full transition-all duration-300 ${
              i === activeIndex
                ? "w-6 h-2 bg-cyan-400"
                : "w-2 h-2 bg-slate-600 hover:bg-slate-400"
            }`}
          />
        ))}
      </div>

      {/* Navigation Buttons */}
      <div className="flex gap-8 mt-6 z-40">
        <button
          onClick={prevSlide}
          className="p-4 rounded-full border border-slate-700 hover:bg-cyan-500 hover:text-black hover:border-cyan-500 transition-all text-white shadow-lg group"
        >
          <FaChevronLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
        </button>
        <button
          onClick={nextSlide}
          className="p-4 rounded-full border border-slate-700 hover:bg-cyan-500 hover:text-black hover:border-cyan-500 transition-all text-white shadow-lg group"
        >
          <FaChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
    </section>
  );
}