import React, { useState } from "react";
import { motion } from "framer-motion";
import { SectionReveal } from "./SectionReveal";
import { Mail, Phone, Code, Globe, Send, CheckCircle, AlertCircle } from "lucide-react";
import emailjs from '@emailjs/browser';

export const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const [status, setStatus] = useState("idle"); // idle, sending, success, error

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus("sending");

    // Replace these with your actual EmailJS credentials
    const SERVICE_ID = "service_0hn18fd"; 
    const TEMPLATE_ID = "template_ksyfhii";
    const PUBLIC_KEY = "4w9bBjqFoOS97cjIi";

    const templateParams = {
      name: formData.name,
      email: formData.email,
      subject: formData.subject,
      message: formData.message,
    };

    emailjs.send(SERVICE_ID, TEMPLATE_ID, templateParams, PUBLIC_KEY)
      .then((response) => {
        console.log('SUCCESS!', response.status, response.text);
        setStatus("success");
        setFormData({ name: "", email: "", subject: "", message: "" });
        setTimeout(() => setStatus("idle"), 5000);
      }, (err) => {
        console.log('FAILED...', err);
        setStatus("error");
        setTimeout(() => setStatus("idle"), 5000);
      });
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <section id="contact" className="section-padding relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl -z-10 translate-x-1/2 translate-y-1/2" />
      
      <SectionReveal className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16">
          <div>
            <h2 className="text-4xl font-bold mb-6">Let's <span className="text-gradient">Connect</span></h2>
            <p className="text-gray-400 text-lg mb-12">
              I'm currently looking for new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
            </p>

            <div className="space-y-8">
              <div className="flex items-center space-x-6 group">
                <div className="w-12 h-12 rounded-full bg-blue-500/10 flex items-center justify-center text-blue-400 group-hover:bg-blue-500 group-hover:text-white transition-all">
                  <Mail size={24} />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Email</p>
                  <a href="mailto:sanjaykumaar772@gmail.com" className="text-lg font-bold hover:text-blue-400 transition-colors">sanjaykumaar772@gmail.com</a>
                </div>
              </div>
              
              <div className="flex items-center space-x-6 group">
                <div className="w-12 h-12 rounded-full bg-blue-500/10 flex items-center justify-center text-blue-400 group-hover:bg-blue-500 group-hover:text-white transition-all">
                  <Phone size={24} />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Phone</p>
                  <p className="text-lg font-bold">+91 93455 13549</p>
                </div>
              </div>

              <div className="flex space-x-4 pt-4">
                {[
                  { icon: <Code />, href: "#" },
                  { icon: <Globe />, href: "#" },
                ].map((social, i) => (
                  <a
                    key={i}
                    href={social.href}
                    className="w-12 h-12 rounded-xl glass flex items-center justify-center hover:bg-blue-500 transition-all hover:scale-110"
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="glass-card p-8">
            <form className="space-y-6" onSubmit={handleSubmit}>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-400">Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-blue-500 transition-colors"
                    placeholder="John Doe"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-400">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-blue-500 transition-colors"
                    placeholder="john@example.com"
                    required
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-400">Subject</label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-blue-500 transition-colors"
                  placeholder="Inquiry"
                  required
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-400">Message</label>
                <textarea
                  rows="4"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-blue-500 transition-colors resize-none"
                  placeholder="Your message here..."
                  required
                />
              </div>
              <button 
                type="submit" 
                disabled={status === "sending"}
                className={`btn-primary w-full flex items-center justify-center space-x-2 ${
                  status === "success" ? "bg-green-600 hover:bg-green-600" : 
                  status === "error" ? "bg-red-600 hover:bg-red-600" : ""
                }`}
              >
                {status === "idle" && (
                  <>
                    <span>Send Message</span>
                    <Send size={18} />
                  </>
                )}
                {status === "sending" && <span>Sending...</span>}
                {status === "success" && (
                  <>
                    <span>Message Sent!</span>
                    <CheckCircle size={18} />
                  </>
                )}
                {status === "error" && (
                  <>
                    <span>Failed to Send</span>
                    <AlertCircle size={18} />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </SectionReveal>
    </section>
  );
};
