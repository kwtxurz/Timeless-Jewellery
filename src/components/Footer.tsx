import { MessageSquare, Instagram, ShieldCheck, Mail, MapPin, Sparkles } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleWhatsAppContact = () => {
    const text = 'Hello Aura Artisans! I am visiting your landing page and would like to register a general inquiry about your collections.';
    return `https://wa.me/919876543210?text=${encodeURIComponent(text)}`;
  };

  return (
    <footer className="bg-[#0a1420] text-white border-t border-[#CBB26A]/20 pt-16 pb-8 relative overflow-hidden select-none">
      
      {/* Decorative vertical divider line accents */}
      <div className="absolute inset-y-0 left-1/4 w-[1px] bg-[#CBB26A]/5 pointer-events-none hidden lg:block"></div>
      <div className="absolute inset-y-0 left-2/4 w-[1px] bg-[#CBB26A]/5 pointer-events-none hidden lg:block"></div>
      <div className="absolute inset-y-0 left-3/4 w-[1px] bg-[#CBB26A]/5 pointer-events-none hidden lg:block"></div>

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 relative z-10">
        
        {/* Column 1: Brandmark Statement */}
        <div className="flex flex-col space-y-4">
          <div className="space-y-1">
            <span className="font-brand text-2xl tracking-[0.25em] text-white uppercase font-bold">
              Aura Artisans
            </span>
            <p className="text-[8px] tracking-[0.55em] text-[#CBB26A] uppercase block">
              Handmade Luxury &amp; Custom Gifts
            </p>
          </div>
          <p className="font-sans text-xs font-light text-white/50 leading-relaxed max-w-sm">
            Forging fine memories into timeless physical ornaments. Master goldsmiths based in Jaipur &amp; Mumbai, shipping ethical handmades worldwide.
          </p>
          
          {/* Social Cluster */}
          <div className="flex items-center space-x-3 pt-4 text-[#CBB26A]" id="footer-socials">
            {/* WhatsApp Icon */}
            <a 
              href={handleWhatsAppContact()} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="h-9 w-9 bg-[#112233] border border-[#CBB26A]/25 rounded-none flex items-center justify-center hover:bg-[#CBB26A] hover:text-[#112233] transition-all duration-300 shadow-md"
              title="Connect on WhatsApp"
              id="footer-whatsapp-link"
            >
              <MessageSquare className="w-4 h-4 stroke-[1.5]" />
            </a>
            {/* Instagram Icon */}
            <a 
              href="https://instagram.com" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="h-9 w-9 bg-[#112233] border border-[#CBB26A]/25 rounded-none flex items-center justify-center hover:bg-[#CBB26A] hover:text-[#112233] transition-all duration-300 shadow-md"
              title="Follow on Instagram"
              id="footer-instagram-link"
            >
              <Instagram className="w-4 h-4 stroke-[1.5]" />
            </a>
          </div>
        </div>

        {/* Column 2: Collection Links */}
        <div className="flex flex-col space-y-4 md:pl-0 lg:pl-6">
          <h4 className="font-brand text-xs uppercase tracking-[0.25em] text-[#CBB26A] font-semibold border-b border-[#CBB26A]/10 pb-2">
            The Collections
          </h4>
          <ul className="space-y-2.5 font-sans text-xs font-light text-white/60">
            <li>
              <a href="#collection" className="hover:text-[#CBB26A] transition-colors">Dainty Necklaces</a>
            </li>
            <li>
              <a href="#collection" className="hover:text-[#CBB26A] transition-colors">Artisanal Fine Rings</a>
            </li>
            <li>
              <a href="#collection" className="hover:text-[#CBB26A] transition-colors">Minimal solid cuffs</a>
            </li>
            <li>
              <a href="#bespoke" className="hover:text-[#CBB26A] transition-colors">Prestige Bridal Suite</a>
            </li>
          </ul>
        </div>

        {/* Column 3: Atelier Policies */}
        <div className="flex flex-col space-y-4">
          <h4 className="font-brand text-xs uppercase tracking-[0.25em] text-[#CBB26A] font-semibold border-b border-[#CBB26A]/10 pb-2">
            The Craft Ethos
          </h4>
          <ul className="space-y-2.5 font-sans text-xs font-light text-white/60">
            <li>
              <a href="#story" className="hover:text-[#CBB26A] transition-colors">Ethical Traceability</a>
            </li>
            <li>
              <a href="#story" className="hover:text-[#CBB26A] transition-colors">Historical Crafting Process</a>
            </li>
            <li>
              <a href="#story" className="hover:text-[#CBB26A] transition-colors">Sustainability Guarantee</a>
            </li>
            <li>
              <a href="#bespoke" className="hover:text-[#CBB26A] transition-colors">Custom Ring Sizing Guide</a>
            </li>
          </ul>
        </div>

        {/* Column 4: Contact & Studio Info */}
        <div className="flex flex-col space-y-4">
          <h4 className="font-brand text-xs uppercase tracking-[0.25em] text-[#CBB26A] font-semibold border-b border-[#CBB26A]/10 pb-2">
            The Consultation
          </h4>
          <ul className="space-y-3 font-sans text-xs font-light text-white/60">
            <li className="flex items-start space-x-2">
              <MapPin className="w-4 h-4 text-[#CBB26A] stroke-[1.5] mt-0.5 flex-shrink-0" />
              <span>Aura Atelier, Colaba Craft Alley, Mumbai, MH, IN</span>
            </li>
            <li className="flex items-center space-x-2">
              <Mail className="w-4 h-4 text-[#CBB26A] stroke-[1.5] flex-shrink-0" />
              <a href="mailto:concierge@auraartisans.in" className="hover:text-[#CBB26A] transition-colors">concierge@auraartisans.in</a>
            </li>
            <li className="flex items-center space-x-2">
              <ShieldCheck className="w-4 h-4 text-[#CBB26A] stroke-[1.5] flex-shrink-0" />
              <span className="text-[11px] uppercase tracking-wider text-[#CBB26A] font-brand">BIS Hallmarked Certified</span>
            </li>
          </ul>
        </div>

      </div>

      {/* Extreme Footer copyrights and decor */}
      <div className="max-w-7xl mx-auto px-6 mt-16 pt-8 border-t border-[#CBB26A]/10 flex flex-col sm:flex-row justify-between items-center gap-4 text-[10px] tracking-widest text-white/40 uppercase font-sans">
        
        {/* Left trademark */}
        <div className="flex items-center space-x-1">
          <Sparkles className="w-3.5 h-3.5 text-[#CBB26A]/60" />
          <span>&copy; {currentYear} Aura Artisans. Meticulously Handforged.</span>
        </div>

        {/* Right sub trademark */}
        <div className="flex items-center space-x-4">
          <a href="#story" className="hover:text-[#CBB26A] transition-colors">Privacy Charter</a>
          <a href="#story" className="hover:text-[#CBB26A] transition-colors">Terms of Luxury Craft</a>
        </div>
      </div>
    </footer>
  );
}
