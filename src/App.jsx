import React, { useEffect, Suspense, lazy } from 'react';
import Lenis from 'lenis';
import CustomCursor from './components/CustomCursor';
import PageLoader from './components/PageLoader';

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';

const Services = lazy(() => import('./pages/Services'));
const Pricing = lazy(() => import('./pages/Pricing'));
const About = lazy(() => import('./pages/About'));
const Contact = lazy(() => import('./pages/Contact'));
import './index.css';

function App() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.0,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
    return () => lenis.destroy();
  }, []);

  return (
    <div className="app-container">

      <PageLoader />
      <CustomCursor />
      <Navbar />
      <main>
        <div id="home"><Home /></div>
        <Suspense fallback={<div className="min-h-screen bg-[#050505] flex items-center justify-center text-accent-primary font-bold tracking-widest uppercase">Loading Section...</div>}>
          <div id="services"><Services /></div>
          <div id="pricing"><Pricing /></div>
          <div id="about"><About /></div>
          <div id="contact"><Contact /></div>
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}

export default App;
