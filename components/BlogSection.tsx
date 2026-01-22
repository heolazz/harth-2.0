import React, { useState } from 'react';
import { ArrowRight, Code2, Database, Globe, Layers, Cpu, Cloud } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { ScrollReveal } from './ScrollReveal';

// Helper URL Logo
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

// Data Tech Stack
const techCategories = [
  {
    id: 'frontend',
    label: 'Frontend',
    title: "Modern Frontend Ecosystem",
    description: "Creating responsive, interactive, and performant user interfaces using the latest component-based libraries and styling engines.",
    icon: <Globe className="w-5 h-5" />,
    stack: ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Vue", "Tailwind"]
  },
  {
    id: 'backend',
    label: 'Backend',
    title: "Robust Backend Architecture",
    description: "Designing scalable APIs and secure server-side logic to handle complex business processes and data management.",
    icon: <Cpu className="w-5 h-5" />,
    stack: ["PHP", "Laravel", "PostgreSQL"]
  },
  {
    id: 'cloud',
    label: 'Cloud & Services',
    title: "Serverless & Realtime",
    description: "Leveraging Backend-as-a-Service (BaaS) for realtime databases, authentication, and instant deployment.",
    icon: <Cloud className="w-5 h-5" />,
    stack: ["Firebase", "Supabase"]
  }
];

const BlogSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState(techCategories[0].id);

  // Cari data active tab
  const activeContent = techCategories.find(c => c.id === activeTab) || techCategories[0];

  return (
    <section id="blog" className="py-24 px-6 md:px-12 lg:pl-32 bg-[#F3F3F3]">
      <div className="max-w-6xl mx-auto">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-16">
          <ScrollReveal>
            <div>
              <span className="text-xs uppercase tracking-widest text-gray-400 mb-2 block">My Arsenal</span>
              <h2 className="text-4xl md:text-6xl font-light text-charcoal">Tech <span className="font-semibold">Stack</span></h2>
            </div>
          </ScrollReveal>
        </div>

        {/* LAYOUT BARU: Tabbed Interface */}
        <div className="flex flex-col lg:flex-row gap-12">
          
          {/* 1. Sidebar Tabs */}
          <div className="lg:w-1/3 flex flex-col gap-4">
            {techCategories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveTab(category.id)}
                className={`group flex items-center justify-between p-6 text-left border transition-all duration-300 rounded-sm ${
                  activeTab === category.id
                    ? 'bg-white border-charcoal shadow-md scale-[1.02]'
                    : 'bg-transparent border-transparent hover:bg-white/50 hover:border-gray-200'
                }`}
              >
                <div className="flex items-center gap-4">
                  <div className={`p-2 rounded-sm transition-colors ${activeTab === category.id ? 'bg-charcoal text-white' : 'bg-gray-200 text-gray-500'}`}>
                    {category.icon}
                  </div>
                  <span className={`text-lg font-medium ${activeTab === category.id ? 'text-charcoal' : 'text-gray-400 group-hover:text-charcoal'}`}>
                    {category.label}
                  </span>
                </div>
                {activeTab === category.id && (
                  <ArrowRight className="w-5 h-5 text-charcoal" />
                )}
              </button>
            ))}
          </div>

          {/* 2. Content Area (Animate Presence untuk transisi halus) */}
          <div className="lg:w-2/3">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeContent.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="bg-white p-8 md:p-12 rounded-sm border border-gray-100 shadow-sm min-h-[400px] flex flex-col"
              >
                {/* Judul Kategori */}
                <div className="mb-8">
                  <h3 className="text-3xl font-light text-charcoal mb-4">{activeContent.title}</h3>
                  <p className="text-gray-500 leading-relaxed max-w-xl">
                    {activeContent.description}
                  </p>
                </div>

                {/* Grid Logo */}
                <div className="flex flex-wrap gap-x-8 gap-y-8 mt-auto pt-8 border-t border-gray-100">
                  {activeContent.stack.map((tech) => (
                    <div key={tech} className="group/icon flex flex-col items-center gap-3">
                      <div className="relative w-16 h-16 flex items-center justify-center bg-gray-50 rounded-xl group-hover/icon:bg-white group-hover/icon:shadow-lg transition-all duration-300 border border-transparent group-hover/icon:border-gray-100">
                        <img 
                          src={getLogo(tech)} 
                          alt={tech} 
                          // CLASSNAME YANG ANDA MINTA
                          className="w-10 h-10 object-contain grayscale group-hover/icon:grayscale-0 group-hover/icon:opacity-100 transition-all duration-300"
                          title={tech}
                        />
                      </div>
                      <span className="text-xs font-medium text-gray-400 group-hover/icon:text-charcoal transition-colors">
                        {tech}
                      </span>
                    </div>
                  ))}
                </div>

              </motion.div>
            </AnimatePresence>
          </div>

        </div>

        {/* Footer Link */}
        <div className="md:hidden mt-12 flex justify-center">
          <a href="#contact" className="flex items-center gap-2 text-sm border-b border-gray-300 pb-1 hover:border-charcoal transition-colors">
            Start a project <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default BlogSection;