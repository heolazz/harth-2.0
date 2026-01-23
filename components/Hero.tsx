import React, { useRef } from 'react';
import { ArrowDown } from 'lucide-react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';

// --- Komponen Logo Tech Stack ---
const TechLogos = () => (
  <div className="flex flex-wrap gap-6 items-center justify-start">
    {['reactjs', 'typescriptlang', 'tailwindcss', 'supabase', 'vuejs', 'laravel'].map((tech) => (
      <div key={tech} className="group relative flex flex-col items-center">
        <img 
          src={`https://www.vectorlogo.zone/logos/${tech}/${tech}-icon.svg`} 
          alt={tech} 
          className="w-6 h-6 md:w-8 md:h-8 grayscale group-hover:grayscale-0 group-hover:brightness-100 transition-all duration-300 cursor-pointer" 
        />
        <span className="absolute -bottom-6 text-[10px] font-bold opacity-0 group-hover:opacity-100 transition-opacity uppercase tracking-wider text-charcoal">
          {tech.replace('js', '').replace('lang', '')}
        </span>
      </div>
    ))}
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
  const containerRef = useRef(null);

  // --- LOGIKA SCROLL EXIT (Peachweb Style) ---
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  // OPTIMASI PHYSICS: Mengurangi stiffness agar lebih 'loose' dan smooth di layar sentuh
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 60,  // Diturunkan dari 80 (agar tidak terlalu kaku fighting native scroll)
    damping: 20,    // Diturunkan dari 25
    restDelta: 0.001
  });

  const leftX = useTransform(smoothProgress, [0, 1], [0, -600]);
  const rightX = useTransform(smoothProgress, [0, 1], [0, 600]);
  const contentOpacity = useTransform(smoothProgress, [0, 0.5], [1, 0]);

  const revealOpacity = useTransform(smoothProgress, [0.1, 0.4, 0.9], [0, 1, 0]);
  const revealY = useTransform(smoothProgress, [0.3, 1], [50, -50]);

  return (
    <section 
      id="about" 
      ref={containerRef}
      className="relative min-h-[150vh] pt-12 md:pt-16 pb-12 px-6 md:px-12 lg:pl-32 overflow-hidden flex flex-col bg-white"
    >
      {/* DECORATIVE REVEAL TEXT */}
      <motion.div
        style={{ opacity: revealOpacity, y: revealY }}
        // OPTIMASI: Tambahkan will-change-transform
        className="absolute bottom-48 lg:bottom-32 xl:bottom-32 left-6 md:left-24 lg:left-1/2 lg:-translate-x-1/2 z-0 pointer-events-none will-change-transform"
      >
        <div className="flex flex-col">
          <span className="text-[9vw] md:text-[5vw] font-black text-gray-300 uppercase leading-none italic select-none">
            Keep Rolling
          </span>
          <span className="text-[4vw] lg:text-[3vw] xl:text-[3vw] font-medium text-gray-200 uppercase tracking-[1em] ml-2">
            Enjoy The Process
          </span>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 h-full flex-grow relative z-10">
        
        {/* Left Content Area (FIXED + OPTIMIZED) */}
        <motion.div 
          style={{ x: leftX, opacity: contentOpacity }}
          // OPTIMASI: 'will-change-transform' sangat penting untuk iPad
          className={`
            will-change-transform 
            lg:col-span-6 
            flex flex-col 
            relative z-10 
            justify-start 
            pt-16 
            lg:pt-20 
            lg:justify-start 
            xl:pt-0 
            xl:justify-center 
            xl:-mt-64 
          `}
        >
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mb-8 lg:mb-16"
          >
            <span className="text-[10px] md:text-xs uppercase tracking-widest text-gray-400 mb-6 block font-medium">
              Powering My Builds
            </span>
            <TechLogos />
          </motion.div>

          <div className="relative overflow-hidden">
            <motion.h1 
              variants={textVariant}
              initial="hidden"
              animate="visible"
              // OPTIMASI: translate-z-0 memaksa GPU rendering pada teks besar
              className="text-[20vw] lg:text-[13rem] leading-[0.8] font-normal tracking-tighter text-charcoal select-none transform-gpu translate-z-0"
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
            <p className="text-lg md:text-xl text-gray-600 mt-6 pl-2 border-l-2 border-charcoal ml-1 max-w-md">
              — <span className="font-semibold text-charcoal">Web Developer</span> specializing in Frontend & UI Engineering.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5, duration: 1 }}
            className="mt-10 md:mt-14 lg:mt-16"
          >
            <a 
              href="#services" 
              className="flex items-center gap-2 text-xs font-bold text-gray-500 cursor-pointer hover:text-charcoal transition-colors group w-fit uppercase tracking-widest"
            >
              <span>Explore my stack</span>
              <ArrowDown className="w-3 h-3 group-hover:translate-y-1 transition-transform" />
            </a>
          </motion.div>
        </motion.div>

        {/* --- RIGHT IMAGE AREA (OPTIMIZED) --- */}
        <motion.div 
          style={{ x: rightX, opacity: contentOpacity }}
          // OPTIMASI: 'will-change-transform' agar pergerakan gambar ke kanan mulus
          className={`
            will-change-transform
            lg:col-span-6 relative flex items-center justify-center
            h-[70vh] -mt-80 
            lg:h-[70vh] lg:-mt-0 
            xl:h-[80vh] xl:mt-0 xl:items-end 
          `}
        >
           {/* Abstract shape background - PENYEBAB UTAMA LAG DI IPAD */}
           <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 0.3, scale: 1 }}
              transition={{ duration: 1.5, ease: "easeOut" }}
              // OPTIMASI BESAR: 'transform-gpu' + 'backface-hidden'
              // Blur besar sangat berat di layar retina, kita paksa GPU yang handle
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-gradient-to-tr from-gray-200 to-transparent rounded-full blur-3xl -z-10 transform-gpu backface-hidden"
           />
           
           <div className={`
             w-full h-full flex items-end justify-center 
             lg:justify-end overflow-hidden
             will-change-transform
           `}>
             <motion.img 
                initial={{ y: 100, opacity: 0, scale: 1.1 }}
                animate={{ y: 0, opacity: 1, scale: 1 }}
                transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.5 }}
                src="/images/portrait-harth2.png" 
                alt="Portrait of Harth" 
                // OPTIMASI: transform-gpu pada gambar
                className={`
                  transform-gpu
                  grayscale contrast-110 object-cover object-bottom
                  h-[85%] w-auto 
                  lg:h-full lg:object-contain 
                  xl:max-h-[90vh]
                `}
                style={{ 
                  WebkitMaskImage: 'linear-gradient(to bottom, black 80%, transparent 100%)',
                  maskImage: 'linear-gradient(to bottom, black 80%, transparent 100%)'
                }}
             />
           </div>
        </motion.div>
      </div>
      
      {/* Mobile Scroll Indicator */}
      <motion.div style={{ opacity: contentOpacity }} className="lg:hidden flex justify-center mt-8 text-gray-400">
        <ArrowDown className="w-6 h-6 animate-bounce" />
      </motion.div>
    </section>
  );
};

export default Hero;