import { motion } from 'motion/react';
import { Award, ShieldAlert, Sparkles, Compass } from 'lucide-react';

export default function OurStory() {
  return (
    <section 
      id="story" 
      className="py-24 md:py-32 bg-[#112233] relative overflow-hidden"
    >
      {/* Decorative vertical gold line stretching through story */}
      <div className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-[1px] bg-gradient-to-b from-transparent via-[#CBB26A]/20 to-transparent pointer-events-none hidden lg:block"></div>

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center relative z-10">
        
        {/* Left Column: Exquisite Artistic Craft Work image with overlaid features */}
        <div className="lg:col-span-6 relative order-2 lg:order-1">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9 }}
            className="relative p-3 bg-[#0d1a29] border border-[#CBB26A]/20 shadow-2xl overflow-hidden group"
          >
            {/* Fine gold double-line border inside */}
            <div className="absolute inset-0 border border-[#CBB26A]/40 m-6 pointer-events-none z-10"></div>

            <div className="w-full aspect-[4/3] sm:aspect-video lg:aspect-[4/3] overflow-hidden relative">
              <img
                src="https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?q=80&w=800&auto=format&fit=crop"
                alt="Artisan jeweler at bench hand-polishing delicate filigree gold ornaments"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-[4000ms] group-hover:scale-106"
                id="story-craft-img"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent pointer-events-none"></div>

              {/* Float-tag detail overlay on image */}
              <div className="absolute bottom-10 left-10 text-white z-20">
                <span className="font-brand text-[9.5px] uppercase tracking-widest text-[#CBB26A] block mb-1">
                  Meticulous Finishing
                </span>
                <p className="font-editorial italic text-base text-white/90">
                  "Only perfect lines survive."
                </p>
              </div>
            </div>
          </motion.div>

          {/* Floater metric box behind the card for visual rhythm */}
          <div className="absolute -bottom-8 -right-4 bg-[#0d1a29]/95 backdrop-blur-md p-6 border border-[#CBB26A]/30 max-w-xs shadow-xl hidden sm:block">
            <span className="text-[10px] tracking-widest text-[#CBB26A] uppercase font-brand block mb-1">
              Ethical Oath
            </span>
            <p className="text-[11px] leading-relaxed text-white/70 font-sans font-light">
              We exclusively commission recycled 18k solid gold and purchase certified stones strictly under conflict-free clean water sourcing guidelines.
            </p>
          </div>
        </div>

        {/* Right Column: Intimate story describing luxury process */}
        <div className="lg:col-span-6 flex flex-col items-start space-y-6 md:space-y-8 order-1 lg:order-2">
          
          <div className="space-y-3">
            <span className="text-[#CBB26A] font-brand text-xs tracking-[0.3em] uppercase block">
              The Path of Slow Hands
            </span>
            <h2 className="font-brand text-3xl md:text-4xl lg:text-5xl text-white tracking-wider leading-tight uppercase">
              Our Legacy, <br />
              <span className="text-[#CBB26A] font-light italic">Your Inheritance</span>
            </h2>
          </div>

          <div className="h-[1px] w-24 bg-[#CBB26A]/30"></div>

          <p className="font-sans text-sm md:text-base leading-relaxed text-white/80 font-light tracking-wide space-y-4">
            Aura Artisans was born from an obsession with the tiny, sacred details of jewelry forging. We believe jewelry should not be churned out in thousands by faceless cooling tunnels. Instead, it should breathe. 
            <br /><br />
            Our boutique micro-atelier handles everything under soft ambient studio lighting. Starting with hand-sketched mock architectures, we guide scrap recycled fine metals into crucible pots, forge raw gold wire, hand-pierced filigree plates, and select certified diamonds, all for a spectacular finish that honors centuries of ancestral craftsmanship.
          </p>

          {/* Three Pillars detailing Quality, Process and Eco-sustainability */}
          <div className="space-y-4 w-full pt-4 border-t border-[#CBB26A]/10">
            <div className="flex items-start space-x-4">
              <div className="bg-[#CBB26A]/10 p-2 border border-[#CBB26A]/20">
                <Compass className="w-5 h-5 text-[#CBB26A] stroke-[1.5]" />
              </div>
              <div>
                <h4 className="font-brand text-xs text-white tracking-widest uppercase font-semibold">
                  Sustainably Hand-Casted
                </h4>
                <p className="text-white/60 text-xs font-light font-sans mt-1">
                  100% traceably sourced gold melted in small carbon crucibles to dramatically minimize environmental weight.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="bg-[#CBB26A]/10 p-2 border border-[#CBB26A]/20">
                <Award className="w-5 h-5 text-[#CBB26A] stroke-[1.5]" />
              </div>
              <div>
                <h4 className="font-brand text-xs text-white tracking-widest uppercase font-semibold">
                  Ancestral Techniques
                </h4>
                <p className="text-white/60 text-xs font-light font-sans mt-1">
                  Employing slow manual granulation, hand-pulling wire gauges, and traditional stone-setting that machine routers cannot duplicate.
                </p>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
