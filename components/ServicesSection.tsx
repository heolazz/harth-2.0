import React from 'react';
import { PenTool, Database, Monitor, Smartphone } from 'lucide-react'; 
import { motion } from 'framer-motion'; 
import { Service } from '../types';
import { ScrollReveal } from './ScrollReveal'; 

const services: Service[] = [
  {
    title: "Progressive Web Apps",
    description: "Building installable, offline-first web applications that feel native on any device (e.g. Lumina Focus, VaultMusic).",
    icon: <Smartphone strokeWidth={1.5} />
  },
  {
    title: "Full-Stack Development",
    description: "End-to-end solutions using React, TypeScript, and Supabase for secure, scalable backends.",
    icon: <Database strokeWidth={1.5} />
  },
  {
    title: "Interactive UI Engineering",
    description: "Complex interactions and animations using Framer Motion and modern CSS architecture.",
    icon: <Monitor strokeWidth={1.5} />
  },
  {
    title: "Product Design",
    description: "From wireframing to visual fidelity. Crafting user-centric interfaces with a focus on usability and aesthetics.",
    icon: <PenTool strokeWidth={1.5} />
  }
];

const ServiceCard: React.FC<{ service: Service; index: number }> = ({ service, index }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="
        group relative flex flex-col justify-between overflow-hidden
        h-full p-8 md:p-10
        bg-white rounded-xs
        border border-gray-100 hover:border-gray-200
        shadow-sm hover:shadow-xl transition-shadow duration-500
      "
    >
      <div className="absolute top-0 left-0 w-full h-[3px] bg-charcoal scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left z-10" />

      <div>
        {/* Header: Icon & Number */}
        <div className="flex justify-between items-start mb-8">
          <div className="
            w-14 h-14 rounded-xl flex items-center justify-center 
            bg-gray-50 text-charcoal 
            /* Ikon TIDAK berubah warna saat hover, hanya scale sedikit */
            transition-transform duration-500 group-hover:scale-105
          ">
            {React.cloneElement(service.icon as React.ReactElement, { className: "w-7 h-7" })}
          </div>
          
          {/* Nomor Dekoratif */}
          <span className="text-5xl font-bold text-gray-100 font-sans select-none group-hover:text-gray-200 transition-colors duration-300">
            0{index + 1}
          </span>
        </div>
        
        {/* Content */}
        <h3 className="text-2xl font-medium mb-4 text-charcoal group-hover:translate-x-1 transition-transform duration-300">
          {service.title}
        </h3>
        <p className="text-sm text-gray-500 leading-relaxed">
          {service.description}
        </p>
      </div>

    </motion.div>
  );
};

const ServicesSection: React.FC = () => {
  return (
    <section id="services" className="py-24 lg:py-32 px-6 md:px-12 lg:px-32 bg-white overflow-hidden">
      <div className="max-w-[1440px] mx-auto">
        
        {/* Section Header */}
        <ScrollReveal>
          <div className="mb-20 md:mb-28">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-gray-400 mb-4 block">
              What I Do
            </span>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-light text-charcoal leading-[1.1]">
                Engineering solutions <br />
                for <span className="font-serif italic font-medium">modern needs</span>.
              </h2>
              <p className="text-gray-500 max-w-sm text-sm md:text-base leading-relaxed md:pb-2">
                Combining technical depth with visual design to create digital products that stand out.
              </p>
            </div>
          </div>
        </ScrollReveal>

        {/* Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 lg:gap-8">
          {services.map((service, idx) => (
            <ServiceCard key={idx} service={service} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;