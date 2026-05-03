import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Code, Briefcase, Award } from "lucide-react";

export const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-start overflow-hidden pt-20 px-[5%]">
      {/* Advanced Background Elements */}
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10" />
      <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 via-dark to-dark" />

      {/* Decorative Grid */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{ backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)', backgroundSize: '50px 50px' }} />

      <div className="w-full relative z-10 grid lg:grid-cols-[1fr_400px] gap-20 items-center">
        <motion.div
          initial={{ opacity: 0, x: -100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-5xl"
        >
          <div className="flex items-center space-x-8 mb-16">
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5 }}
              className="inline-flex items-center space-x-3 px-4 py-1.5 rounded-full bg-blue-500/5 border border-blue-500/20 text-blue-400 text-[10px] font-black uppercase tracking-[0.3em] backdrop-blur-xl"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
              </span>
              <span>Available for Hire</span>
            </motion.div>

            <div className="h-[1px] w-32 bg-gradient-to-r from-blue-500/50 to-transparent" />

            <div className="text-left">
              <p className="text-[10px] text-gray-600 font-mono uppercase tracking-[0.4em]">Neural Link</p>
              <p className="text-xs font-black text-blue-500/80 uppercase italic">Active Connection</p>
            </div>
          </div>

          <h1 className="text-6xl md:text-8xl font-black mb-8 leading-[0.9] tracking-[-0.05em]">
            I'M <span className="text-gradient">SANJAY</span><br />
            <span className="text-white/90">KUMAAR</span>
          </h1>

          <div className="flex items-center space-x-6 mb-10">
            <div className="px-3 py-1 bg-blue-600 text-[10px] font-black text-white italic skew-x-[-15deg]">
              CORE DEV
            </div>
            <h2 className="text-xl md:text-3xl font-black text-gray-400 tracking-tighter uppercase">
              Full Stack | AI | Blockchain
            </h2>
          </div>

          <div className="flex items-start space-x-10 mb-12">
            <div className="w-1.5 h-20 bg-gradient-to-b from-blue-500 to-transparent rounded-full" />
            <p className="text-gray-500 text-xl max-w-2xl leading-relaxed font-medium">
              Architecting high-performance digital ecosystems.
              Bridging the gap between <span className="text-white">human vision</span> and <span className="text-blue-400 font-bold italic">machine intelligence</span>.
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col space-y-6 pr-[5%]"
        >
          <a href="#projects" className="group">
            <div className="relative glass-card p-8 border-blue-500/20 hover:border-blue-500/60 transition-all duration-500 group-hover:bg-blue-600/5 overflow-hidden">
              <div className="absolute top-0 right-0 w-10 h-10 border-t-2 border-r-2 border-blue-500/40 group-hover:w-full group-hover:h-full transition-all duration-700" />
              <div className="relative z-10">
                <p className="text-[10px] text-blue-500 font-black uppercase tracking-[0.5em] mb-3">Strategic Assets</p>
                <h3 className="text-2xl font-black text-white italic tracking-tighter mb-2">VIEW PROJECTS</h3>
                <div className="w-10 h-1 bg-blue-500 group-hover:w-full transition-all duration-500" />
              </div>
            </div>
          </a>

          <a href="https://drive.google.com/file/d/1Anwy3vlPMw_KYB3-Fvl-YHfaAUpA7Zsp/view?usp=sharing" target="_blank" rel="noopener noreferrer" className="group">
            <div className="relative glass-card p-8 border-white/5 hover:border-blue-400/40 transition-all duration-500 group-hover:bg-white/5 overflow-hidden">
              <div className="absolute bottom-0 right-0 w-10 h-10 border-b-2 border-r-2 border-white/10 group-hover:w-full group-hover:h-full transition-all duration-700" />
              <div className="relative z-10">
                <p className="text-[10px] text-gray-600 font-black uppercase tracking-[0.5em] mb-3">Dossier / Bio</p>
                <h3 className="text-2xl font-black text-white/40 italic tracking-tighter group-hover:text-white transition-colors">DOWNLOAD CV</h3>
                <div className="w-10 h-1 bg-white/10 group-hover:w-full transition-all duration-500" />
              </div>
            </div>
          </a>
        </motion.div>
      </div>

      {/* Advanced Footer Marquee */}
      <div className="absolute bottom-0 left-0 right-0 py-8 bg-dark/80 border-t border-white/5 backdrop-blur-2xl overflow-hidden z-20">
        <motion.div
          animate={{ x: [0, -1200] }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          className="flex whitespace-nowrap space-x-16"
        >
          {Array(2).fill([
            "SYSTEM.CORE", "NEURAL.NET", "WEB3.INTERFACE", "PYTHON.EXEC", "REACT.COMP", "NEXT.ENGINE", "DOCKER.CONTAINER", "AI.LOGIC"
          ]).flat().map((tech, i) => (
            <div key={i} className="flex items-center space-x-6">
              <div className="w-2 h-2 rotate-45 bg-blue-600 shadow-[0_0_10px_rgba(37,99,235,0.8)]" />
              <span className="text-xs font-black text-white/20 tracking-[0.4em] font-mono">{tech}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
