import React, { useEffect } from 'react';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';

const SmoothScroll: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  useEffect(() => {
    // 1. Inisialisasi Lenis
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Easing function (Exponential)
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
    });

    // 2. Loop animasi frame
    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    // 3. EVENT LISTENER: Menangani klik link navigasi (Anchor Links)
    const handleAnchorClick = (e: MouseEvent) => {
      // Mencari elemen <a> terdekat dari yang diklik
      const targetLink = (e.target as HTMLElement).closest('a');
      if (!targetLink) return;

      const href = targetLink.getAttribute('href');

      // Jika link menuju ke ID internal (diawali #)
      if (href && href.startsWith('#') && href.length > 1) {
        e.preventDefault(); // Matikan lompatan kasar bawaan browser
        
        lenis.scrollTo(href, {
          offset: -50,  // PENTING: Memberi jarak agar judul tidak tertutup Header
          duration: 1.5, // Durasi animasi (detik) - sesuaikan selera
        });
      }
    };

    // Pasang listener ke seluruh dokumen
    document.addEventListener('click', handleAnchorClick);

    // 4. Cleanup saat komponen unmount
    return () => {
      lenis.destroy();
      document.removeEventListener('click', handleAnchorClick);
    };
  }, []);

  return <>{children}</>;
};

export default SmoothScroll;