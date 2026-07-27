import React, { useState } from 'react';
import { GameItem } from '../types';
import { HorizontalScrollContainer } from '../components/HorizontalScrollContainer';

interface LiveCasinoViewProps {
  games: GameItem[];
  onSelectGame: (game: GameItem) => void;
  onPlayGameModal: (game: GameItem) => void;
}

export const LiveCasinoView: React.FC<LiveCasinoViewProps> = ({
  games,
  onSelectGame,
  onPlayGameModal,
}) => {
  const [selectedFilter, setSelectedFilter] = useState<'All' | 'Blackjack' | 'Roulette' | 'Baccarat' | 'Game Shows'>('All');

  const liveGames = games.filter((g) => g.isLive || g.category !== 'slot');

  const filteredGames = liveGames.filter((g) => {
    if (selectedFilter === 'All') return true;
    if (selectedFilter === 'Blackjack') return g.category === 'blackjack';
    if (selectedFilter === 'Roulette') return g.category === 'roulette';
    if (selectedFilter === 'Baccarat') return g.category === 'baccarat';
    if (selectedFilter === 'Game Shows') return g.category === 'gameshow';
    return true;
  });

  const priveGame = liveGames.find((g) => g.id === 'prive-blackjack') || liveGames[0];

  return (
    <div className="pt-20 pb-28 px-4 sm:px-6 md:px-8 max-w-6xl mx-auto space-y-6">
      {/* Title */}
      <div>
        <h1 className="font-['Playfair_Display'] font-semibold text-3xl md:text-4xl text-[#dfe2eb]">
          Live Casino
        </h1>
        <p className="font-['Inter'] text-sm text-[#d0c5af] mt-1">Real-time dealers streamed in 4K high definition.</p>
      </div>

      {/* Filter Tabs wrapped in HorizontalScrollContainer */}
      <div className="w-full">
        <HorizontalScrollContainer showArrows={true} arrowSize="sm" className="gap-2.5 py-1">
          {(['All', 'Blackjack', 'Roulette', 'Baccarat', 'Game Shows'] as const).map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedFilter(cat)}
              className={`px-5 py-2.5 rounded-full font-['Inter'] font-semibold text-xs whitespace-nowrap transition-all active:scale-95 flex-shrink-0 ${
                selectedFilter === cat
                  ? 'bg-[#d4af37] text-[#554300] shadow-[0_0_15px_rgba(212,175,55,0.3)]'
                  : 'border border-[#31353c] text-[#d0c5af] hover:bg-[#1c2026] hover:text-[#dfe2eb]'
              }`}
            >
              {cat}
            </button>
          ))}
        </HorizontalScrollContainer>
      </div>

      {/* VIP Featured Card (Privé Blackjack) if "All" or "Blackjack" selected */}
      {(selectedFilter === 'All' || selectedFilter === 'Blackjack') && priveGame && (
        <div
          onClick={() => onSelectGame(priveGame)}
          className="relative rounded-2xl overflow-hidden glass-card border border-[#d4af37]/40 vip-glow group cursor-pointer aspect-[21/9] sm:aspect-[2.5/1]"
        >
          <img
            src={priveGame.image}
            alt={priveGame.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />

          {/* Badges */}
          <div className="absolute top-3 left-3 flex items-center gap-1.5 bg-[#ffb4ab]/20 border border-[#ffb4ab]/40 backdrop-blur-md px-2.5 py-1 rounded-full">
            <span className="w-1.5 h-1.5 rounded-full bg-[#ffb4ab] animate-pulse"></span>
            <span className="text-[10px] font-bold text-[#ffb4ab] uppercase tracking-wider">Live</span>
          </div>

          <div className="absolute top-3 right-3 bg-[#0a0e14]/70 backdrop-blur-md px-2.5 py-1 rounded-full border border-white/10 flex items-center gap-1">
            <span className="material-symbols-outlined text-xs text-[#f2ca50]">group</span>
            <span className="text-[10px] text-[#dfe2eb] font-semibold">{priveGame.livePlayers || 84}</span>
          </div>

          {/* Bottom Banner */}
          <div className="absolute bottom-3 left-4 right-4 flex justify-between items-end">
            <div>
              <p className="font-['Inter'] text-[10px] font-semibold text-[#f2ca50] uppercase tracking-widest mb-0.5">
                VIP Exclusive
              </p>
              <h3 className="font-['Playfair_Display'] font-bold text-xl sm:text-2xl text-white">
                {priveGame.title}
              </h3>
            </div>
            <div className="text-right flex items-center gap-3">
              <div>
                <p className="font-['Inter'] text-[10px] text-[#d0c5af]">Min Bet</p>
                <p className="font-['Inter'] font-semibold text-sm text-[#66dd8b]">${priveGame.minBet}</p>
              </div>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onPlayGameModal(priveGame);
                }}
                className="px-4 py-2 rounded-xl bg-[#d4af37] text-[#554300] font-['Inter'] font-bold text-xs hover:bg-[#ffe088] transition-colors"
              >
                JOIN TABLE
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Grid of Other Live Games */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
        {filteredGames
          .filter((g) => g.id !== priveGame?.id || selectedFilter !== 'All')
          .map((game) => (
            <div
              key={game.id}
              onClick={() => onSelectGame(game)}
              className="relative rounded-2xl overflow-hidden glass-card border border-white/10 hover:border-[#d4af37]/40 transition-all cursor-pointer group aspect-[3/4] flex flex-col justify-between"
            >
              <img
                src={game.image}
                alt={game.title}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-80"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />

              {/* Badges */}
              <div className="relative p-2.5 flex justify-between items-center z-10">
                <span className="flex items-center gap-1 bg-[#ffb4ab]/20 border border-[#ffb4ab]/30 backdrop-blur-md px-2 py-0.5 rounded-full text-[9px] font-bold text-[#ffb4ab] uppercase">
                  <span className="w-1 h-1 rounded-full bg-[#ffb4ab] animate-pulse"></span>
                  Live
                </span>
                {game.livePlayers && (
                  <span className="bg-[#0a0e14]/70 backdrop-blur-md px-2 py-0.5 rounded-full border border-white/10 text-[9px] text-[#dfe2eb]">
                    {game.livePlayers.toLocaleString()}
                  </span>
                )}
              </div>

              {/* Title & Min Bet */}
              <div className="relative p-3 z-10">
                <h3 className="font-['Inter'] font-semibold text-sm text-white leading-tight mb-1">
                  {game.title}
                </h3>
                <p className="font-['Inter'] text-[11px] text-[#d0c5af]">
                  ${game.minBet} - ${game.maxBet ? game.maxBet.toLocaleString() : '10,000'}
                </p>
              </div>
            </div>
          ))}
      </div>
    </div>
  );
};
