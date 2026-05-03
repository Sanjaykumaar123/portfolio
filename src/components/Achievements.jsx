import React from "react";
import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { SectionReveal } from "./SectionReveal";
import { Trophy, Code, Star, Target } from "lucide-react";

const Counter = ({ value, duration = 2 }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const end = parseInt(value.substring(0, value.length).replace('+', ''));
      const totalMiliseconds = duration * 1000;
      const incrementTime = totalMiliseconds / end;

      const timer = setInterval(() => {
        start += Math.ceil(end / 100);
        if (start >= end) {
          setCount(end);
          clearInterval(timer);
        } else {
          setCount(start);
        }
      }, incrementTime > 10 ? incrementTime : 10);

      return () => clearInterval(timer);
    }
  }, [isInView, value, duration]);

  return <span ref={ref}>{count}{value.includes('+') ? '+' : ''}</span>;
};

const stats = [
  { label: "Problems Solved", value: "1000+", icon: <Code className="text-blue-400" /> },
  { label: "Projects", value: "10+", icon: <Target className="text-blue-400" /> },
  { label: "GitHub Contribs", value: "500+", icon: <Star className="text-blue-400" /> },
  { label: "Global Hackathons", value: "5+", icon: <Trophy className="text-blue-400" /> },
];

export const Achievements = () => {
  return (
    <section className="section-padding bg-blue-600/5 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[300px] bg-blue-600/10 blur-[120px] -z-10" />
      
      <SectionReveal className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, idx) => (
            <div key={idx} className="glass-card p-8 text-center flex flex-col items-center group hover:bg-blue-500/10 border-blue-500/10 hover:border-blue-500/30">
              <div className="mb-4 p-4 rounded-2xl bg-blue-500/10 group-hover:scale-110 transition-transform duration-500">
                {stat.icon}
              </div>
              <h3 className="text-4xl font-bold mb-2 text-white">
                <Counter value={stat.value} />
              </h3>
              <p className="text-blue-400/60 font-mono text-xs uppercase tracking-widest">{stat.label}</p>
            </div>
          ))}
        </div>
      </SectionReveal>
    </section>
  );
};
