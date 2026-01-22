import React from 'react';
import { Mail, Instagram, Linkedin, Github, ChevronUp, HomeIcon } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer id="contact" className="bg-[#111] text-white pt-24 pb-12 px-6 md:px-12 lg:pl-32">
      <div className="flex flex-col lg:flex-row justify-between items-start gap-12 border-b border-gray-800 pb-16">
        <div className="max-w-xl">
          <h2 className="text-5xl md:text-7xl font-light mb-8">Let's build <br/> <span className="font-bold">something iconic</span></h2>
          {/* Ganti dengan email Anda */}
          <a href="mailto:harits.taqiy10@gmail.com" className="text-2xl md:text-3xl hover:text-gray-300 transition-colors border-b border-gray-700 pb-2 inline-flex items-center gap-4">
            <Mail className="w-8 h-8" />
            harits.taqiy10@gmail.com
          </a>
        </div>
        <div className="flex flex-col gap-8">
          <div>
            <h4 className="text-xs uppercase tracking-widest text-gray-500 mb-4">Navigation</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#about" className="text-gray-300 hover:text-white transition-colors">About Me</a></li>
              <li><a href="#services" className="text-gray-300 hover:text-white transition-colors">Services</a></li>
              <li><a href="#portfolio" className="text-gray-300 hover:text-white transition-colors">Portfolio</a></li>
              <li><a href="#blog" className="text-gray-300 hover:text-white transition-colors">Tech Insights</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-xs uppercase tracking-widest text-gray-500 mb-4">Socials</h4>
            <div className="flex gap-4">
              {/* Tambahkan link GitHub Anda */}
              <a href="https://github.com/heolazz" target="_blank" rel="noreferrer" className="w-10 h-10 border border-gray-700 flex items-center justify-center rounded-full hover:bg-white hover:text-black transition-all">
                <Github className="w-4 h-4" />
              </a>
              <a href="https://www.linkedin.com/in/harits-taqiy-wibowo-378930264" target="_blank" rel="noreferrer" className="w-10 h-10 border border-gray-700 flex items-center justify-center rounded-full hover:bg-white hover:text-black transition-all">
                <Linkedin className="w-4 h-4" />
              </a>
              <a href="https://www.instagram.com/harits.taqiy/" target="_blank" rel="noreferrer" className="w-10 h-10 border border-gray-700 flex items-center justify-center rounded-full hover:bg-white hover:text-black transition-all">
                <Instagram className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
      
      <div className="flex flex-col md:flex-row justify-between items-center pt-8 text-xs text-gray-600 gap-4">
        <p>&copy; 2026 Harth. Engineered with React & TypeScript.</p>
        
        <a href="#about" className="flex items-center gap-2 hover:text-white transition-colors cursor-pointer">
          Back to Top <ChevronUp className="w-3 h-3" />
        </a>
      </div>
    </footer>
  );
};

export default Footer;