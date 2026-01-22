import React from 'react';
import { PenTool, Database, Monitor, Smartphone } from 'lucide-react'; // Ganti icon Layout jadi Database atau Code
import { Service } from '../types';

const services: Service[] = [
  {
    title: "Progressive Web Apps (PWA)",
    description: "Building installable, offline-first web applications that feel native on any device (e.g. Lumina Focus, VaultMusic).",
    icon: <Smartphone className="w-6 h-6" />
  },
  {
    title: "Full-Stack Development",
    description: "End-to-end solutions using React, TypeScript, and Supabase for secure, scalable backends.",
    icon: <Database className="w-6 h-6" />
  },
  {
    title: "Interactive UI Engineering",
    description: "Complex interactions and animations using Framer Motion and modern CSS architecture.",
    icon: <Monitor className="w-6 h-6" />
  },
  {
    title: "Product Design",
    description: "From wireframing to visual fidelity. Crafting user-centric interfaces with a focus on usability and aesthetics.",
    icon: <PenTool className="w-6 h-6" />
  }
];

const ServicesSection: React.FC = () => {
  return (
    <section id="services" className="py-24 px-6 md:px-12 lg:pl-32 bg-[#FFFFFF]">
      <div className="max-w-6xl mx-auto">
        <div className="mb-20">
          <span className="text-xs uppercase tracking-widest text-gray-400 mb-2 block">My Expertise</span>
          <h2 className="text-4xl md:text-6xl font-light text-charcoal max-w-2xl">
            Engineering solutions for <span className="font-semibold italic">modern needs</span>.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, idx) => (
            <div key={idx} className="bg-white p-8 hover:-translate-y-2 transition-transform duration-300 border border-transparent hover:border-gray-200 shadow-sm hover:shadow-md h-full">
              <div className="w-12 h-12 bg-gray-100 flex items-center justify-center rounded-sm mb-6 text-charcoal">
                {service.icon}
              </div>
              <h3 className="text-xl font-medium mb-4 text-charcoal">{service.title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;