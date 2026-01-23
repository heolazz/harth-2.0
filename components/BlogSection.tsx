import React, { useState } from 'react';
import { ArrowUpRight, Globe, Cpu, Cloud } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const getLogo = (name: string) => {
  const logos: { [key: string]: string } = {
    'HTML': 'https://www.vectorlogo.zone/logos/w3_html5/w3_html5-icon.svg',
    'CSS': 'https://www.vectorlogo.zone/logos/w3_css/w3_css-icon.svg',
    'JavaScript': 'https://www.vectorlogo.zone/logos/javascript/javascript-icon.svg',
    'TypeScript': 'https://www.vectorlogo.zone/logos/typescriptlang/typescriptlang-icon.svg',
    'React': 'https://www.vectorlogo.zone/logos/reactjs/reactjs-icon.svg',
    'Vue': 'https://www.vectorlogo.zone/logos/vuejs/vuejs-icon.svg',
    'PHP': 'https://www.vectorlogo.zone/logos/php/php-icon.svg',
    'Laravel': 'https://www.vectorlogo.zone/logos/laravel/laravel-icon.svg',
    'Tailwind': 'https://www.vectorlogo.zone/logos/tailwindcss/tailwindcss-icon.svg',
    'Firebase': 'https://www.vectorlogo.zone/logos/firebase/firebase-icon.svg',
    'PostgreSQL': 'https://www.vectorlogo.zone/logos/postgresql/postgresql-icon.svg',
    'Supabase': 'https://www.vectorlogo.zone/logos/supabase/supabase-icon.svg',
  };
  return logos[name] || '';
};

const techCategories = [
  {
    id: 'frontend',
    label: 'Frontend',
    title: "INTERFACE",
    description: "Architecting fluid user experiences with modern reactive frameworks and precise styling engines.",
    icon: <Globe className="w-4 h-4" />,
    stack: ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Vue", "Tailwind"]
  },
  {
    id: 'backend',
    label: 'Backend',
    title: "STRUCTURE",
    description: "Engineering robust server-side logic and scalable database architectures for complex data flows.",
    icon: <Cpu className="w-4 h-4" />,
    stack: ["PHP", "Laravel", "PostgreSQL"]
  },
  {
    id: 'cloud',
    label: 'Cloud & Services',
    title: "ECOSYSTEM",
    description: "Integrating realtime cloud services and serverless infrastructure for global scalability.",
    icon: <Cloud className="w-4 h-4" />,
    stack: ["Firebase", "Supabase"]
  }
];

const BlogSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState(techCategories[0].id);
  const activeContent = techCategories.find(c => c.id === activeTab) || techCategories[0];

  return (
    <section id="blog" className="py-[15vh] px-6 md:px-12 lg:px-32 bg-[#FBFBFB] overflow-hidden">
      <div className="max-w-[1440px] mx-auto">
        
        {/* Header - Editorial Style */}
        <div className="mb-[10vh]">
          <span className="text-[10px] uppercase tracking-[0.5em] text-gray-400 mb-6 block font-bold">
          TECHNICAL CAPABILITIES
          </span>
          <h2 className="text-[12vw] lg:text-[8vw] font-light leading-[0.8] tracking-tighter text-charcoal">
            THE <span className="italic font-serif opacity-60">arsenal</span><br />
            <span className="font-semibold">CORE STACK.</span>
          </h2>
        </div>

        <div className="flex flex-col lg:flex-row border-t border-gray-200">
          
          {/* Sidebar Navigation - Clean List */}
          <div className="lg:w-2/5 flex flex-col">
            {techCategories.map((category, index) => (
              <button
                key={category.id}
                onMouseEnter={() => setActiveTab(category.id)}
                className="group relative flex items-center justify-between py-10 border-b border-gray-200 text-left transition-all duration-500 overflow-hidden"
              >
                <div className="flex items-center gap-6 z-10">
                  <span className="text-xs font-serif italic text-gray-400">0{index + 1}</span>
                  <span className={`text-4xl lg:text-5xl font-light tracking-tighter transition-all duration-500 ${
                    activeTab === category.id ? 'pl-6 text-charcoal' : 'text-gray-300'
                  }`}>
                    {category.label.toUpperCase()}
                  </span>
                </div>
                
                {/* Visual Indicator Line */}
                <motion.div 
                  className={`h-full w-1 bg-charcoal absolute left-0 top-0 transition-transform duration-500 ${
                    activeTab === category.id ? 'scale-y-100' : 'scale-y-0'
                  }`} 
                />
                
                <ArrowUpRight className={`w-6 h-6 transition-all duration-500 mr-4 ${
                  activeTab === category.id ? 'opacity-100 rotate-0 text-charcoal' : 'opacity-0 -rotate-45'
                }`} />
              </button>
            ))}
          </div>

          {/* Content Area - Minimalist Focus */}
          <div className="lg:w-3/5 lg:pl-20 py-12 lg:py-20 min-h-[500px] flex flex-col justify-between">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -30 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="max-w-md">
                  <h3 className="text-[10px] uppercase tracking-[0.4em] text-gray-400 mb-6 font-bold flex items-center gap-2">
                    {activeContent.icon} {activeContent.title}
                  </h3>
                  <p className="text-2xl lg:text-3xl font-light text-charcoal leading-snug tracking-tight mb-16">
                    {activeContent.description}
                  </p>
                </div>

                {/* Staggered Icons Reveal */}
                <motion.div 
                  initial="hidden"
                  animate="show"
                  variants={{
                    hidden: { opacity: 0 },
                    show: {
                      opacity: 1,
                      transition: { staggerChildren: 0.05, delayChildren: 0.2 }
                    }
                  }}
                  className="grid grid-cols-4 sm:grid-cols-5 md:grid-cols-7 gap-10 lg:gap-14"
                >
                  {activeContent.stack.map((tech) => (
                    <motion.div 
                      key={tech}
                      variants={{
                        hidden: { opacity: 0, y: 20 },
                        show: { opacity: 1, y: 0 }
                      }}
                      className="group/icon relative flex flex-col items-center"
                    >
                      <div className="w-12 h-12 flex items-center justify-center grayscale opacity-40 hover:grayscale-0 hover:opacity-100 transition-all duration-700 hover:scale-125">
                        <img 
                          src={getLogo(tech)} 
                          alt={tech} 
                          className="w-full h-full object-contain"
                          title={tech}
                        />
                      </div>
                      <span className="absolute -bottom-6 text-[8px] font-bold uppercase tracking-widest opacity-0 group-hover/icon:opacity-100 transition-opacity whitespace-nowrap">
                        {tech}
                      </span>
                    </motion.div>
                  ))}
                </motion.div>
              </motion.div>
            </AnimatePresence>
            
            {/* CTA Link */}
            <motion.div 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="mt-20 lg:mt-0"
            >
              <a href="#contact" className="group flex items-center gap-4 text-[10px] font-bold uppercase tracking-[0.3em] text-gray-400 hover:text-charcoal transition-all">
                REQUEST CUSTOM SOLUTION 
                <span className="w-10 h-[1px] bg-gray-300 group-hover:w-16 group-hover:bg-charcoal transition-all" />
              </a>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default BlogSection;