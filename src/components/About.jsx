import React from "react";
import { SectionReveal } from "./SectionReveal";
import { User, Terminal, Cpu } from "lucide-react";

export const About = () => {
  return (
    <section id="about" className="section-padding relative">
      <SectionReveal className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div className="flex justify-center">
            <div className="relative w-full max-w-xs group">
              <div className="aspect-[3/4] rounded-2xl overflow-hidden glass p-2">
                <div className="w-full h-full rounded-xl bg-dark/50 relative overflow-hidden">
                  <img 
                    src="/profile.jpg" 
                    alt="Sanjay Kumaar"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-blue-900/10 group-hover:bg-transparent transition-colors duration-500" />
                </div>
              </div>
              
              {/* Decorative elements */}
              <div className="absolute -bottom-4 -right-4 w-20 h-20 bg-blue-600/10 rounded-full blur-2xl -z-10" />
              <div className="absolute -top-4 -left-4 w-16 h-16 bg-blue-400/10 rounded-full blur-2xl -z-10" />
            </div>
          </div>

          <div>
            <div className="flex items-center space-x-2 text-blue-400 mb-4">
              <User size={20} />
              <span className="uppercase tracking-widest text-sm font-bold">About Me</span>
            </div>
            <h2 className="text-4xl font-bold mb-8">
              Passionate about <span className="text-gradient">Problem Solving</span> & Innovation
            </h2>
            
            <div className="space-y-6 text-gray-400 text-lg leading-relaxed">
              <p>
                I am a Computer Science Engineering student at <span className="text-white font-medium">Chennai Institute of Technology</span> with a strong interest in building impactful software solutions.
              </p>
              <p>
                I specialize in <span className="text-blue-400 font-medium">Full Stack Development, Artificial Intelligence, and Blockchain technologies</span>. I have solved over 1000+ coding problems across platforms like CodeChef, LeetCode, and SkillRack.
              </p>
              <p>
                I have hands-on experience in developing production-ready applications using modern technologies like React, Next.js, Firebase, and Solidity.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-6 mt-10">
              <div className="glass-card p-6">
                <Terminal className="text-blue-500 mb-3" size={24} />
                <h4 className="font-bold text-white">Full Stack</h4>
                <p className="text-sm text-gray-500">MERN & Next.js</p>
              </div>
              <div className="glass-card p-6">
                <Cpu className="text-blue-500 mb-3" size={24} />
                <h4 className="font-bold text-white">AI/ML</h4>
                <p className="text-sm text-gray-500">TensorFlow & NLP</p>
              </div>
            </div>
          </div>
        </div>
      </SectionReveal>
    </section>
  );
};
