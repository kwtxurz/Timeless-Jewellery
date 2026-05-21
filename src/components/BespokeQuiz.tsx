import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, ArrowRight, MessageCircle, RefreshCw, PenTool, Check, Gift } from 'lucide-react';
import { QuizStep } from '../types';

export default function BespokeQuiz() {
  const [currentStepIdx, setCurrentStepIdx] = useState(0);
  const [selections, setSelections] = useState({
    type: 'Necklace',
    metal: '18K Yellow Gold',
    gemstone: 'None',
    engraving: '',
    giftWrap: true,
  });

  const steps: QuizStep[] = [
    {
      id: 'type',
      title: 'Select your Canvas',
      subtitle: 'What form shall the masterpiece take?',
      category: 'type',
      options: [
        { id: 'Necklace', label: 'Dainty Necklace', description: 'Gracefully adorns the collarbone' },
        { id: 'Ring', label: 'Artisanal Ring', description: 'Delicate hand-forged round wrap' },
        { id: 'Bracelet', label: 'Celestial Cuff', description: 'A flexible, modern open bracelet' },
      ],
    },
    {
      id: 'metal',
      title: 'Indulge in Metals',
      subtitle: 'Choose the rich canvas tone for your heirloom',
      category: 'metal',
      options: [
        { id: '18K Yellow Gold', label: '18K Old Gold', description: 'Classic radiant warmth & shine' },
        { id: '14K Rose Gold', label: '14K Rose Gold', description: 'Whimsical romantic copper blush' },
        { id: 'Pure Silver', label: 'Pure Fine Silver', description: 'Cool sterling light refraction' },
      ],
    },
    {
      id: 'gemstone',
      title: 'Embellish with Stones',
      subtitle: 'Highlight your piece with carefully certified rare stones',
      category: 'gemstone',
      options: [
        { id: 'None', label: 'Pure Metal Only', description: 'Clean solid filigree lines' },
        { id: 'Cultured Pearl', label: 'Cultured Seed Pearl', description: 'Natural warm circular luster' },
        { id: 'Natural Emerald', label: 'Natural Emerald', description: 'Deep, mesmerizing garden green' },
        { id: 'Brilliant Diamond', label: 'Brilliant Diamond', description: 'Eternal glittering drop clarity' },
      ],
    },
  ];

  const handleSelectOption = (category: string, value: string) => {
    setSelections((prev) => ({ ...prev, [category]: value }));
    // Auto advance for multiple-choice steps
    if (currentStepIdx < steps.length - 1) {
      setTimeout(() => {
        setCurrentStepIdx((idx) => idx + 1);
      }, 250);
    } else {
      setCurrentStepIdx(steps.length); // go to summary/engraving step
    }
  };

  const restartQuiz = () => {
    setCurrentStepIdx(0);
    setSelections({
      type: 'Necklace',
      metal: '18K Yellow Gold',
      gemstone: 'None',
      engraving: '',
      giftWrap: true,
    });
  };

  const getCustomPriceStr = () => {
    let base = 1599;
    if (selections.type === 'Ring') base = 1599;
    if (selections.type === 'Bracelet') base = 1799;

    if (selections.metal === '18K Yellow Gold') base += 200;
    if (selections.metal === '14K Rose Gold') base += 100;

    if (selections.gemstone === 'Cultured Pearl') base += 150;
    if (selections.gemstone === 'Natural Emerald') base += 350;
    if (selections.gemstone === 'Brilliant Diamond') base += 500;

    return `₹${base}`;
  };

  const generateBespokeText = () => {
    const waText = `Hello Aura Artisans! I just designed a bespoke luxury creation using your website's custom jeweler interface. I would love to place a custom order or inquire about commission steps:

✦ Piece Type: *Bespoke ${selections.type}*
✦ Metal Choice: *${selections.metal}*
✦ Hand-Selected Stone: *${selections.gemstone}*
✦ Custom Initials: *${selections.engraving || 'None Requested'}*
✦ Luxury Gift Boxed: *${selections.giftWrap ? 'Yes, please' : 'Standard Linen Wrap'}*

Estimated Config Value: *${getCustomPriceStr()}*

Please schedule a design review on my layout. Thank you!`;
    return `https://wa.me/919876543210?text=${encodeURIComponent(waText)}`;
  };

  const generateDirectInquiryText = () => {
    const waText = `Hello Aura Artisans! I am interested in seeking a specialized custom jewelry commission or bespoke corporate gift crafting. Let us discuss the sketching process. Thank you!`;
    return `https://wa.me/919876543210?text=${encodeURIComponent(waText)}`;
  };

  return (
    <section 
      id="bespoke" 
      className="py-24 md:py-32 bg-[#0c1a29]/95 border-b border-[#CBB26A]/10 relative"
    >
      <div className="absolute inset-0 bg-[#112233]/40 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start relative z-10">
        
        {/* Left Column: Interactive Bespoke Design Engine */}
        <div className="lg:col-span-7 flex flex-col space-y-6 md:space-y-8">
          <div className="space-y-3">
            <div className="flex items-center space-x-2 text-[#CBB26A] text-xs font-brand tracking-[0.3em] uppercase">
              <Sparkles className="w-4 h-4 animate-spin text-[#CBB26A]" style={{ animationDuration: '6s' }} />
              <span>Co-Creation Experience</span>
            </div>
            <h2 className="font-brand text-3xl md:text-4xl text-white tracking-widest uppercase">
              The Bespoke Studio
            </h2>
            <p className="font-editorial italic font-light text-white/50 text-xl">
              Immerse yourself in our micro-modeling suite. Draft your custom heirloom block by block.
            </p>
          </div>

          {/* Core Builder Container Card */}
          <div className="bg-[#112233] border border-[#CBB26A]/25 p-6 md:p-10 shadow-2xl relative min-h-[380px] flex flex-col justify-between">
            <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#CBB26A] to-transparent"></div>

            <AnimatePresence mode="wait">
              {currentStepIdx < steps.length ? (
                // QUIZ STEPS
                <motion.div
                  key={steps[currentStepIdx].id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-6"
                >
                  {/* Step Indicators */}
                  <div className="flex justify-between items-center text-[10px] uppercase font-brand tracking-widest text-white/40">
                    <span>Inquiry Progress</span>
                    <span className="text-[#CBB26A] font-semibold">Step {currentStepIdx + 1} of 4</span>
                  </div>

                  <div>
                    <h3 className="font-brand text-lg text-white tracking-widest uppercase font-medium mb-1">
                      {steps[currentStepIdx].title}
                    </h3>
                    <p className="text-white/50 text-xs font-sans font-light">
                      {steps[currentStepIdx].subtitle}
                    </p>
                  </div>

                  {/* Options List */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                    {steps[currentStepIdx].options.map((option) => {
                      const isSelected = selections[steps[currentStepIdx].category] === option.id;
                      return (
                        <button
                          key={option.id}
                          onClick={() => handleSelectOption(steps[currentStepIdx].category, option.id)}
                          className={`p-4 border text-left flex flex-col justify-between h-full transition-all duration-300 rounded-none group relative cursor-pointer ${
                            isSelected 
                              ? 'border-[#CBB26A] bg-[#CBB26A]/10 text-white' 
                              : 'border-[#CBB26A]/15 hover:border-[#CBB26A]/50 bg-[#0d1a29]/40 text-white/80'
                          }`}
                        >
                          <span className={`font-brand text-xs tracking-widest uppercase font-medium mb-1 ${isSelected ? 'text-[#CBB26A]' : ''}`}>
                            {option.label}
                          </span>
                          <span className="text-[10px] text-white/60 font-light font-sans mt-1">
                            {option.description}
                          </span>
                          {isSelected && (
                            <span className="absolute top-2 right-2 text-[#CBB26A]">
                              <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </motion.div>
              ) : (
                // SUMMARY AND PERSONALIZATION STEP
                <motion.div
                  key="summary"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4 }}
                  className="space-y-6"
                >
                  <div className="flex justify-between items-center text-[10px] uppercase font-brand tracking-widest text-[#CBB26A]">
                    <span>Interactive Blueprint Complete</span>
                    <button 
                      onClick={restartQuiz}
                      className="flex items-center space-x-1 hover:text-white transition-colors"
                      id="restart-builder-btn"
                    >
                      <RefreshCw className="w-3 h-3" />
                      <span>Redesign</span>
                    </button>
                  </div>

                  <div>
                    <h3 className="font-brand text-lg text-white tracking-widest uppercase font-medium mb-1">
                      Finalize Personalization
                    </h3>
                    <p className="text-white/50 text-xs font-sans font-light">
                      Add custom engraving initials and finalize gift choices.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-12 gap-6 pt-2">
                    {/* Input box */}
                    <div className="md:col-span-7 space-y-4">
                      <div>
                        <label className="block text-[10px] uppercase text-white/50 tracking-wider font-brand mb-1.5 font-light" htmlFor="initials-input">
                          Engraved Initials (Optional - e.g. "A.K." / "LOVED")
                        </label>
                        <div className="relative">
                          <input
                            type="text"
                            maxLength={8}
                            value={selections.engraving}
                            onChange={(e) => setSelections(prev => ({ ...prev, engraving: e.target.value }))}
                            placeholder="Type initials..."
                            className="w-full bg-[#0d1a29]/80 border border-[#CBB26A]/20 focus:border-[#CBB26A] text-white placeholder-white/30 text-xs p-3.5 font-mono uppercase tracking-widest outline-none transition-colors"
                            id="initials-input"
                          />
                          <PenTool className="absolute right-3.5 top-3.5 w-4 h-4 text-white/30" />
                        </div>
                      </div>

                      {/* Gift Wrap checkbox */}
                      <label className="flex items-center space-x-3 cursor-pointer group" id="gift-checkbox">
                        <input
                          type="checkbox"
                          checked={selections.giftWrap}
                          onChange={(e) => setSelections(prev => ({ ...prev, giftWrap: e.target.checked }))}
                          className="opacity-0 absolute"
                        />
                        <div className={`h-4 w-4 border flex items-center justify-center transition-all ${
                          selections.giftWrap ? 'border-[#CBB26A] bg-[#CBB26A]/10' : 'border-[#CBB26A]/30 bg-transparent'
                        }`}>
                          {selections.giftWrap && <Check className="w-3 h-3 text-[#CBB26A] stroke-[2.5]" />}
                        </div>
                        <span className="text-xs text-white/80 font-sans font-light group-hover:text-white transition-colors">
                          Include Classic Premium Old Gold Ribbon Gift Box (Free)
                        </span>
                      </label>
                    </div>

                    {/* Simple live preview block */}
                    <div className="md:col-span-5 bg-[#0d1a29]/60 p-4 border border-[#CBB26A]/15 border-dashed flex flex-col justify-between">
                      <span className="text-[9px] uppercase tracking-widest text-[#CBB26A] font-brand block mb-2 border-b border-[#CBB26A]/10 pb-1">
                        Selected configuration
                      </span>
                      <ul className="space-y-1 text-[11px] text-white/80 font-sans font-light">
                        <li>Style: <strong className="text-white font-medium">{selections.type}</strong></li>
                        <li>Alloy: <strong className="text-white font-medium">{selections.metal}</strong></li>
                        <li>Stone: <strong className="text-white font-medium">{selections.gemstone}</strong></li>
                        <li>Details: <strong className="text-white font-medium">{selections.engraving ? `"${selections.engraving.toUpperCase()}"` : 'Plain Solid'}</strong></li>
                      </ul>
                      <div className="pt-2 border-t border-[#CBB26A]/10 mt-2 flex items-center justify-between text-xs font-brand tracking-wider">
                        <span className="text-white/50 text-[10px] uppercase">Estimate:</span>
                        <span className="text-[#CBB26A] font-semibold text-sm">{getCustomPriceStr()}</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Stepper Footer Controls */}
            <div className="flex justify-between items-center pt-8 border-t border-[#CBB26A]/10 mt-6 font-brand">
              <button
                disabled={currentStepIdx === 0}
                onClick={() => setCurrentStepIdx((idx) => idx - 1)}
                className={`text-xs uppercase tracking-widest transition-colors ${
                  currentStepIdx === 0 
                  ? 'text-white/20 cursor-not-allowed' 
                  : 'text-white/60 hover:text-[#CBB26A]'
                }`}
                id="builder-prev"
              >
                Back
              </button>

              {currentStepIdx < steps.length ? (
                <button
                  onClick={() => setCurrentStepIdx((idx) => idx + 1)}
                  className="bg-[#CBB26A]/10 hover:bg-[#CBB26A]/20 text-[#CBB26A] border border-[#CBB26A]/30 px-5 py-2 text-xs tracking-widest uppercase font-medium transition-all flex items-center space-x-1.5"
                  id="builder-skip-step"
                >
                  <span>Skip Step</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              ) : (
                <a
                  href={generateBespokeText()}
                  target="_blank"
                  rel="noreferrer"
                  className="bg-[#CBB26A] hover:bg-white text-[#112233] px-6 py-2.5 text-xs font-semibold tracking-widest uppercase transition-all flex items-center space-x-1.5 shadow-xl"
                  id="builder-submit"
                >
                  <MessageCircle className="w-4 h-4 stroke-[2]" />
                  <span>Send Blueprint via WhatsApp</span>
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Right Column: Direct Traditional WhatsApp Inquiry Card */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-[#0d1a29]/80 border border-[#CBB26A]/20 p-8 shadow-2xl relative">
            <div className="h-10 w-10 bg-[#CBB26A]/10 border border-[#CBB26A]/30 flex items-center justify-center mb-6">
              <Gift className="w-5 h-5 text-[#CBB26A]" />
            </div>

            <h3 className="font-brand text-xl text-white tracking-widest uppercase font-normal mb-3">
              Direct Consultations
            </h3>

            <p className="text-white/75 text-xs leading-relaxed font-sans font-light mb-6">
              Prefer keeping it direct? Avoid the builders, and speak one-on-one with our leading designer about custom creations, heritage heirloom redesigns, corporate gifting portfolios, or custom lengths. 
              <br /><br />
              Receive beautiful complimentary sketches, diamond grading cards, and localized metal weights on demand.
            </p>

            {/* Direct WhatsApp booking button for custom pieces */}
            <a
              href={generateDirectInquiryText()}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full bg-[#CBB26A] text-[#112233] py-4 rounded-none font-brand text-xs font-bold tracking-[0.2em] hover:bg-white transition-all duration-300 flex items-center justify-center space-x-2.5 shadow-xl active:scale-98 uppercase"
              id="direct-inquire-whatsapp"
            >
              <MessageCircle className="w-4 h-4 stroke-[2]" />
              <span>Inquire via WhatsApp</span>
            </a>

            {/* Aesthetic signature or stamp below */}
            <div className="mt-8 border-t border-[#CBB26A]/10 pt-6 flex items-center space-x-3 text-[10px] tracking-widest uppercase text-white/50 font-sans">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></span>
              <span>Master Goldsmiths Online Now</span>
            </div>
          </div>

          {/* Quick FAQ / trust factors layout */}
          <div className="p-4 border border-[#CBB26A]/10 bg-[#112233]/40 text-left text-xs text-white/60 space-y-3 font-sans font-light">
            <p className="font-medium text-white tracking-widest font-brand text-[10px] uppercase">✦ Timelines &amp; Guarantees</p>
            <p leading-relaxed="true">Custom sketches are generated within <strong>24-48 hours</strong> free of charge. Crafting finishes take between 5 to 14 days based on piece intricacy. Secure insured express shipping across India is complimentary.</p>
          </div>
        </div>

      </div>
    </section>
  );
}
