import React from "react";
import { SectionReveal } from "./SectionReveal";
import { Award, ShieldCheck, Cloud } from "lucide-react";

const certifications = [
  {
    title: "CISCO AI Certifications",
    issuer: "CISCO",
    icon: <ShieldCheck className="text-blue-400" />,
    color: "bg-blue-500/10",
  },
  {
    title: "Goldman Sachs Simulation",
    issuer: "Forage",
    icon: <Award className="text-blue-400" />,
    color: "bg-blue-500/10",
  },
  {
    title: "AWS Cloud Practitioner",
    issuer: "Amazon Web Services",
    icon: <Cloud className="text-blue-400" />,
    color: "bg-blue-500/10",
  },
];

export const Certifications = () => {
  return (
    <section className="section-padding">
      <SectionReveal className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Certifications & <span className="text-gradient">Recognitions</span></h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {certifications.map((cert, idx) => (
            <div key={idx} className="glass-card p-8 group hover:border-blue-500/30 transition-all">
              <div className={`w-14 h-14 rounded-2xl ${cert.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                {cert.icon}
              </div>
              <h3 className="text-xl font-bold mb-2">{cert.title}</h3>
              <p className="text-gray-500">{cert.issuer}</p>
            </div>
          ))}
        </div>
      </SectionReveal>
    </section>
  );
};
