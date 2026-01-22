import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { NavItem } from '../types';

const navItems: NavItem[] = [
  { label: 'About Me', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Tech Insights', href: '#blog' },
];

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      const scrollPosition = window.scrollY + 150; 
      for (const item of navItems) {
        const sectionId = item.href.substring(1);
        const element = document.getElementById(sectionId);
        if (element) {
          const offsetTop = element.offsetTop;
          const offsetHeight = element.offsetHeight;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(sectionId);
            return;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock Body Scroll when menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [isMenuOpen]);

  return (
    <>
      <header 
        className={`fixed top-0 left-0 w-full z-50 px-6 py-5 md:px-12 flex justify-between items-center transition-all duration-300 ${
          scrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'
        }`}
      >
        {/* Logo - DIGANTI DENGAN IMAGE */}
        <a href="#" className="flex items-center gap-2 group relative z-50">
          <div className="w-10 h-10 flex items-center justify-center rounded-sm transition-transform group-hover:scale-105">
            <img 
              src="/images/logo.png" 
              alt="Harth Logo" 
              className="w-full h-full object-contain"
            />
          </div>
          {/* Opsional: Jika ingin tetap menampilkan teks 'Harth.' di sebelah logo, biarkan baris ini. Jika tidak, hapus saja. */}
          <span className="font-bold tracking-tight text-charcoal text-xl">Harth.</span>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex gap-8 items-center">
          {navItems.map((item) => {
            const isActive = activeSection === item.href.substring(1);
            return (
              <a
                key={item.label}
                href={item.href}
                className={`text-sm font-medium transition-colors relative group ${isActive ? 'text-charcoal' : 'text-gray-500 hover:text-charcoal'}`}
              >
                {item.label}
                <span className={`absolute -bottom-1 left-0 h-0.5 bg-charcoal transition-all duration-300 ${isActive ? 'w-full' : 'w-0 group-hover:w-full'}`}></span>
              </a>
            );
          })}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden md:flex">
          <a href="#contact" className="group flex items-center gap-1 text-sm font-bold border-b border-charcoal pb-0.5 hover:opacity-70 transition-opacity">
            Book A Call
            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </div>

        {/* Mobile Menu Toggle Button */}
        <button 
          className="md:hidden relative z-50 p-2 -mr-2 text-charcoal focus:outline-none"
          onClick={() => setIsMenuOpen(true)}
          aria-label="Open menu"
        >
          <Menu className="w-6 h-6" />
        </button>
      </header>

      {/* MOBILE MENU OVERLAY (TETAP SAMA SEPERTI SEBELUMNYA) */}
      <div 
        className={`fixed inset-0 bg-[#F3F3F3] z-[100] flex flex-col justify-center items-center gap-8 transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${
          isMenuOpen 
            ? 'opacity-100 visible translate-y-0' 
            : 'opacity-0 invisible -translate-y-4'
        }`}
      >
        {/* Tombol Close */}
        <button 
          className="absolute top-6 right-6 p-2 text-charcoal hover:bg-gray-200 rounded-full transition-colors"
          onClick={() => setIsMenuOpen(false)}
          aria-label="Close menu"
        >
          <X className="w-8 h-8" />
        </button>

        {/* Nav Items */}
        <nav className="flex flex-col items-center gap-6 w-full px-6">
          {navItems.map((item, idx) => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => setIsMenuOpen(false)}
              className={`text-3xl md:text-4xl font-light tracking-tight w-full text-center py-2 transition-all duration-500 ${
                isMenuOpen ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
              } ${activeSection === item.href.substring(1) ? 'text-charcoal font-medium' : 'text-gray-400'}`}
              style={{ transitionDelay: `${100 + (idx * 50)}ms` }}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Bottom CTA in Menu */}
        <div 
          className={`mt-8 flex flex-col items-center transition-all duration-700 delay-300 ${
            isMenuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="w-12 h-[1px] bg-gray-300 mb-8"></div>
          <a 
            href="#contact" 
            onClick={() => setIsMenuOpen(false)}
            className="text-lg font-bold flex items-center gap-2 text-charcoal border-b-2 border-charcoal pb-1 active:opacity-70"
          >
            Let's Collaborate <ArrowUpRight className="w-5 h-5" />
          </a>
        </div>
      </div>
    </>
  );
};

export default Header;