import React from "react";
import { motion } from "framer-motion";
import { SectionReveal } from "./SectionReveal";
import { Code, ExternalLink, Box } from "lucide-react";

const projects = [
  {
    title: "PharmaTrack",
    description: "A blockchain-powered medicine authentication system ensuring transparency across the global pharmaceutical supply chain.",
    tags: ["Solidity", "React", "Web3.js", "Ethereum"],
    github: "#",
    live: "#",
    image: "/pharmatrack.png",
  },
  {
    title: "Project Kisan",
    description: "An AI-powered agricultural assistant providing real-time crop disease diagnosis and predictive weather analytics.",
    tags: ["Python", "TensorFlow", "FastAPI", "React"],
    github: "#",
    live: "#",
    image: "https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?auto=format&fit=crop&q=80&w=800",
  },
  {
    title: "EV Station Finder",
    description: "A comprehensive network for electric vehicle owners to find, book, and navigate to charging stations in real-time.",
    tags: ["Next.js", "Google Maps", "Firebase", "Tailwind"],
    github: "#",
    live: "#",
    image: "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&q=80&w=800",
  },
];

export const Projects = () => {
  return (
    <section id="projects" className="section-padding">
      <SectionReveal className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Featured <span className="text-gradient">Projects</span></h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            A selection of my recent work in blockchain, AI, and full-stack development.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, idx) => (
            <motion.div
              key={project.title}
              whileHover={{ y: -10 }}
              className="glass-card overflow-hidden group border-blue-500/10 hover:border-blue-500/40"
            >
              <div className="relative aspect-video overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-blue-900/60 opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center space-x-4 backdrop-blur-sm">
                  <a href={project.github} className="p-3 bg-white/10 backdrop-blur-md rounded-xl hover:bg-blue-600 transition-all hover:scale-110 border border-white/20">
                    <Code size={20} />
                  </a>
                  <a href={project.live} className="p-3 bg-white/10 backdrop-blur-md rounded-xl hover:bg-blue-600 transition-all hover:scale-110 border border-white/20">
                    <ExternalLink size={20} />
                  </a>
                </div>
              </div>

              <div className="p-8">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-2xl font-bold group-hover:text-blue-400 transition-colors">{project.title}</h3>
                  <div className="p-2 rounded-lg bg-blue-500/10">
                     <Box size={16} className="text-blue-400" />
                  </div>
                </div>
                <p className="text-gray-400 text-sm mb-6 leading-relaxed">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span key={tag} className="px-3 py-1 text-[10px] uppercase tracking-widest font-bold bg-blue-500/5 text-blue-400/80 rounded-md border border-blue-500/10">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </SectionReveal>
    </section>
  );
};
