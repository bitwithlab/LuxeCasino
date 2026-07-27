import React, { useState } from 'react';
import { PromoOffer, ViewTab } from '../types';
import { HorizontalScrollContainer } from '../components/HorizontalScrollContainer';

interface OffersViewProps {
  offers: PromoOffer[];
  onNavigateTab: (tab: ViewTab) => void;
  onClaimOffer: (offer: PromoOffer) => void;
}

export const OffersView: React.FC<OffersViewProps> = ({
  offers,
  onClaimOffer,
}) => {
  const [claimedIds, setClaimedIds] = useState<string[]>([]);

  const handleClaim = (offer: PromoOffer) => {
    setClaimedIds((prev) => [...prev, offer.id]);
    onClaimOffer(offer);
  };

  const carouselOffers = offers.filter((o) => o.image);
  const listOffers = offers.filter((o) => !o.image);

  return (
    <div className="pt-20 pb-28 px-4 sm:px-6 md:px-8 max-w-6xl mx-auto space-y-8">
      {/* Title Header */}
      <div>
        <h1 className="font-['Playfair_Display'] font-semibold text-3xl md:text-4xl text-[#f2ca50]">
          Exclusive Offers
        </h1>
        <p className="font-['Inter'] text-sm text-[#d0c5af] mt-1">
          Elevate your experience with tailored rewards. Swipe side-to-side to explore bonuses.
        </p>
      </div>

      {/* Featured Promo Side-Scrolling Carousel */}
      <section>
        <HorizontalScrollContainer showArrows={true} arrowSize="md" className="gap-5 pb-3">
          {carouselOffers.map((offer) => {
            const isClaimed = claimedIds.includes(offer.id);
            return (
              <div
                key={offer.id}
                className="min-w-[85vw] sm:min-w-[400px] h-64 rounded-2xl relative overflow-hidden snap-center glass-panel gold-glow flex-shrink-0 border border-[#d4af37]/30"
              >
                <div className="absolute inset-0 z-0">
                  <img
                    src={offer.image}
                    alt={offer.title}
                    className="w-full h-full object-cover opacity-60"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#10141a] via-[#10141a]/70 to-transparent" />
                </div>

                <div className="absolute inset-0 z-10 p-6 flex flex-col justify-end">
                  <div className="inline-flex items-center gap-1.5 bg-[#1c2026]/80 backdrop-blur-md px-3 py-1 rounded-full mb-2 w-fit border border-[#d4af37]/20">
                    <span className="material-symbols-outlined text-xs text-[#f2ca50]">stars</span>
                    <span className="font-['Inter'] text-[11px] font-semibold text-[#f2ca50] uppercase tracking-wider">
                      {offer.tag}
                    </span>
                  </div>

                  <h2 className="font-['Playfair_Display'] font-semibold text-xl sm:text-2xl text-[#dfe2eb] mb-2 leading-snug">
                    {offer.title}
                  </h2>

                  <button
                    onClick={() => handleClaim(offer)}
                    disabled={isClaimed}
                    className={`font-['Inter'] font-bold text-xs px-6 py-2.5 rounded-xl w-fit transition-all active:scale-95 ${
                      isClaimed
                        ? 'bg-[#25a55a] text-[#003115]'
                        : 'bg-[#d4af37] text-[#554300] hover:bg-[#ffe088] btn-gold-glow'
                    }`}
                  >
                    {isClaimed ? 'Claimed ✓' : offer.buttonText}
                  </button>
                </div>
              </div>
            );
          })}
        </HorizontalScrollContainer>
      </section>

      {/* Available Bonuses Section */}
      <section className="space-y-4">
        <h3 className="font-['Inter'] font-semibold text-xs text-[#d0c5af] uppercase tracking-[0.1em]">
          Available Bonuses
        </h3>

        <div className="space-y-4">
          {listOffers.map((offer) => {
            const isClaimed = claimedIds.includes(offer.id);

            return (
              <div
                key={offer.id}
                className="glass-panel rounded-2xl p-5 flex flex-col md:flex-row gap-5 items-start md:items-center relative overflow-hidden group border border-white/5 hover:border-[#d4af37]/30 transition-all"
              >
                <div className="w-12 h-12 rounded-full bg-[#1c2026] flex items-center justify-center flex-shrink-0 border border-white/5 group-hover:border-[#d4af37]/40 transition-colors">
                  <span className="material-symbols-outlined text-[#f2ca50] text-2xl">
                    {offer.id.includes('reload')
                      ? 'refresh'
                      : offer.id.includes('table')
                      ? 'style'
                      : 'confirmation_number'}
                  </span>
                </div>

                <div className="flex-grow flex flex-col gap-1.5">
                  <h4 className="font-['Playfair_Display'] font-semibold text-xl text-[#dfe2eb]">
                    {offer.title}
                  </h4>
                  <p className="font-['Inter'] text-xs text-[#d0c5af]">{offer.description}</p>

                  <div className="flex flex-wrap gap-2 mt-1">
                    {offer.wagering && (
                      <div className="inline-flex items-center gap-1 bg-[#262a31] px-3 py-1 rounded-full border border-white/5">
                        <span className="material-symbols-outlined text-xs text-[#d0c5af]">sync</span>
                        <span className="font-['Inter'] text-[11px] text-[#d0c5af]">{offer.wagering}</span>
                      </div>
                    )}

                    {offer.expiresIn && (
                      <div className="inline-flex items-center gap-1 bg-[#93000a]/20 px-3 py-1 rounded-full border border-[#ffb4ab]/20">
                        <span className="material-symbols-outlined text-xs text-[#ffb4ab]">timer</span>
                        <span className="font-['Inter'] text-[11px] text-[#ffb4ab]">{offer.expiresIn}</span>
                      </div>
                    )}

                    {offer.prizePool && (
                      <div className="inline-flex items-center gap-1 bg-[#25a55a]/20 px-3 py-1 rounded-full border border-[#25a55a]/30">
                        <span className="material-symbols-outlined text-xs text-[#66dd8b]">emoji_events</span>
                        <span className="font-['Inter'] text-[11px] text-[#66dd8b]">{offer.prizePool}</span>
                      </div>
                    )}
                  </div>
                </div>

                <button
                  onClick={() => handleClaim(offer)}
                  disabled={isClaimed}
                  className={`w-full md:w-auto font-['Inter'] font-bold text-xs px-6 py-3 rounded-xl transition-all active:scale-95 ${
                    isClaimed
                      ? 'bg-[#25a55a] text-[#003115]'
                      : offer.id === 'friday-reload'
                      ? 'bg-[#d4af37] text-[#554300] hover:bg-[#ffe088]'
                      : 'bg-transparent border-2 border-[#f2ca50] text-[#f2ca50] hover:bg-[#f2ca50]/10'
                  }`}
                >
                  {isClaimed ? 'Claimed ✓' : offer.buttonText}
                </button>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
