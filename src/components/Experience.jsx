import React from "react";
import { motion } from "framer-motion";
import { SectionReveal } from "./SectionReveal";
import { Briefcase } from "lucide-react";

const experiences = [
  {
    company: "KaizenSpark",
    role: "Full Stack Intern",
    period: "2024 - Present",
    description: "Developing responsive web applications and optimizing backend performance.",
  },
  {
    company: "Entrans",
    role: "AI Intern",
    period: "2025",
    description: "Worked on NLP models and integrated AI features into existing platforms.",
  },
  {
    company: "Google",
    role: "AI/ML Virtual Intern",
    period: "2025",
    description: "Completed comprehensive training on machine learning pipelines and data analysis.",
  },
];

export const Experience = () => {
  return (
    <section id="experience" className="section-padding relative">
      <SectionReveal className="max-w-5xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Professional <span className="text-gradient">Journey</span></h2>
          <p className="text-gray-400">My professional path and contributions in the tech industry.</p>
        </div>

        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-4 md:left-1/2 transform md:-translate-x-1/2 h-full w-0.5 bg-gradient-to-b from-blue-500/50 via-blue-500/20 to-transparent" />

          <div className="space-y-12">
            {experiences.map((exp, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: idx % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className={`relative flex items-center justify-between md:justify-normal w-full ${
                  idx % 2 === 0 ? "md:flex-row-reverse" : ""
                }`}
              >
                {/* Card Container */}
                <div className="w-[calc(100%-3rem)] md:w-[45%] ml-auto md:ml-0">
                  <div className={`glass-card p-8 group hover:bg-blue-500/5 hover:border-blue-500/30 transition-all duration-500 ${
                    idx % 2 === 0 ? "md:text-right" : "md:text-left"
                  }`}>
                    <span className="inline-block px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 font-mono text-[10px] uppercase tracking-widest mb-4">
                      {exp.period}
                    </span>
                    <h3 className="text-2xl font-bold text-white mb-1 group-hover:text-blue-400 transition-colors">{exp.company}</h3>
                    <h4 className="text-blue-300/80 font-medium mb-4">{exp.role}</h4>
                    <p className="text-gray-400 text-sm leading-relaxed">{exp.description}</p>
                  </div>
                </div>

                {/* Dot */}
                <div className="absolute left-4 md:left-1/2 transform -translate-x-1/2 w-10 h-10 rounded-full bg-dark border-2 border-blue-500 flex items-center justify-center z-10 shadow-[0_0_15px_rgba(59,130,246,0.3)]">
                  <div className="w-6 h-6 rounded-full bg-blue-500/20 flex items-center justify-center animate-pulse">
                    <Briefcase size={14} className="text-blue-400" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </SectionReveal>
    </section>
  );
};
