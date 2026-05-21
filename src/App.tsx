import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, X, ShieldCheck, Heart } from 'lucide-react';
import Header from './components/Header';
import Hero from './components/Hero';
import Collection from './components/Collection';
import OurStory from './components/OurStory';
import BespokeQuiz from './components/BespokeQuiz';
import Footer from './components/Footer';

// Localized progress bar that won't trigger re-renders on App component
function ScrollProgressBar() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let ticking = false;

    const updateProgress = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        setProgress((window.scrollY / totalScroll) * 100);
      }
      ticking = false;
    };

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateProgress);
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    // Initial run
    updateProgress();

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <div 
      className="fixed top-0 left-0 h-[2px] bg-gradient-to-r from-[#DFCD93] via-[#CBB26A] to-[#B09752] z-50 transition-all duration-100 ease-out pointer-events-none"
      style={{ width: `${progress}%` }}
      id="scroll-progress-bar"
    />
  );
}

export default function App() {
  const [isBannerVisible, setIsBannerVisible] = useState(true);

  return (
    <div className="min-h-screen bg-[#112233] text-white font-sans relative">
      
      {/* 1. Micro Old Gold luxury banner at extreme top */}
      <AnimatePresence>
        {isBannerVisible && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="bg-[#CBB26A] text-[#112233] text-[10px] md:text-xs font-brand tracking-[0.2em] font-bold uppercase relative z-50 flex items-center justify-center py-2 px-8 select-none"
            id="announcement-banner"
          >
            <div className="flex items-center space-x-2 text-center">
              <Sparkles className="w-3.5 h-3.5 animate-pulse" />
              <span>Complimentary Insured Shipping Across India • 100% BIS Hallmarked Certified Gold</span>
              <Heart className="w-3.5 h-3.5 text-rose-800 fill-current" />
            </div>

            {/* Close button with old gold hover feedback */}
            <button
              onClick={() => setIsBannerVisible(false)}
              className="absolute right-4 top-1/2 -translate-y-1/2 p-1 hover:text-black/60 transition-colors cursor-pointer"
              aria-label="Dismiss banner"
              id="close-banner-btn"
            >
              <X className="w-3.5 h-3.5 stroke-[2.5]" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 2. Luxe Scroll Progress tracking bar */}
      <ScrollProgressBar />

      {/* 3. Navigation Header */}
      <Header />

      {/* 4. Hero Visual Showcase */}
      <Hero />

      {/* 5. Sleek 3-Item Grid Collection Section */}
      <Collection />

      {/* 6. Craftsman Workbench Story Section */}
      <OurStory />

      {/* 7. Interactive Co-Creation Bespoke Configurator */}
      <BespokeQuiz />

      {/* 8. Fully certified detailed Footer */}
      <Footer />

      {/* 9. Discreption feedback overlay for client reassurance */}
      <div className="hidden lg:flex fixed bottom-6 left-6 z-30 bg-[#0d1a29]/90 border border-[#CBB26A]/20 p-3 items-center space-x-2 shadow-2xl backdrop-blur-md">
        <ShieldCheck className="w-4 h-4 text-[#CBB26A]" />
        <span className="text-[9.5px] uppercase tracking-widest text-[#CBB26A] font-brand">BIS Hallmarked • 18K Solid Gold Guarantee</span>
      </div>

    </div>
  );
}
