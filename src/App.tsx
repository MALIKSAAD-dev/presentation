import { useNavigate, useLocation, Routes, Route } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { Sidebar } from './components/Sidebar';
import { Home } from './pages/Home';
import { Problem } from './pages/Problem';
import { TargetAudience } from './pages/TargetAudience'; // New
import { Product } from './pages/Product';
import { Market } from './pages/Market';
import { BusinessModel } from './pages/BusinessModel';
import { Competition } from './pages/Competition';
import { Traction } from './pages/Traction';
import { Team } from './pages/Team';
import { Invest } from './pages/Invest';
import { useEffect, useCallback } from 'react';

export const App = () => {
  const navigate = useNavigate();
  const location = useLocation();

  // Define the exact order of slides
  const slides = [
    '/',
    '/problem',
    '/target-audience', // New
    '/product',
    '/market',
    '/business',
    '/competition',
    '/traction',
    '/team',
    '/invest'
  ];

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    const currentIndex = slides.indexOf(location.pathname);
    if (currentIndex === -1) return;

    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      const nextIndex = Math.min(currentIndex + 1, slides.length - 1);
      navigate(slides[nextIndex]);
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      const prevIndex = Math.max(currentIndex - 1, 0);
      navigate(slides[prevIndex]);
    }
  }, [location.pathname, navigate]);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  return (
    <div className="flex bg-[#050511] text-white font-sans h-screen w-screen overflow-hidden relative selection:bg-primary/30 selection:text-white">
      {/* Cinematic Grain Overlay */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.03] z-[100] mix-blend-overlay" style={{ backgroundImage: 'url("https://grainy-gradients.vercel.app/noise.svg")' }}></div>

      <Sidebar />

      {/* Main Content Area */}
      <main className="flex-1 ml-[80px] w-[calc(100%-80px)] h-full overflow-hidden relative">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<Home />} />
            <Route path="/problem" element={<Problem />} />
            <Route path="/target-audience" element={<TargetAudience />} />
            <Route path="/product" element={<Product />} />
            <Route path="/market" element={<Market />} />
            <Route path="/business" element={<BusinessModel />} />
            <Route path="/competition" element={<Competition />} />
            <Route path="/traction" element={<Traction />} />
            <Route path="/team" element={<Team />} />
            <Route path="/invest" element={<Invest />} />
          </Routes>
        </AnimatePresence>
      </main>
    </div>
  );
};

export default App;
