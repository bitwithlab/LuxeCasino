import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface OnboardingViewProps {
  onComplete: () => void;
}

interface SlideData {
  id: number;
  title: string;
  description: string;
  badge?: string;
  image: string;
}

const SLIDES: SlideData[] = [
  {
    id: 0,
    badge: 'LUXECASINO PRESENTATION',
    title: 'The Sovereign Standard',
    description: "Experience the world's most exclusive online casino, where luxury meets every spin and deal.",
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAOonedksJYyixFhUQjy8c_ob9GKQOtC3_B-wwnRUXUFgfuRHTBvje-yTRxaLKf3T5_9fDVbtZ2ylPd8oAA4YHqkLuq7EE0rN_Z1xXBDpyvMJjx0djIiWWyUO098D1lwmdBrAG35W3_oYYPoBHQQ1hXQ2FngvXcG9C-cH3wTx5Yy_81F3_H9sMbQVbSf1Qy0_Rz1dqX6Z6b0KtY1YR2jpMbQAp0U_alfm2L2YcydBK4pL7OalC4iDucATjrxDicxzAQ9cDzh5Fzwd8',
  },
  {
    id: 1,
    badge: 'INSTANT PAYOUTS & CRYPTO',
    title: 'Seamless Wealth',
    description: 'Effortless deposits and lightning-fast withdrawals via crypto or fiat. Your fortune, your way.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAMs7i8Y5YyE32R02Y9jF0e3T2C8yS_X9b6U2-S4L-Lp3d5I7Z9C_L2A1V8b7N6P3E0Q9W8R7T6Y5U4I3O2P1L0K9J8H7G6F5D4S3A2Z1X9C8V7B6N5M4',
  },
  {
    id: 2,
    badge: '24/7 VIP ASSISTANCE',
    title: 'Elite Guardianship',
    description: 'Enjoy peace of mind with our dedicated 24/7 support and world-class responsible gambling tools.',
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1000&auto=format&fit=crop',
  },
];

export const OnboardingView: React.FC<OnboardingViewProps> = ({ onComplete }) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);

  const slide = SLIDES[currentSlide];

  const handleNext = () => {
    if (currentSlide < SLIDES.length - 1) {
      setCurrentSlide((prev) => prev + 1);
    } else {
      onComplete();
    }
  };

  const handlePrev = () => {
    if (currentSlide > 0) {
      setCurrentSlide((prev) => prev - 1);
    }
  };

  // Touch swipe support
  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStartX(e.touches[0].clientX);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX === null) return;
    const touchEndX = e.changedTouches[0].clientX;
    const diff = touchStartX - touchEndX;

    if (diff > 50) {
      // Swiped left -> next
      handleNext();
    } else if (diff < -50) {
      // Swiped right -> prev
      handlePrev();
    }
    setTouchStartX(null);
  };

  return (
    <div
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="fixed inset-0 z-50 bg-[#0a0e14] text-[#dfe2eb] flex flex-col justify-between overflow-hidden select-none font-['Inter']"
    >
      {/* Background Graphic Showcase with luxury overlay gradients */}
      <div className="relative w-full h-[58%] sm:h-[62%] overflow-hidden flex items-center justify-center bg-[#0d1117]">
        <AnimatePresence mode="wait">
          <motion.div
            key={slide.id}
            initial={{ opacity: 0, scale: 1.08 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0 w-full h-full"
          >
            {/* Custom High-Res Background Image per slide */}
            {slide.id === 0 && (
              <div className="relative w-full h-full">
                <img
                  src={slide.image}
                  alt="Sovereign Standard"
                  className="w-full h-full object-cover object-center filter brightness-90 contrast-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0e14] via-[#0a0e14]/40 to-transparent" />
                <div className="absolute inset-0 bg-radial from-transparent via-[#0a0e14]/30 to-[#0a0e14]" />
              </div>
            )}

            {slide.id === 1 && (
              <div className="relative w-full h-full flex items-center justify-center p-6 bg-gradient-to-b from-[#141820] to-[#0a0e14]">
                {/* Custom Styled Metal Luxe Card & Crypto Display */}
                <div className="relative w-full max-w-sm h-64 sm:h-72 rounded-3xl p-6 glass-panel border border-[#d4af37]/30 gold-glow flex flex-col justify-between overflow-hidden shadow-2xl">
                  {/* Glass reflections */}
                  <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-to-br from-[#f2ca50]/20 to-transparent rounded-full filter blur-2xl pointer-events-none" />
                  
                  {/* Floating Gold Coin Accents */}
                  <div className="absolute -top-3 -right-3 w-12 h-12 rounded-full bg-gradient-to-br from-[#ffe088] to-[#b8860b] shadow-lg flex items-center justify-center border border-[#fff] animate-bounce">
                    <span className="material-symbols-outlined text-[#554300] text-xl font-bold">currency_bitcoin</span>
                  </div>

                  {/* Credit Card Simulation */}
                  <div className="relative z-10 space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="font-['Playfair_Display'] font-bold text-lg text-[#f2ca50] tracking-wider">
                        LUXECASINO
                      </span>
                      <span className="font-['Inter'] text-[10px] text-[#d0c5af] tracking-widest uppercase bg-[#10141a]/80 px-2 py-0.5 rounded border border-white/10">
                        INFINITY REWARDS
                      </span>
                    </div>

                    <div className="pt-4 space-y-1">
                      <div className="w-10 h-7 rounded bg-gradient-to-r from-[#e6c656] to-[#997a15] mb-3 border border-white/20 shadow-inner flex items-center justify-center">
                        <div className="w-6 h-4 border border-black/30 rounded-sm grid grid-cols-2 gap-0.5 p-0.5">
                          <div className="bg-black/20 rounded-xs"></div>
                          <div className="bg-black/20 rounded-xs"></div>
                        </div>
                      </div>
                      <p className="font-mono text-base tracking-[0.2em] text-[#dfe2eb] font-semibold drop-shadow">
                        4039 1234 5678 9012
                      </p>
                    </div>
                  </div>

                  <div className="relative z-10 flex justify-between items-end pt-2 border-t border-white/10">
                    <div>
                      <p className="text-[9px] uppercase tracking-wider text-[#d0c5af]">CARDHOLDER</p>
                      <p className="text-xs font-semibold text-[#dfe2eb]">ALEXANDER R. CHEN</p>
                    </div>
                    <div className="text-right">
                      <p className="text-[9px] uppercase tracking-wider text-[#d0c5af]">VALID THRU</p>
                      <p className="text-xs font-semibold text-[#f2ca50]">12/28</p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {slide.id === 2 && (
              <div className="relative w-full h-full flex items-center justify-center p-6 bg-gradient-to-b from-[#141824] to-[#0a0e14]">
                {/* 3D Gold Lock / Security Vault Emblem */}
                <div className="relative w-56 h-56 sm:w-64 sm:h-64 flex items-center justify-center">
                  <div className="absolute inset-0 rounded-full bg-[#d4af37]/10 animate-ping opacity-25" />
                  <div className="w-48 h-48 sm:w-56 sm:h-56 rounded-3xl bg-gradient-to-br from-[#262a31] via-[#10141a] to-[#0a0e14] border-2 border-[#d4af37]/50 gold-glow flex flex-col items-center justify-center p-6 text-center space-y-3 shadow-2xl relative">
                    <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#ffe088] via-[#d4af37] to-[#8a6d10] p-0.5 shadow-xl flex items-center justify-center">
                      <div className="w-full h-full rounded-full bg-[#10141a] flex items-center justify-center">
                        <span className="material-symbols-outlined text-4xl text-[#f2ca50]">
                          lock_reset
                        </span>
                      </div>
                    </div>
                    <div>
                      <span className="font-['Playfair_Display'] text-sm font-bold text-[#f2ca50] tracking-wider uppercase block">
                        SAFE & LICENSED
                      </span>
                      <span className="text-[10px] text-[#d0c5af] tracking-wide">
                        24/7 ENCRYPTED VAULT
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Slide Text Content & Navigation Bar */}
      <div className="relative z-20 px-6 sm:px-10 pb-8 pt-4 flex-1 flex flex-col justify-between max-w-lg mx-auto w-full">
        {/* Title and Description */}
        <div className="space-y-3 text-center sm:text-left my-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={slide.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
              className="space-y-2"
            >
              <h2 className="font-['Playfair_Display'] font-bold text-3xl sm:text-4xl text-[#f2ca50] tracking-tight leading-snug">
                {slide.title}
              </h2>
              <p className="font-['Inter'] text-sm sm:text-base text-[#d0c5af] leading-relaxed max-w-md">
                {slide.description}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Footer Navigation: Skip - Dots - Next / Get Started */}
        <div className="pt-6 flex items-center justify-between border-t border-white/5">
          {/* Skip Button */}
          <button
            onClick={onComplete}
            className="font-['Inter'] text-sm font-medium text-[#d0c5af] hover:text-[#dfe2eb] transition-colors py-2 px-3 -ml-3"
          >
            Skip
          </button>

          {/* Pagination Dots */}
          <div className="flex items-center gap-2">
            {SLIDES.map((s, idx) => (
              <button
                key={s.id}
                onClick={() => setCurrentSlide(idx)}
                className={`transition-all duration-300 rounded-full ${
                  idx === currentSlide
                    ? 'w-7 h-2 bg-[#f2ca50] shadow-[0_0_10px_rgba(242,202,80,0.6)]'
                    : 'w-2 h-2 bg-white/20 hover:bg-white/40'
                }`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>

          {/* Next / Get Started Button */}
          <button
            onClick={handleNext}
            className={`font-['Inter'] font-bold text-sm px-6 py-3 rounded-xl transition-all duration-300 flex items-center gap-2 active:scale-95 shadow-lg ${
              currentSlide === SLIDES.length - 1
                ? 'bg-gradient-to-r from-[#ffe088] via-[#f2ca50] to-[#d4af37] text-[#10141a] hover:brightness-110 btn-gold-glow'
                : 'bg-[#f2ca50] text-[#10141a] hover:bg-[#ffe088]'
            }`}
          >
            <span>{currentSlide === SLIDES.length - 1 ? 'Get Started' : 'Next'}</span>
            <span className="material-symbols-outlined text-lg font-bold">
              {currentSlide === SLIDES.length - 1 ? 'arrow_forward' : 'chevron_right'}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};
