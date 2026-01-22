import React from 'react';
import { Project } from '../types';
import { ArrowUpRight, Github, ExternalLink, Layers } from 'lucide-react';
import { motion } from 'framer-motion'; 
import { ScrollReveal } from './ScrollReveal'; 

const projects: Project[] = [
  {
    id: 1,
    title: "Lumina Focus",
    category: "Productivity PWA",
    image: "https://github.com/user-attachments/assets/2c54d063-f4bc-433a-9631-6a4d36ba434a",
    demoUrl: "https://lumina-focus-2.vercel.app/",
    repoUrl: "https://github.com/heolazz/lumina-focus",
    techStack: ["React 19", "TypeScript", "Tailwind CSS", "Supabase", "PWA", "Vite"]
  },
  {
    id: 2,
    title: "Zenith Self Organizer",
    category: "Personal Finance Management App",
    image: "https://github.com/user-attachments/assets/0394b33e-0858-4f1c-ad15-cf4d1b9718e2",
    demoUrl: "https://selfhabits.vercel.app/",
    repoUrl: "https://github.com/heolazz/selfhabits",
    techStack: ["React", "Recharts", "Supabase Auth", "PostgreSQL", "Tailwind", "Lucide UI"]
  },
  {
    id: 3,
    title: "VaultMusic",
    category: "Web Music Player",
    image: "https://github.com/user-attachments/assets/6794c731-1af1-4c8e-b98a-776d61a85359",
    demoUrl: "https://vaultmusic.vercel.app/",
    repoUrl: "https://github.com/heolazz/vault",
    techStack: ["React", "IndexedDB", "Web Audio API", "Zustand", "Virtualization", "PWA"]
  },
  {
    id: 4,
    title: "AeroTech Indonesia",
    category: "Drone E-commerce Platform",
    // IMAGE UPDATED HERE
    image: "https://github.com/user-attachments/assets/659fced2-4cc1-4106-959e-98df01cef59e",
    demoUrl: "https://aerotech-nu.vercel.app/",
    repoUrl: "https://github.com/heolazz/aerotech",
    techStack: ["React", "Firebase", "Three.js", "Framer Motion", "Tailwind"]
  }
];

// Animasi Stagger Container
const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

// Animasi Item
const item = {
  hidden: { opacity: 0, y: 50 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.25, 0.25, 0, 1] } }
};

const PortfolioSection: React.FC = () => {
  return (
    <section id="portfolio" className="py-24 px-6 md:px-12 lg:pl-32 bg-white">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row justify-between items-end mb-16">
        <ScrollReveal width="100%">
          <div>
            <span className="text-xs uppercase tracking-widest text-gray-400 mb-2 block">Selected Works</span>
            <h2 className="text-4xl md:text-6xl font-light text-charcoal">Featured <span className="font-semibold">Projects</span></h2>
          </div>
        </ScrollReveal>
        
        <a href="https://github.com/heolazz" target="_blank" rel="noreferrer" className="hidden md:flex items-center gap-2 text-sm border-b border-gray-300 pb-1 hover:border-charcoal transition-colors mt-4 md:mt-0">
          View GitHub Profile <ArrowUpRight className="w-4 h-4" />
        </a>
      </div>

      {/* Grid Projects */}
      <motion.div 
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-100px" }}
        className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-24"
      >
        {projects.map((project) => (
          <motion.div key={project.id} variants={item} className="group block flex flex-col h-full">
            
            {/* 1. Image Card Area (Tanpa Overlay Tombol) */}
            <div className="relative overflow-hidden aspect-[16/10] bg-gray-100 mb-6 border border-gray-100 rounded-sm shadow-sm group-hover:shadow-md transition-shadow duration-500">
              <a href={project.demoUrl} target="_blank" rel="noopener noreferrer">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 transform group-hover:scale-105 cursor-pointer"
                />
              </a>
            </div>

            {/* 2. Project Details & Actions */}
            <div className="flex flex-col flex-grow">
              <div className="mb-3">
                <h3 className="text-2xl font-medium text-charcoal mb-1 group-hover:text-gray-600 transition-colors">
                  <a href={project.demoUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                    {project.title}
                  </a>
                </h3>
                <p className="text-sm text-gray-500 flex items-center gap-2">
                  <Layers className="w-3 h-3" /> {project.category}
                </p>
              </div>

              {/* 3. Detailed Tech Stack Badges */}
              <div className="flex flex-wrap gap-2 mb-6">
                {project.techStack?.map((tech, idx) => (
                  <span 
                    key={idx} 
                    className="text-[10px] uppercase font-bold tracking-wide text-gray-500 bg-gray-50 border border-gray-200 px-3 py-1.5 rounded-sm hover:border-charcoal hover:text-charcoal transition-colors cursor-default"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* 4. Action Buttons (PERMANENTLY VISIBLE) */}
              <div className="mt-auto flex gap-4 pt-4 border-t border-gray-100">
                {project.demoUrl && (
                  <a 
                    href={project.demoUrl} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex-1 bg-charcoal text-white text-xs font-bold uppercase tracking-wider py-3 rounded-sm hover:bg-gray-800 transition-all active:scale-95 flex items-center justify-center gap-2 shadow-sm"
                  >
                    Live Demo <ExternalLink className="w-3 h-3" />
                  </a>
                )}
                
                {project.repoUrl && (
                  <a 
                    href={project.repoUrl} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex-1 border border-gray-300 text-charcoal text-xs font-bold uppercase tracking-wider py-3 rounded-sm hover:border-charcoal hover:bg-gray-50 transition-all active:scale-95 flex items-center justify-center gap-2"
                  >
                    Code <Github className="w-3 h-3" />
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
      
      {/* Mobile Footer Link */}
      <div className="md:hidden mt-16 flex justify-center">
         <a href="https://github.com/heolazz" className="flex items-center gap-2 text-sm border-b border-gray-300 pb-1 hover:border-charcoal transition-colors">
          View GitHub Profile <ArrowUpRight className="w-4 h-4" />
        </a>
      </div>
    </section>
  );
};

export default PortfolioSection;