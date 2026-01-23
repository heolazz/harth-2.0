import React, { useRef, useState } from 'react';
import { Project } from '../types';
import { ArrowUpRight, Github } from 'lucide-react';
// Tambahkan useSpring di sini
import { motion, useScroll, useTransform, AnimatePresence, useSpring } from 'framer-motion';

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
    title: "Zenith Organizer",
    category: "Personal Finance Management App",
    image: "https://github.com/user-attachments/assets/dcc9c85a-2748-4e23-948c-76ddbd42d17d",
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
    title: "G-drone",
    category: "Drone E-commerce Platform",
    image: "https://github.com/user-attachments/assets/659fced2-4cc1-4106-959e-98df01cef59e",
    demoUrl: "https://aerotech-nu.vercel.app/",
    repoUrl: "https://github.com/heolazz/aerotech",
    techStack: ["React", "Firebase", "Three.js", "Framer Motion", "Tailwind"]
  }
];

// Perbaikan typo cconst -> const di bawah ini
const ProjectCard: React.FC<{ project: Project }> = ({ project }) => {
  const cardRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);

  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "end start"]
  });

  const yImage = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.1, 0.9, 1], [0, 1, 1, 0]);
  
  // Menggunakan useSpring yang sudah di-import
  const scale = useSpring(useTransform(scrollYProgress, [0, 0.1, 0.9, 1], [0.95, 1, 1, 0.95]), {
    stiffness: 100,
    damping: 30
  });

  return (
    <motion.div
      ref={cardRef}
      style={{ opacity, scale }}
      className="relative w-full mb-[10vh] lg:mb-[25vh] last:mb-0 group"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-16 items-center">
        <div className="lg:col-span-5 order-2 lg:order-1 px-2 lg:px-0">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          >
            <span className="text-[10px] uppercase tracking-[0.3em] text-gray-400 mb-4 block font-bold leading-none">
              {project.category}
            </span>

            <h3 className="text-[10vw] sm:text-[8vw] lg:text-[6vw] font-light tracking-tighter text-charcoal mb-8 leading-[0.9] break-words">
              {project.title.split(' ').map((word, i) => (
                <span key={i} className="inline-block lg:block overflow-hidden pb-2 lg:pb-4 mr-3 lg:mr-0">
                  <motion.span 
                    initial={{ y: "100%" }}
                    whileInView={{ y: 0 }}
                    transition={{ delay: i * 0.1, duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
                    className="inline-block"
                  >
                    {word}
                  </motion.span>
                </span>
              ))}
            </h3>

            <div className="flex flex-wrap gap-x-4 gap-y-2 mb-10">
              {project.techStack?.slice(0, 6).map((tech, idx) => (
                <span key={idx} className="text-[9px] lg:text-[10px] uppercase tracking-widest text-gray-500 border-b border-gray-200 pb-1 whitespace-nowrap">
                  {tech}
                </span>
              ))}
            </div>

            <div className="flex gap-8 items-center">
               <a href={project.demoUrl} target="_blank" rel="noreferrer" className="group/btn relative flex items-center gap-2 text-[10px] lg:text-xs font-bold uppercase tracking-[0.2em] pb-2 border-b-2 border-charcoal">
                  <span>Explore Site</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover/btn:-translate-y-1 group-hover/btn:translate-x-1" />
               </a>
               <a href={project.repoUrl} target="_blank" rel="noreferrer" className="text-gray-400 hover:text-charcoal transition-colors uppercase tracking-widest text-[9px] flex items-center gap-2">
                  Source <Github className="w-3 h-3" />
               </a>
            </div>
          </motion.div>
        </div>

        <div className="lg:col-span-7 order-1 lg:order-2">
          <div className="relative aspect-video lg:aspect-[16/10] overflow-hidden bg-gray-50 rounded-sm">
            <a href={project.demoUrl} target="_blank" rel="noreferrer">
                <motion.img
                  style={{ y: yImage, scale: 1.15 }}
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover grayscale-[0.2] group-hover:grayscale-0 transition-all duration-1000 ease-out"
                />
                
                <AnimatePresence>
                  {isHovered && (
                    <motion.div 
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0 }}
                      className="hidden lg:flex absolute inset-0 items-center justify-center pointer-events-none z-20"
                    >
                      <div className="w-24 h-24 bg-charcoal text-white rounded-full flex items-center justify-center text-[9px] font-bold uppercase tracking-[0.3em]">
                        View
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
            </a>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const PortfolioSection: React.FC = () => {
  return (
    <section id="portfolio" className="relative py-20 lg:py-[20vh] px-6 md:px-12 lg:px-32 bg-[#FBFBFB]">
      <div className="max-w-[1440px] mx-auto">
        <div className="mb-20 lg:mb-[20vh]">
          <span className="text-[9px] lg:text-[10px] uppercase tracking-[0.4em] text-gray-400 mb-6 lg:mb-8 block font-bold">
            Work Archive
          </span>
          <h2 className="text-[15vw] lg:text-[9vw] font-light leading-[0.8] tracking-tighter text-charcoal select-none">
            SELECTED <span className="italic font-serif opacity-60">works</span><br />
            <span className="font-semibold">& PROJECTS.</span>
          </h2>
        </div>

        <div className="flex flex-col relative">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default PortfolioSection;