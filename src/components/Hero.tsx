import { motion } from 'motion/react';
import { ArrowRight, Sparkles, Compass } from 'lucide-react';

export default function Hero() {
  return (
    <section 
      id="hero"
      className="relative w-full min-h-screen bg-[#112233] flex items-center pt-32 pb-16 md:pt-40 lg:pt-36 overflow-hidden"
    >
      {/* Subtle gold grid guidelines mimicking premium drafts architectures */}
      <div className="absolute inset-0 pointer-events-none opacity-5">
        <div className="h-full w-full max-w-7xl mx-auto border-x border-[#CBB26A] flex justify-between">
          <div className="w-px h-full bg-[#CBB26A]"></div>
          <div className="w-px h-full bg-[#CBB26A]"></div>
          <div className="w-px h-full bg-[#CBB26A]"></div>
        </div>
      </div>

      {/* Decorative luxury abstract back-glow behind main content */}
      <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-[#CBB26A]/5 rounded-full blur-[120px] pointer-events-none transform-gpu will-change-[filter,transform]"></div>
      <div className="absolute bottom-1/4 left-0 w-[300px] h-[300px] bg-sky-950/25 rounded-full blur-[100px] pointer-events-none transform-gpu will-change-[filter,transform]"></div>

      <div className="max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center relative z-10">
        
        {/* Left Column: Intricately detailed text and call to actions */}
        <div className="lg:col-span-6 flex flex-col items-start space-y-6 md:space-y-8">
          <motion.div 
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="flex items-center space-x-2 text-[#CBB26A] text-xs md:text-sm tracking-[0.3em] uppercase font-brand"
          >
            <Sparkles className="w-4 h-4 text-[#CBB26A] animate-pulse" />
            <span>Artisanal Masterpieces</span>
          </motion.div>

          {/* Heading with exquisite branding font */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.1 }}
            className="space-y-3"
          >
            <h1 className="font-brand text-4xl md:text-5xl lg:text-6xl tracking-wide leading-[1.125] text-white">
              Sculpting <br />
              <span className="text-[#CBB26A] font-light">Timeless</span> Legacies
            </h1>
            
            {/* Elegant italic Cormorant Garamond style tag line */}
            <p className="font-editorial italic font-light text-[#CBB26A] text-2xl md:text-3xl lg:text-4xl tracking-wide pt-1">
              "Elegance in Every Detail"
            </p>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-sans text-sm md:text-base leading-relaxed text-white/70 max-w-lg font-light tracking-wide"
          >
            Indulge in our limited-edition handcrafted jewelry pieces. Each creation is meticulously forged, detailed, and finished by master artisans using premium 18k solid gold, rare ethically-sourced gemstones, and ancient filigree techniques. 
          </motion.p>

          {/* Luxury dual buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto pt-2"
          >
            {/* Old Gold view collection button */}
            <a
              href="#collection"
              className="group bg-[#CBB26A] text-[#112233] px-8 py-4 font-brand text-xs font-semibold tracking-[0.2em] uppercase hover:bg-white transition-all duration-300 shadow-xl flex items-center justify-center space-x-2.5 active:scale-[0.98]"
              id="hero-view-collection"
            >
              <span>View Collection</span>
              <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1.5 transition-transform duration-300" />
            </a>

            {/* Custom Consultation */}
            <a
              href="#bespoke"
              className="border border-white/20 hover:border-[#CBB26A] text-white hover:text-[#CBB26A] px-8 py-4 font-brand text-xs font-semibold tracking-[0.2em] uppercase transition-all duration-300 flex items-center justify-center space-x-2"
              id="hero-bespoke-consult"
            >
              <Compass className="w-4 h-4 stroke-[1.5]" />
              <span>Bespoke Design</span>
            </a>
          </motion.div>

          {/* Quick highlight points resembling editorial details */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="grid grid-cols-3 gap-6 pt-8 w-full border-t border-[#CBB26A]/10"
          >
            <div>
              <span className="block font-brand text-[#CBB26A] text-lg font-medium">100%</span>
              <span className="block text-[10px] uppercase tracking-widest text-white/50 mt-1 font-light">Hand Forged</span>
            </div>
            <div>
              <span className="block font-brand text-[#CBB26A] text-lg font-medium">18k</span>
              <span className="block text-[10px] uppercase tracking-widest text-white/50 mt-1 font-light">Fine Gold</span>
            </div>
            <div>
              <span className="block font-brand text-[#CBB26A] text-lg font-medium">Bespoke</span>
              <span className="block text-[10px] uppercase tracking-widest text-white/50 mt-1 font-light">Gift Boxing</span>
            </div>
          </motion.div>
        </div>

        {/* Right Column: Hero Showcase Image featuring extreme detail */}
        <div className="lg:col-span-6 relative w-full flex justify-center items-center">
          <motion.div 
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2 }}
            className="relative w-full aspect-[4/5] sm:aspect-square lg:aspect-[4/5] bg-[#0d1a29] border border-[#CBB26A]/20 p-3 shadow-2xl h-full"
          >
            {/* Decorative gold micro frame */}
            <div className="absolute inset-0 border border-[#CBB26A]/40 m-6 pointer-events-none"></div>

            {/* High resolutive image with detail zoom */}
            <div className="w-full h-full overflow-hidden relative group">
              <img
                src="https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=1600&auto=format&fit=crop"
                alt="Extreme close-up detailing of Aura luxury handcrafted diamond jewelry piece"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-[4000ms] ease-out scale-102 group-hover:scale-115 cursor-zoom-in"
                id="hero-detail-img"
              />
              {/* Luxury dark vignetting */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/10 pointer-events-none"></div>
              
              {/* Hover detail caption badge */}
              <div className="absolute bottom-10 left-10 right-10 bg-[#112233]/90 backdrop-blur-md p-4 border border-[#CBB26A]/30 transform translate-y-3 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 hidden sm:block">
                <span className="text-[9px] uppercase tracking-[0.25em] text-[#CBB26A] font-brand block mb-1">
                  Artisanal Highlight
                </span>
                <p className="text-white text-xs font-serif italic tracking-wide leading-relaxed">
                  The Aura Empress Diamond and Pearl Medallion. Over 18 hours of expert filigree work with ethically certified raw components.
                </p>
              </div>
            </div>

            {/* Float badge */}
            <div className="absolute -top-4 -right-4 bg-[#CBB26A] text-[#112233] h-14 w-14 rounded-full flex flex-col justify-center items-center font-brand text-[9px] font-bold tracking-widest uppercase shadow-xl border border-white/15 animate-bounce">
              <span>Pure</span>
              <span>18K</span>
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
