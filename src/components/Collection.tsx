import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageCircle, ZoomIn, X, Compass, RotateCcw, Heart, Sparkles, ChevronDown, ChevronUp } from 'lucide-react';
import { CollectionItem } from '../types';

export default function Collection() {
  const [selectedItem, setSelectedItem] = useState<CollectionItem | null>(null);
  const [visibleCount, setVisibleCount] = useState(6);
  const collectionRef = useRef<HTMLDivElement>(null);
  const targetScrollRef = useRef<HTMLDivElement>(null);

  const items: CollectionItem[] = [
    {
      id: 'item-1',
      name: 'Dainty Gold Necklace',
      price: '₹1599',
      rawPrice: 1599,
      image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=600&auto=format&fit=crop',
      description: 'An ethereal classic. This delicate chain boasts microscopic golden links leading to a custom miniature hand-harvested fresh water pearl drop.',
      details: [
        'Metal: 14k Recycled Solid Yellow Gold',
        'Pendant: Natural Cultured Seed Pearl (3.5mm)',
        'Chain Style: Adjustable 16 to 18-inch cable chain',
        'Hypoallergenic: Nickel-free & safe for delicate skin'
      ]
    },
    {
      id: 'item-2',
      name: 'Aura Filigree Ring',
      price: '₹1599',
      rawPrice: 1599,
      image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=600&auto=format&fit=crop',
      description: 'Laced with ancient filigree carvings, this minimalist modern keepsake stack holds a tiny, ethically-sourced sparkling brilliant-cut zircon.',
      details: [
        'Metal: Forged in 18k Yellow Gold vermeil on Pure Silver',
        'Stone: Ethically sourced pavé-set round CZ crystal',
        'Band Width: Ultra comfortable 1.2mm tapered model',
        'Crafting: Completely finished by hand, signature luster'
      ]
    },
    {
      id: 'item-3',
      name: 'Bespoke Luna Bracelet',
      price: '₹1599',
      rawPrice: 1599,
      image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=600&auto=format&fit=crop',
      description: 'A delicate celestial-themed wire cuff celebrating quiet luxury. Adjustable contour that catches and refracts ambient evening light.',
      details: [
        'Metal: Highly premium 18k Solid Gold wire base',
        'Aesthetics: Classic cosmic minimalist half-moon crescent tip',
        'Sizing: Meticulously designed contour adjust to all wrists',
        'Eco-Stewardship: Handcrafted with 100% sustainable clean gold'
      ]
    },
    {
      id: 'item-4',
      name: 'Princess Cut Solitaire Studs',
      price: '₹1599',
      rawPrice: 1599,
      image: 'https://images.unsplash.com/photo-1630019852942-f89202989a59?q=80&w=600&auto=format&fit=crop',
      description: 'Delicate mini studs handset in 18-karat fine solid premium gold. Minimalist luxury crafted to shimmer with supreme classic charm.',
      details: [
        'Metal: 18k Solid Yellow Gold setting',
        'Stone: Princess-cut conflict-free supreme diamond simulant',
        'Backing: Secure classic dynamic push-back style closures',
        'Packaging: Premium gold leaf stamped linen box included'
      ]
    },
    {
      id: 'item-5',
      name: 'Empress Emerald Pendant',
      price: '₹1599',
      rawPrice: 1599,
      image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=600&auto=format&fit=crop',
      description: 'A mesmerizing teardrop emerald set on an ultra-slim solid gold chain. Inspired by Indian heritage palaces and slow craft philosophies.',
      details: [
        'Metal: Certified 18k Recycled Yellow Solid Gold',
        'Gemstone: Teardrop cut lab-grown Colombian emerald (4.2mm)',
        'Chain Style: Delicate 18-inch princess cable length',
        'Hypoallergenic: Tested completely lead and nickel-safe'
      ]
    },
    {
      id: 'item-6',
      name: 'Ethereal Harmony Ring',
      price: '₹1599',
      rawPrice: 1599,
      image: 'https://images.unsplash.com/photo-1611085583191-a3b1a3a355db?q=80&w=600&auto=format&fit=crop',
      description: 'Two interlocking delicate solid gold hoops expressing cosmic balance. Meticulously finished by our master artisan goldsmiths.',
      details: [
        'Metal: Intertwined 18k gold vermeil and solid sterling silver',
        'Concept: Interlocking eternity hoops representing peace & devotion',
        'Comfort: Smooth silky round core designed for daily stack wear',
        'Signature: Inside band subtly engraved with Aura Maker seal'
      ]
    },
    {
      id: 'item-7',
      name: 'Classic Seed Pearl Anklet',
      price: '₹1599',
      rawPrice: 1599,
      image: 'https://images.unsplash.com/photo-1543294001-f7cbfe92237e?q=80&w=600&auto=format&fit=crop',
      description: 'A whimsical anklet featuring micro-beaded pure gold droplets and genuine high-luster seeds of marine freshwater pearls.',
      details: [
        'Metal: Handcrafted 18k Yellow Gold wire and clasp',
        'Pearls: 5 marine seed pearls, clean round forms',
        'Length: 9-inch base chain with 1-inch customizable extender',
        'Craftsmanship: Hand-pulled double clasp link guarantees durability'
      ]
    },
    {
      id: 'item-8',
      name: 'Whispering Leaves Ear-Cuffs',
      price: '₹1599',
      rawPrice: 1599,
      image: 'https://images.unsplash.com/photo-1602751584552-8ba73aad10e1?q=80&w=600&auto=format&fit=crop',
      description: 'A non-piercing sophisticated ear cuff styled like elegant miniature olive branches. Shimmers subtly along the upper ear cartilage.',
      details: [
        'Metal: Premium heavy 18k Gold Plating over pure sterling',
        'Fit: Non-invasive clip with dynamic tension adjustability',
        'Carving: Hand-ground leaves with microscopic vine texture',
        'Detailing: Mirror polished bezel finishes for maximal sparkle'
      ]
    },
    {
      id: 'item-9',
      name: 'Celestial Crescent Band',
      price: '₹1599',
      rawPrice: 1599,
      image: 'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?q=80&w=600&auto=format&fit=crop',
      description: 'An elegant crescent-shaped stackable band designed to frame your existing solitaire rings or stand beautifully alone.',
      details: [
        'Metal: Solid 14k White Gold or Yellow Gold base design',
        'Concept: Inner arch curved specifically to nest solitaire rings',
        'Finish: Satin matte texturing with high-polish highlights',
        'Origin: Hand forged at our design loft in historic Colaba'
      ]
    },
    {
      id: 'item-10',
      name: 'Astral Halo Choker',
      price: '₹1599',
      rawPrice: 1599,
      image: 'https://images.unsplash.com/photo-1573408301185-9146fe634ad0?q=80&w=600&auto=format&fit=crop',
      description: 'A sleek, contemporary hollow neck-collar choke engineered to flex and sit flush against your skin. Extremely high luxury fashion style.',
      details: [
        'Metal: Flexible memory wire core with thick 18k Yellow Gold outer layer',
        'Weight: Ultra lightweight 4.2g balanced weight distribution',
        'Diameter: Standard 12cm inside circumference, stretches beautifully',
        'Ethos: Gold materials guaranteed 100% traceably recycled'
      ]
    },
    {
      id: 'item-11',
      name: 'Modernist Chevron Cuff',
      price: '₹1599',
      rawPrice: 1599,
      image: 'https://images.unsplash.com/photo-1611085583191-a3b1a3a355db?q=80&w=600&auto=format&fit=crop',
      description: 'A striking minimalist cuff bracelet with sharp chevron architecture. Perfect for pairing with high couture evening fashion statements.',
      details: [
        'Metal: 18k Solid Yellow Gold wire design',
        'Shape: Hard-molded chevron tip with hand-polished edge contours',
        'Width: Delicate 1.5mm wire profile with high tensile memory strength',
        'Inception: Handcrafted individually upon receipt of size inquiry'
      ]
    },
    {
      id: 'item-12',
      name: 'Sovereign Cameo Medallion',
      price: '₹1599',
      rawPrice: 1599,
      image: 'https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?q=80&w=600&auto=format&fit=crop',
      description: 'An intricate, vintage-inspired medallion featuring custom hand-engravings of classical Roman figures. A pure master class in jewelry.',
      details: [
        'Metal: Ultra heavy BIS hallmarked 18k Solid Yellow Gold',
        'Engraving: Bespoke cameo carve detailing with a velvet-texture ground',
        'Bail: Reinforced round hinge supporting chains up to 3.5mm',
        'Packaging: Custom cedarwood lockbox with velvet insert included'
      ]
    }
  ];

  // Helper to format personalized WhatsApp greeting
  const getWhatsAppLink = (itemName: string, price: string) => {
    const phoneNumber = '919876543210'; // Representative placeholder
    const text = `Hello Aura Artisans! I am deeply enchanted by your boutique landing page and would like to inquire about purchasing the *${itemName}* priced at *${price}*. Please let me know the estimated crafting timeline and availability. Thank you!`;
    return `https://wa.me/${phoneNumber}?text=${encodeURIComponent(text)}`;
  };

  const handleRevealMore = () => {
    setVisibleCount(12);
    // Smoothly scroll down after rendering to guide the user to the newly revealed items
    setTimeout(() => {
      targetScrollRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 120);
  };

  const handleCollapsePortfolio = () => {
    setVisibleCount(6);
    // Smoothly scroll back to top of collection
    setTimeout(() => {
      collectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);
  };

  return (
    <section 
      ref={collectionRef}
      id="collection" 
      className="py-24 md:py-32 bg-[#0c1a29]/80 border-t border-b border-[#CBB26A]/10 relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-[radial-gradient(#CBB26A_1px,transparent_1px)] [background-size:32px_32px] opacity-2"></div>
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Heading */}
        <div className="flex flex-col items-center text-center mb-16 md:mb-20">
          <span className="text-[#CBB26A] font-brand text-xs tracking-[0.3em] uppercase block mb-3">
            Hand-Forged Curation
          </span>
          <h2 className="font-brand text-3xl md:text-4xl lg:text-5xl text-white tracking-widest font-normal uppercase">
            The Permanent Collection
          </h2>
          <div className="h-0.5 w-16 bg-[#CBB26A]/40 mt-5 mb-6"></div>
          <p className="font-editorial italic font-light text-white/50 text-xl max-w-xl">
            A serene anthology of delicate, customizable statements, hand-shaped under pristine craftsmanship standards.
          </p>
        </div>

        {/* 6-Item / 12-Item Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-6 lg:gap-8">
          <AnimatePresence mode="popLayout">
            {items.slice(0, visibleCount).map((item, idx) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, y: 35 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ 
                  duration: 0.75, 
                  ease: [0.16, 1, 0.3, 1], // Premium outward cubic easing
                  delay: (idx % 6) * 0.1 // stagger only within the page/reveal transition
                }}
                className="group bg-[#112233] border border-[#CBB26A]/15 overflow-hidden shadow-2xl relative flex flex-col h-full"
              >
                {/* Image Container with 1:1 Aspect Ratio constraint */}
                <div className="relative w-full aspect-square bg-[#0a1420] overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-[2000ms] ease-out group-hover:scale-108"
                    id={`product-img-${item.id}`}
                  />
                  
                  {/* Floating details icon */}
                  <button
                    onClick={() => setSelectedItem(item)}
                    className="absolute bottom-4 right-4 bg-[#112233]/90 text-white/90 hover:text-[#CBB26A] p-2.5 rounded-full border border-[#CBB26A]/20 transition-all shadow-md cursor-pointer hover:scale-110"
                    title="Inspect Details"
                    aria-label="Inspect details"
                    id={`product-zoom-${item.id}`}
                  >
                    <ZoomIn className="w-4 h-4" />
                  </button>

                  {/* Subtle Luxury Overlay on Hover */}
                  <div 
                    onClick={() => setSelectedItem(item)}
                    className="absolute inset-0 bg-[#112233]/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center cursor-pointer"
                  >
                    <span className="border border-[#CBB26A] text-[#CBB26A] bg-[#112233]/90 px-5 py-2.5 font-brand text-[10px] tracking-widest uppercase font-medium shadow-xl">
                      View Artistry Details
                    </span>
                  </div>
                </div>

                {/* Text Area */}
                <div className="p-6 md:p-8 flex flex-col flex-grow items-center text-center">
                  <h3 className="font-brand text-lg md:text-xl text-white tracking-widest uppercase font-medium mb-1">
                    {item.name}
                  </h3>
                  <div className="text-[#CBB26A] font-brand text-sm tracking-widest font-normal mb-4">
                    {item.price}
                  </div>
                  <p className="text-white/60 text-xs font-light leading-relaxed mb-6 font-sans flex-grow max-w-[260px]">
                    {item.description}
                  </p>

                  {/* Thin-bordered Old Gold Primary Button 'Inquire via WhatsApp' */}
                  <a
                    href={getWhatsAppLink(item.name, item.price)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full border border-[#CBB26A]/40 hover:border-[#CBB26A] hover:bg-[#CBB26A]/10 text-[#CBB26A] hover:text-white pt-3.5 pb-4 font-brand text-[11px] tracking-[0.25em] uppercase font-semibold transition-all duration-300 flex items-center justify-center space-x-2 rounded-none active:scale-98 shadow-md"
                    id={`inquire-btn-${item.id}`}
                  >
                    <MessageCircle className="w-4 h-4 stroke-[1.5]" />
                    <span>Inquire via WhatsApp</span>
                  </a>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Scroll anchor target representing items break for smooth viewport alignment */}
        <div ref={targetScrollRef} className="h-2" />

        {/* Paginated Experience - "View More" with Old Gold premium accentuation styling */}
        <div className="mt-16 flex flex-col items-center justify-center relative">
          <AnimatePresence mode="wait">
            {visibleCount < items.length ? (
              <motion.button
                key="btn-view-more"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                onClick={handleRevealMore}
                className="group relative border border-[#CBB26A] text-[#CBB26A] hover:text-white hover:bg-[#CBB26A]/10 px-10 py-4 font-brand text-xs tracking-[0.3em] uppercase font-semibold transition-all duration-300 shadow-xl flex items-center space-x-3 cursor-pointer"
                id="btn-collection-view-more"
              >
                <span>Reveal Archive Collection</span>
                <ChevronDown className="w-4 h-4 transform group-hover:translate-y-1.5 transition-transform duration-300" />
              </motion.button>
            ) : (
              <motion.button
                key="btn-view-less"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                onClick={handleCollapsePortfolio}
                className="group relative border border-white/20 text-white/60 hover:text-[#CBB26A] hover:border-[#CBB26A] px-10 py-4 font-brand text-xs tracking-[0.3em] uppercase font-semibold transition-all duration-300 flex items-center space-x-3 cursor-pointer"
                id="btn-collection-view-less"
              >
                <span>Collapse Portfolio</span>
                <ChevronUp className="w-4 h-4 transform group-hover:-translate-y-1.5 transition-transform duration-300" />
              </motion.button>
            )}
          </AnimatePresence>
          
          <div className="text-[10px] text-white/30 tracking-[0.2em] uppercase font-sans mt-4 font-light select-none">
            Showing {visibleCount} of {items.length} Curated Masterpieces
          </div>
        </div>

        {/* Micro Guarantee footer */}
        <div className="mt-20 flex flex-col sm:flex-row justify-center items-center gap-6 md:gap-16 border-t border-[#CBB26A]/10 pt-10 text-white/50 text-xs tracking-widest font-sans uppercase">
          <div className="flex items-center space-x-2">
            <RotateCcw className="w-4 h-4 text-[#CBB26A] stroke-[1.5]" />
            <span>Complimentary Lifetime Polish</span>
          </div>
          <div className="flex items-center space-x-2">
            <Compass className="w-4 h-4 text-[#CBB26A] stroke-[1.5]" />
            <span>Ethical Certified Materials</span>
          </div>
          <div className="flex items-center space-x-2">
            <Heart className="w-4 h-4 text-[#CBB26A] stroke-[1.5]" />
            <span>Free Insured India Shipping</span>
          </div>
        </div>

      </div>

      {/* Lightbox Modal for Detailed Image Inspections */}
      {selectedItem && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md transition-opacity"
          onClick={() => setSelectedItem(null)}
          id="product-lightbox-modal"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="bg-[#112233] border border-[#CBB26A]/30 max-w-4xl w-full flex flex-col md:flex-row relative shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={() => setSelectedItem(null)}
              className="absolute top-4 right-4 bg-[#112233]/80 hover:bg-[#CBB26A] text-white hover:text-[#112233] p-1.5 border border-[#CBB26A]/20 transition-all z-10 cursor-pointer"
              aria-label="Close modal"
              id="lightbox-close"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Left Column: Image on Modal */}
            <div className="w-full md:w-1/2 aspect-square md:aspect-auto md:min-h-[450px] relative bg-black">
              <img
                src={selectedItem.image}
                alt={selectedItem.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
                id="lightbox-main-img"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent pointer-events-none"></div>
            </div>

            {/* Right Column: Descriptions & Detailed specs */}
            <div className="w-full md:w-1/2 p-8 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex items-center space-x-2 text-[#CBB26A] text-[9.5px] font-brand tracking-[0.3em] uppercase">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Bespoke Handcrafted Detail</span>
                </div>
                
                <h3 className="font-brand text-2xl text-white tracking-widest uppercase">
                  {selectedItem.name}
                </h3>
                <div className="text-[#CBB26A] font-brand text-lg tracking-widest font-semibold border-b border-[#CBB26A]/10 pb-3">
                  {selectedItem.price}
                </div>

                <p className="text-white/70 text-xs font-light leading-relaxed font-sans pt-1">
                  {selectedItem.description}
                </p>

                {/* Bullets */}
                <div className="space-y-2 pt-3">
                  <span className="text-[10px] uppercase text-[#CBB26A] tracking-wider font-brand font-medium">Specifications:</span>
                  <ul className="space-y-1.5">
                    {selectedItem.details.map((detail, idx) => (
                      <li key={idx} className="text-white/60 text-xs font-light flex items-start space-x-2">
                        <span className="w-1.5 h-1.5 bg-[#CBB26A] transform rotate-45 mt-1.5 flex-shrink-0"></span>
                        <span className="font-sans">{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Conversion Buttons in modal */}
              <div className="pt-8">
                <a
                  href={getWhatsAppLink(selectedItem.name, selectedItem.price)}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full bg-[#CBB26A] hover:bg-white text-[#112233] py-4 font-brand text-[11px] tracking-widest uppercase font-semibold transition-all flex items-center justify-center space-x-2 shadow-xl hover:scale-[1.01] active:scale-98"
                  id="lightbox-whatsapp-submit"
                >
                  <MessageCircle className="w-4 h-4 stroke-[1.5]" />
                  <span>Purchase Consultation via WhatsApp</span>
                </a>
              </div>
            </div>

          </motion.div>
        </div>
      )}
    </section>
  );
}
