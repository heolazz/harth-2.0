import React, { Suspense } from 'react';
import SmoothScroll from './components/SmoothScroll';
import Header from './components/Header';
import Hero from './components/Hero';

const ServicesSection = React.lazy(() => import('./components/ServicesSection'));
const PortfolioSection = React.lazy(() => import('./components/PortfolioSection'));
const BlogSection = React.lazy(() => import('./components/BlogSection'));
const VerticalSidebar = React.lazy(() => import('./components/VerticalSidebar'));
const Footer = React.lazy(() => import('./components/Footer'));

const SectionLoader = () => <div className="h-screen bg-white" />;

const App: React.FC = () => {
  return (
    <SmoothScroll>
      <div className="relative bg-[#FFFFFF] min-h-screen text-charcoal font-sans selection:bg-charcoal selection:text-white">
        <Header />

        {/* Load Sidebar belakangan */}
        <Suspense fallback={null}>
           <VerticalSidebar />
        </Suspense>

        <main className="flex flex-col">
          {/* Hero muncul instan */}
          <Hero />

          {/* Section bawah di-load secara bertahap */}
          <Suspense fallback={<SectionLoader />}>
            <ServicesSection />
          </Suspense>

          <Suspense fallback={<SectionLoader />}>
            <PortfolioSection />
          </Suspense>

          <Suspense fallback={<SectionLoader />}>
            <BlogSection />
          </Suspense>
        </main>

        <Suspense fallback={null}>
          <Footer />
        </Suspense>
      </div>
    </SmoothScroll>
  );
};

export default App;