import React from 'react';
// Hapus import yang error
// import { ReactLenis } from '@studio-freight/react-lenis'; 

// Ganti dengan komponen baru kita
import SmoothScroll from './components/SmoothScroll';

import Header from './components/Header';
import Hero from './components/Hero';
import VerticalSidebar from './components/VerticalSidebar';
import PortfolioSection from './components/PortfolioSection';
import ServicesSection from './components/ServicesSection';
import BlogSection from './components/BlogSection';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    // Gunakan SmoothScroll sebagai wrapper utama
    <SmoothScroll>
      <div className="relative bg-[#FFFFFF] min-h-screen text-charcoal font-sans selection:bg-charcoal selection:text-white">
        <Header />
        <VerticalSidebar />
        <main className="flex flex-col">
          <Hero />
          <ServicesSection />
          <PortfolioSection />
          <BlogSection />
        </main>
        <Footer />
      </div>
    </SmoothScroll>
  );
};

export default App;