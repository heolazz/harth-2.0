import React, { useRef } from 'react';
import { Project } from '../types';
import { ArrowUpRight, Github, ExternalLink, Layers } from 'lucide-react';
import { motion, useScroll, useTransform } from 'framer-motion'; 
import { ScrollReveal } from './ScrollReveal'; 

// --- Data Projects ---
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
    image: "https://github.com/user-attachments/assets/659fced2-4cc1-4106-959e-98df01cef59e",
    demoUrl: "https://aerotech-nu.vercel.app/",
    repoUrl: "https://github.com/heolazz/aerotech",
    techStack: ["React", "Firebase", "Three.js", "Framer Motion", "Tailwind"]
  }
];

/**
 * ProjectCard Component
 * * Renders an individual project card with scroll-driven animations.
 * The card fades in/out and scales slightly based on its position in the viewport.
 */
const ProjectCard: React.FC<{ project: Project }> = ({ project }) => {
  const cardRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "end start"]
  });

  /**
   * Animation Logic (Range 0 - 1):
   * 0.0 - 0.2: Fade In (Entry)
   * 0.2 - 0.8: Fully Visible (Active Viewport)
   * 0.8 - 1.0: Fade Out (Exit)
   */
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0.9, 1, 1, 0.9]);
  const y = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [50, 0, 0, 50]);

  return (
    <motion.div 
      ref={cardRef}
      style={{ opacity, scale, y }}
      className="group block flex flex-col h-full"
    >
      {/* Image Container */}
      <div className="relative overflow-hidden aspect-[16/10] bg-gray-100 mb-6 border border-gray-100 rounded-sm shadow-sm group-hover:shadow-xl transition-all duration-500">
        <a href={project.demoUrl} target="_blank" rel="noopener noreferrer" className="block w-full h-full overflow-hidden">
          <img 
            src={project.image} 
            alt={project.title} 
            loading="lazy"
            className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 transform group-hover:scale-105 cursor-pointer"
          />
        </a>
      </div>

      {/* Content Container */}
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

        {/* Tech Stack Badges */}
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

        {/* Action Buttons */}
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
  );
};

/**
 * PortfolioSection Component
 * * Displays a grid of selected projects with scroll-reveal animations.
 */
const PortfolioSection: React.FC = () => {
  return (
    <section id="portfolio" className="py-24 px-6 md:px-12 lg:pl-32 bg-white">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row justify-between items-end mb-16">
        <ScrollReveal width="100%">
          <div>
            <span className="text-xs uppercase tracking-widest text-gray-400 mb-2 block font-medium">Selected Works</span>
            <h2 className="text-4xl md:text-6xl font-light text-charcoal">Featured <span className="font-semibold">Projects</span></h2>
          </div>
        </ScrollReveal>
        
        <a 
          href="https://github.com/heolazz" 
          target="_blank" 
          rel="noreferrer" 
          className="hidden md:flex items-center gap-2 text-sm border-b border-gray-300 pb-1 hover:border-charcoal transition-colors mt-4 md:mt-0"
        >
          View GitHub Profile <ArrowUpRight className="w-4 h-4" />
        </a>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-24">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
      
      {/* Mobile Footer Link */}
      <div className="md:hidden mt-16 flex justify-center">
         <a 
          href="https://github.com/heolazz" 
          className="flex items-center gap-2 text-sm border-b border-gray-300 pb-1 hover:border-charcoal transition-colors"
        >
          View GitHub Profile <ArrowUpRight className="w-4 h-4" />
        </a>
      </div>
    </section>
  );
};

export default PortfolioSection;