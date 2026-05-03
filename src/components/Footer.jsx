import React from "react";

export const Footer = () => {
  return (
    <footer className="py-12 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
        <div>
          <p className="text-gray-500 text-xs uppercase tracking-[0.3em] font-mono mb-2">
            System Status: <span className="text-blue-500 animate-pulse">Online</span>
          </p>
          <p className="text-gray-500 text-sm">
            © 2025 <span className="text-white font-medium">Sanjay Kumaar</span>. All rights reserved.
          </p>
        </div>
        
        <div className="flex space-x-8 text-sm text-gray-500">
          <a href="#home" className="hover:text-blue-400 transition-colors">Home</a>
          <a href="#about" className="hover:text-blue-400 transition-colors">About</a>
          <a href="#projects" className="hover:text-blue-400 transition-colors">Projects</a>
          <a href="#contact" className="hover:text-blue-400 transition-colors">Contact</a>
        </div>
      </div>
    </footer>
  );
};
