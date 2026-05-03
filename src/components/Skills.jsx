import React from "react";
import { motion } from "framer-motion";
import { SectionReveal } from "./SectionReveal";
import { Code2, Globe, Server, Database, Layers, Brain } from "lucide-react";

const skillCategories = [
  {
    title: "Languages",
    icon: <Code2 className="text-blue-400" />,
    skills: ["Python", "C", "C++", "Java", "SQL", "TypeScript"],
  },
  {
    title: "Frontend",
    icon: <Globe className="text-blue-400" />,
    skills: ["React.js", "Next.js", "Tailwind CSS", "ShadCN UI"],
  },
  {
    title: "Backend",
    icon: <Server className="text-blue-400" />,
    skills: ["Node.js", "Firebase", "Express.js"],
  },
  {
    title: "Blockchain",
    icon: <Layers className="text-blue-400" />,
    skills: ["Solidity", "Ethers.js", "Web3.js"],
  },
  {
    title: "AI/ML",
    icon: <Brain className="text-blue-400" />,
    skills: ["TensorFlow", "NLP", "scikit-learn"],
  },
  {
    title: "Tools",
    icon: <Database className="text-blue-400" />,
    skills: ["Git", "GitHub", "Vercel", "Docker"],
  },
];

export const Skills = () => {
  return (
    <section id="skills" className="section-padding bg-dark/50">
      <SectionReveal className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Technical <span className="text-gradient">Arsenal</span></h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            A comprehensive list of technologies I work with to bring ideas to life.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, idx) => (
            <motion.div
              key={category.title}
              whileHover={{ y: -5 }}
              className="glass-card p-8 group hover:border-blue-500/30 transition-all duration-300"
            >
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-4">
                  <div className="p-3 rounded-xl bg-blue-500/10 text-blue-400 group-hover:scale-110 transition-transform">
                    {category.icon}
                  </div>
                  <h3 className="text-xl font-bold">{category.title}</h3>
                </div>
                <div className="text-[10px] font-bold px-2 py-1 bg-blue-500/10 border border-blue-500/20 text-blue-400 rounded">
                  LVL {99 - idx * 5}
                </div>
              </div>
              <div className="flex flex-wrap gap-2 mb-6">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1 text-[10px] bg-white/5 border border-white/10 rounded-md text-gray-400 group-hover:border-blue-500/20 group-hover:text-blue-300 transition-all font-mono"
                  >
                    {skill}
                  </span>
                ))}
              </div>
              <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: "85%" }}
                  transition={{ duration: 1.5, delay: 0.5 }}
                  className="h-full bg-gradient-to-r from-blue-600 to-blue-400"
                />
              </div>
              <p className="text-[10px] text-gray-600 mt-2 font-mono text-right uppercase tracking-widest">Mastery Level: 85%</p>
            </motion.div>
          ))}
        </div>
      </SectionReveal>
    </section>
  );
};
