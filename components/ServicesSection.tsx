import React, { useRef } from 'react';
import { PenTool, Database, Monitor, Smartphone } from 'lucide-react'; 
import { motion, useScroll, useTransform } from 'framer-motion'; 
import { Service } from '../types';
import { ScrollReveal } from './ScrollReveal'; 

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

// --- SUB-COMPONENT: ServiceCard ---
// Kita butuh komponen ini agar setiap kartu punya 'useScroll' sendiri
const ServiceCard: React.FC<{ service: Service; index: number }> = ({ service, index }) => {
  const cardRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: cardRef,
    // "start end" = Saat bagian ATAS kartu menyentuh bagian BAWAH layar (Mulai masuk)
    // "end start" = Saat bagian BAWAH kartu menyentuh bagian ATAS layar (Selesai keluar)
    offset: ["start end", "end start"] 
  });

  // LOGIKA FADE IN & FADE OUT:
  // 0% - 20% perjalanan : Fade In (0 ke 1)
  // 20% - 80% perjalanan: Tetap terlihat (1)
  // 80% - 100% perjalanan: Fade Out (1 ke 0)
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);
  
  // LOGIKA MOTION (GERAK):
  // Kartu bergerak sedikit dari bawah ke atas seiring scroll untuk kesan 'fluid'
  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);
  // Opsional: Scale effect (Membesar dikit pas di tengah)
  const scale = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0.8, 1, 1, 0.8]);

  return (
    <motion.div 
      ref={cardRef}
      style={{ opacity, y, scale }} // Pasang nilai dinamis di sini
      className="bg-white p-8 group border border-gray-100 hover:border-gray-200 shadow-sm hover:shadow-xl transition-shadow duration-500 h-full rounded-sm relative"
    >
      {/* Garis Aksen Hover */}
      <div className="absolute top-0 left-0 w-full h-[2px] bg-charcoal scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />

      <div className="w-12 h-12 bg-gray-50 flex items-center justify-center rounded-sm mb-6 text-charcoal group-hover:bg-charcoal group-hover:text-white transition-colors duration-300">
        {service.icon}
      </div>
      
      <h3 className="text-xl font-medium mb-4 text-charcoal">{service.title}</h3>
      <p className="text-sm text-gray-500 leading-relaxed">
        {service.description}
      </p>

      {/* Dekorasi Nomor */}
      <span className="absolute bottom-4 right-4 text-4xl font-bold text-gray-50 group-hover:text-gray-100 transition-colors select-none">
        0{index + 1}
      </span>
    </motion.div>
  );
};

// --- MAIN COMPONENT ---
const ServicesSection: React.FC = () => {
  return (
    <section id="services" className="py-24 px-6 md:px-12 lg:pl-32 bg-[#FFFFFF] overflow-hidden">
      <div className="max-w-6xl mx-auto">
        
        {/* Header Tetap Statis / Fade Up Biasa */}
        <ScrollReveal>
          <div className="mb-20">
            <span className="text-xs uppercase tracking-widest text-gray-400 mb-2 block font-medium">My Expertise</span>
            <h2 className="text-4xl md:text-6xl font-light text-charcoal max-w-2xl leading-tight">
              Engineering solutions for <span className="font-semibold italic">modern needs</span>.
            </h2>
          </div>
        </ScrollReveal>

        {/* Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4 gap-8">
          {services.map((service, idx) => (
            <ServiceCard key={idx} service={service} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;