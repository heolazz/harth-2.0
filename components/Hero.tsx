import React from 'react';
import { ArrowDown } from 'lucide-react';
import { motion } from 'framer-motion';

// --- Komponen Logo Tech Stack ---
const TechLogos = () => (
  <div className="flex flex-wrap gap-4 md:gap-6 items-center justify-start">
    {/* React */}
    <div className="group relative flex flex-col items-center">
      <img 
        src="https://www.vectorlogo.zone/logos/reactjs/reactjs-icon.svg" 
        alt="React" 
        className="w-6 h-6 md:w-8 md:h-8 grayscale brightness-50 group-hover:grayscale-0 group-hover:brightness-100 transition-all duration-300 cursor-pointer" 
      />
      <span className="absolute -bottom-6 text-[10px] font-bold opacity-0 group-hover:opacity-100 transition-opacity uppercase tracking-wider text-charcoal">React</span>
    </div>

    {/* TypeScript */}
    <div className="group relative flex flex-col items-center">
      <img 
        src="https://www.vectorlogo.zone/logos/typescriptlang/typescriptlang-icon.svg" 
        alt="TypeScript" 
        className="w-6 h-6 md:w-8 md:h-8 grayscale brightness-50 group-hover:grayscale-0 group-hover:brightness-100 transition-all duration-300 cursor-pointer" 
      />
      <span className="absolute -bottom-6 text-[10px] font-bold opacity-0 group-hover:opacity-100 transition-opacity uppercase tracking-wider text-charcoal">TS</span>
    </div>

    {/* Tailwind CSS */}
    <div className="group relative flex flex-col items-center">
      <img 
        src="https://www.vectorlogo.zone/logos/tailwindcss/tailwindcss-icon.svg" 
        alt="Tailwind CSS" 
        className="w-6 h-6 md:w-8 md:h-8 grayscale brightness-50 group-hover:grayscale-0 group-hover:brightness-100 transition-all duration-300 cursor-pointer" 
      />
      <span className="absolute -bottom-6 text-[10px] font-bold opacity-0 group-hover:opacity-100 transition-opacity uppercase tracking-wider text-charcoal">Tailwind</span>
    </div>

    {/* Supabase */}
    <div className="group relative flex flex-col items-center">
      <img 
        src="https://www.vectorlogo.zone/logos/supabase/supabase-icon.svg" 
        alt="Supabase" 
        className="w-6 h-6 md:w-8 md:h-8 grayscale brightness-50 group-hover:grayscale-0 group-hover:brightness-100 transition-all duration-300 cursor-pointer" 
      />
      <span className="absolute -bottom-6 text-[10px] font-bold opacity-0 group-hover:opacity-100 transition-opacity uppercase tracking-wider text-charcoal">Supabase</span>
    </div>

    {/* Vite */}
    <div className="group relative flex flex-col items-center">
      <img 
        src="https://www.vectorlogo.zone/logos/vitejsdev/vitejsdev-icon.svg" 
        alt="Vite" 
        className="w-6 h-6 md:w-8 md:h-8 grayscale brightness-50 group-hover:grayscale-0 group-hover:brightness-100 transition-all duration-300 cursor-pointer" 
      />
      <span className="absolute -bottom-6 text-[10px] font-bold opacity-0 group-hover:opacity-100 transition-opacity uppercase tracking-wider text-charcoal">Vite</span>
    </div>
    
     {/* Laravel */}
    <div className="group relative flex flex-col items-center">
      <img 
        src="https://www.vectorlogo.zone/logos/laravel/laravel-icon.svg" 
        alt="Laravel" 
        className="w-6 h-6 md:w-8 md:h-8 grayscale brightness-50 group-hover:grayscale-0 group-hover:brightness-100 transition-all duration-300 cursor-pointer" 
      />
      <span className="absolute -bottom-6 text-[10px] font-bold opacity-0 group-hover:opacity-100 transition-opacity uppercase tracking-wider text-charcoal">Laravel</span>
    </div>
  </div>
);

const textVariant = {
  hidden: { y: 100, opacity: 0 },
  visible: { 
    y: 0, 
    opacity: 1,
    transition: { duration: 1, ease: [0.22, 1, 0.36, 1] } 
  }
};

const Hero: React.FC = () => {
  return (
    <section id="about" className="relative min-h-screen pt-24 pb-12 px-6 md:px-12 lg:pl-32 overflow-hidden flex flex-col justify-between">
      
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 h-full flex-grow">
        
        {/* Left Content Area */}
        {/* lg:col-span-6 -> Membagi layar 50:50 pada Tablet Landscape */}
        <div className="lg:col-span-6 flex flex-col justify-center relative z-10 pt-10 lg:pt-0">
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mb-8 md:mb-12 lg:mb-20"
          >
            <span className="text-xs uppercase tracking-widest text-gray-400 mb-4 md:mb-6 block font-medium">Powering My Builds</span>
            <TechLogos />
          </motion.div>

          {/* Main Title - RESPONSIVE TYPOGRAPHY ADJUSTED */}
          <div className="relative overflow-hidden">
            <motion.h1 
              variants={textVariant}
              initial="hidden"
              animate="visible"
              // text-[20vw]  : Mobile
              // lg:text-[9rem]: Tablet Landscape / Laptop Kecil (Dikecilkan agar muat)
              // xl:text-[13rem]: Desktop Besar (Ukuran Asli)
              className="text-[20vw] lg:text-[9rem] xl:text-[13rem] leading-[0.8] font-normal tracking-tighter text-charcoal select-none"
            >
              Harth
            </motion.h1>
          </div>
          
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 1 }}
            className="overflow-hidden"
          >
            <p className="text-lg md:text-xl text-gray-600 mt-6 pl-2 border-l-2 border-charcoal ml-1 max-w-md lg:max-w-full">
              — <span className="font-semibold text-charcoal">Web Developer</span> specializing in Frontend & UI Engineering.
            </p>
          </motion.div>
          
          <motion.a 
            href="#services" 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5, duration: 1 }}
            className="absolute bottom-0 left-0 hidden lg:flex items-center gap-2 text-xs text-gray-500 cursor-pointer hover:text-charcoal transition-colors group"
          >
            <span>Explore my stack</span>
            <ArrowDown className="w-3 h-3 group-hover:translate-y-1 transition-transform" />
          </motion.a>

        </div>

        {/* Right Image Area */}
        <div className="lg:col-span-6 relative h-[50vh] lg:h-auto mt-8 lg:mt-0">
           <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 0.3, scale: 1 }}
              transition={{ duration: 1.5, ease: "easeOut" }}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-gradient-to-tr from-gray-200 to-transparent rounded-full blur-3xl -z-10"
           />
           
           <div className="w-full h-full flex items-end justify-center lg:justify-end overflow-hidden">
             <motion.img 
               initial={{ y: 100, opacity: 0, scale: 1.1 }}
               animate={{ y: 0, opacity: 1, scale: 1 }}
               transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.5 }}
               src="/images/portrait-harth2.png" 
               alt="Portrait of Harth" 
               className="grayscale contrast-110 object-cover h-full max-h-[90vh] w-auto lg:w-full lg:object-contain object-bottom mask-image-gradient"
               style={{ 
                 maskImage: 'linear-gradient(to bottom, black 80%, transparent 100%)',
                 WebkitMaskImage: 'linear-gradient(to bottom, black 80%, transparent 100%)'
               }}
             />
           </div>
        </div>
      </div>
      
      <a href="#services" className="lg:hidden flex justify-center mt-8 text-gray-400">
        <ArrowDown className="w-6 h-6 animate-bounce" />
      </a>
    </section>
  );
};

export default Hero;