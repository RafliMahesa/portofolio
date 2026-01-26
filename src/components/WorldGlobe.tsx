'use client'
import { motion } from "framer-motion";

export default function WorldGlobe() {
  return (
    <div className="relative w-64 h-64 md:w-96 md:h-96 opacity-50 md:opacity-100">
      <div className="absolute inset-0 rounded-full bg-cyan-500/10 blur-3xl"></div>
      
      <motion.div 
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        className="w-full h-full border border-cyan-500/30 rounded-full relative flex items-center justify-center"
        style={{ perspective: "1000px" }}
      >
        <div className="absolute w-[90%] h-[90%] border border-cyan-500/20 rounded-full"></div>
        <div className="absolute w-[70%] h-[70%] border border-cyan-500/20 rounded-full"></div>
        <div className="absolute w-[50%] h-[50%] border border-cyan-500/20 rounded-full"></div>

        <div className="absolute w-full h-[90%] border-x border-cyan-500/20 rounded-[50%]"></div>
        <div className="absolute w-full h-[50%] border-x border-cyan-500/20 rounded-[50%]"></div>
        
        <div className="absolute top-0 left-1/2 w-2 h-2 bg-cyan-400 rounded-full shadow-[0_0_10px_cyan]"></div>
      </motion.div>
    </div>
  );
}