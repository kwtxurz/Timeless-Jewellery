import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, MessageSquare, Instagram } from 'lucide-react';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Collection', href: '#collection' },
    { name: 'Our Story', href: '#story' },
    { name: 'Bespoke Inquiries', href: '#bespoke' },
  ];

  return (
    <header className="absolute top-0 left-0 w-full z-50 bg-gradient-to-b from-[#112233]/90 to-transparent border-b border-[#CBB26A]/10">
      {/* Upper Navigation Row: Brand Name & Action Icons */}
      <div className="max-w-7xl mx-auto px-6 py-6 md:py-8 flex items-center justify-between relative">
        {/* Decorative left accent */}
        <div className="hidden md:flex items-center space-x-3 text-xs tracking-widest text-[#CBB26A] font-brand uppercase">
          <span>Est. 2026</span>
          <span className="h-1 w-1 rounded-full bg-[#CBB26A]"></span>
          <span>Bespoke Crafts</span>
        </div>

        {/* Center Logo - Elegant Serif 'Cinzel' Font */}
        <div className="absolute left-1/2 -translate-x-1/2 text-center">
          <a 
            href="#" 
            className="group flex flex-col items-center"
            id="nav-logo"
          >
            <span className="font-brand text-2xl md:text-3xl lg:text-4xl tracking-[0.25em] md:tracking-[0.35em] text-white uppercase font-semibold transition-colors duration-500 group-hover:text-[#CBB26A]">
              Aura Artisans
            </span>
            <span className="text-[9px] md:text-[10px] tracking-[0.5em] md:tracking-[0.6em] text-[#CBB26A] uppercase mt-1 font-light block">
              Handmade Luxury &amp; Custom Gifts
            </span>
          </a>
        </div>

        {/* Right side contact & burger controls */}
        <div className="flex items-center ml-auto md:ml-0 space-x-4">
          <a 
            href="https://instagram.com" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-white hover:text-[#CBB26A] transition-colors p-2"
            title="Instagram"
            id="nav-instagram"
          >
            <Instagram className="w-5 h-5 stroke-[1.25]" />
          </a>
          <a 
            href="#bespoke" 
            className="hidden md:flex items-center space-x-1 border border-[#CBB26A]/30 hover:border-[#CBB26A] px-4 py-1.5 rounded-full text-xs text-[#CBB26A] hover:text-white hover:bg-[#CBB26A]/10 transition-all duration-300 tracking-wider font-sans uppercase"
            id="nav-quick-inquire"
          >
            <MessageSquare className="w-3.5 h-3.5 block" />
            <span>Consult</span>
          </a>

          {/* Mobile Burger Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-white hover:text-[#CBB26A] p-2 focus:outline-none z-50"
            aria-label="Toggle menu"
            id="nav-burger-btn"
          >
            {isOpen ? <X className="w-6 h-6 stroke-[1.5]" /> : <Menu className="w-6 h-6 stroke-[1.5]" />}
          </button>
        </div>
      </div>

      {/* Lower Navigation Row (Desktop Only) - Links below Brand */}
      <nav className="hidden md:block border-t border-[#CBB26A]/15 py-3.5 bg-[#112233]/40 backdrop-blur-sm">
        <div className="flex justify-center items-center space-x-12 select-none">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="font-sans text-xs tracking-[0.25em] text-white/80 hover:text-[#CBB26A] uppercase font-medium transition-all duration-300 hover:scale-105 relative py-1 group"
              id={`nav-link-${link.name.toLowerCase().replace(' ', '-')}`}
            >
              {link.name}
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#CBB26A] transition-all duration-300 group-hover:w-full"></span>
            </a>
          ))}
        </div>
      </nav>

      {/* Mobile Menu Overlay - Full Screen with Cascading Entrance */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.35, ease: 'easeInOut' }}
            className="fixed inset-0 bg-[#112233]/98 backdrop-blur-xl z-40 flex flex-col justify-center items-center"
          >
            <div className="flex flex-col items-center space-y-8 select-none">
              {/* Micro-Brandmark in Overlay */}
              <div className="mb-6 text-center">
                <span className="font-brand text-xl tracking-[0.3em] text-[#CBB26A] uppercase">AURA</span>
                <p className="text-[7px] tracking-[0.5em] text-white/50 uppercase mt-1">Artisanal Masterpieces</p>
              </div>

              {navLinks.map((link, idx) => (
                <motion.a
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + idx * 0.08 }}
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="font-brand text-2xl tracking-widest text-white hover:text-[#CBB26A] uppercase transition-colors"
                  id={`mobile-nav-${link.name.toLowerCase().replace(' ', '-')}`}
                >
                  {link.name}
                </motion.a>
              ))}

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="pt-10 flex flex-col items-center space-y-4"
              >
                <a
                  href="#bespoke"
                  onClick={() => setIsOpen(false)}
                  className="bg-[#CBB26A] text-[#112233] px-8 py-3 rounded-none font-brand text-sm font-semibold tracking-widest hover:bg-white transition-all shadow-lg active:scale-95 text-center uppercase"
                >
                  Bespoke Inquiry
                </a>
                <div className="flex space-x-6 pt-4 text-white/60">
                  <a href="https://instagram.com" target="_blank" rel="noreferrer" className="hover:text-[#CBB26A] transition-colors">
                    <Instagram className="w-5 h-5" />
                  </a>
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
