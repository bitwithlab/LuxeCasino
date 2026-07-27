import React, { useState } from 'react';
import { GameItem, ViewTab } from '../types';
import { HorizontalScrollContainer } from '../components/HorizontalScrollContainer';

interface HomeLobbyViewProps {
  games: GameItem[];
  onSelectGame: (game: GameItem) => void;
  onNavigateTab: (tab: ViewTab) => void;
  onPlayGameModal: (game: GameItem) => void;
  onOpenOnboarding?: () => void;
}

export const HomeLobbyView: React.FC<HomeLobbyViewProps> = ({
  games,
  onSelectGame,
  onNavigateTab,
  onPlayGameModal,
  onOpenOnboarding,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<'all' | 'slot' | 'live' | 'roulette' | 'blackjack' | 'exclusive'>('all');

  const featuredGames = games.filter((g) => g.isExclusive || g.isLive);
  
  const categoryGames = games.filter((g) => {
    if (activeCategory === 'all') return true;
    if (activeCategory === 'slot') return g.category === 'slot';
    if (activeCategory === 'live') return g.isLive;
    if (activeCategory === 'roulette') return g.category === 'roulette';
    if (activeCategory === 'blackjack') return g.category === 'blackjack';
    if (activeCategory === 'exclusive') return g.isExclusive;
    return true;
  });

  const filteredGames = categoryGames.filter((g) =>
    g.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    g.provider.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="pt-20 pb-28 px-4 sm:px-6 md:px-8 max-w-7xl mx-auto space-y-6">
      {/* Live Mega Jackpot & Tour Banner */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-gradient-to-r from-[#1c2026] via-[#10141a] to-[#1c2026] border border-[#d4af37]/30 p-3.5 sm:p-4 rounded-2xl gold-glow">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-[#d4af37]/15 border border-[#d4af37]/40 flex items-center justify-center text-[#f2ca50] flex-shrink-0 animate-pulse">
            <span className="material-symbols-outlined text-xl">casino</span>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold uppercase tracking-widest text-[#f2ca50]">GLOBAL MEGA JACKPOT</span>
              <span className="w-2 h-2 rounded-full bg-[#66dd8b] animate-ping" />
            </div>
            <p className="font-['Playfair_Display'] font-bold text-xl sm:text-2xl text-[#ffe088]">
              $3,842,910<span className="text-sm font-sans text-[#d0c5af]">.45</span>
            </p>
          </div>
        </div>

        {onOpenOnboarding && (
          <button
            onClick={onOpenOnboarding}
            className="flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-[#0a0e14] hover:bg-[#262a31] border border-[#d4af37]/40 text-[#f2ca50] font-['Inter'] text-xs font-semibold transition-all active:scale-95 shadow-md self-start sm:self-auto"
          >
            <span className="material-symbols-outlined text-sm">explore</span>
            <span>App Walkthrough Tour</span>
          </button>
        )}
      </div>

      {/* Hero Desktop Visual */}
      <div className="hidden lg:flex relative rounded-2xl overflow-hidden min-h-[220px] bg-[#0a0e14] border border-[#d4af37]/20 p-8 flex-col justify-end glass-card gold-glow">
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-40 mix-blend-luminosity"
          style={{
            backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuAOonedksJYyixFhUQjy8c_ob9GKQOtC3_B-wwnRUXUFgfuRHTBvje-yTRxaLKf3T5_9fDVbtZ2ylPd8oAA4YHqkLuq7EE0rN_Z1xXBDpyvMJjx0djIiWWyUO098D1lwmdBrAG35W3_oYYPoBHQQ1hXQ2FngvXcG9C-cH3wTx5Yy_81F3_H9sMbQVbSf1Qy0_Rz1dqX6Z6b0KtY1YR2jpMbQAp0U_alfm2L2YcydBK4pL7OalC4iDucATjrxDicxzAQ9cDzh5Fzwd8')`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#10141a] via-[#10141a]/80 to-transparent" />
        <div className="relative z-10 max-w-xl">
          <div className="inline-flex items-center gap-1.5 bg-[#d4af37]/15 border border-[#d4af37]/30 px-3 py-1 rounded-full mb-3">
            <span className="material-symbols-outlined text-xs text-[#f2ca50]">workspace_premium</span>
            <span className="font-['Inter'] text-xs font-semibold text-[#f2ca50] tracking-wider uppercase">High-Roller Lounge</span>
          </div>
          <h1 className="font-['Playfair_Display'] font-bold text-3xl xl:text-4xl text-[#dfe2eb] mb-2 leading-tight">
            Experience <span className="text-[#f2ca50]">Unrivaled</span> Prestige.
          </h1>
          <p className="font-['Inter'] text-sm text-[#d0c5af]">
            Enter a world of high-stakes precision and exclusive privileges. Your private lounge awaits.
          </p>
        </div>
      </div>

      {/* Search Input Bar */}
      <div className="relative w-full max-w-2xl mx-auto">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
          <span className="material-symbols-outlined text-[#d0c5af] text-xl">search</span>
        </div>
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search games, providers..."
          className="w-full bg-[#0a0e14] text-[#dfe2eb] font-['Inter'] text-sm py-3.5 pl-12 pr-4 rounded-full border border-[#262a31] focus:outline-none focus:border-[#f2ca50] focus:ring-1 focus:ring-[#f2ca50] transition-colors placeholder-[#d0c5af]/50 shadow-lg"
        />
        {searchQuery && (
          <button
            onClick={() => setSearchQuery('')}
            className="absolute inset-y-0 right-0 pr-4 flex items-center text-[#d0c5af] hover:text-[#dfe2eb]"
          >
            <span className="material-symbols-outlined text-lg">close</span>
          </button>
        )}
      </div>

      {/* Side-Scrolling Category Pills Bar (Touch Swipe & Arrow Nav supported) */}
      <section className="w-full">
        <HorizontalScrollContainer showArrows={true} arrowSize="sm" className="gap-2.5 py-1">
          {[
            { id: 'all', label: 'All Games', icon: 'grid_view' },
            { id: 'exclusive', label: 'Exclusives', icon: 'workspace_premium' },
            { id: 'live', label: 'Live Dealer', icon: 'podium' },
            { id: 'slot', label: 'Slots', icon: 'casino' },
            { id: 'roulette', label: 'Roulette', icon: 'motion_photos_on' },
            { id: 'blackjack', label: 'Blackjack', icon: 'style' },
          ].map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id as typeof activeCategory)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-full font-['Inter'] font-semibold text-xs whitespace-nowrap transition-all active:scale-95 flex-shrink-0 border ${
                  isActive
                    ? 'bg-[#d4af37] text-[#554300] border-[#f2ca50] shadow-[0_0_15px_rgba(212,175,55,0.35)]'
                    : 'bg-[#181c22] text-[#d0c5af] border-white/5 hover:border-white/20 hover:text-[#dfe2eb]'
                }`}
              >
                <span className="material-symbols-outlined text-base">{cat.icon}</span>
                <span>{cat.label}</span>
              </button>
            );
          })}
        </HorizontalScrollContainer>
      </section>

      {/* If Searching or Filtered, render category or search grid */}
      {searchQuery ? (
        <section>
          <h2 className="font-['Playfair_Display'] font-bold text-2xl text-[#dfe2eb] mb-4">
            Search Results ({filteredGames.length})
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredGames.map((game) => (
              <div
                key={game.id}
                onClick={() => onSelectGame(game)}
                className="glass-card rounded-2xl overflow-hidden border border-white/10 hover:border-[#d4af37]/40 transition-all cursor-pointer group p-3 flex gap-4 items-center"
              >
                <img
                  src={game.image}
                  alt={game.title}
                  className="w-20 h-20 rounded-xl object-cover group-hover:scale-105 transition-transform"
                />
                <div className="flex-1">
                  <h3 className="font-['Playfair_Display'] font-semibold text-lg text-[#f2ca50]">
                    {game.title}
                  </h3>
                  <p className="font-['Inter'] text-xs text-[#d0c5af] mb-2">{game.provider}</p>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onPlayGameModal(game);
                    }}
                    className="px-3 py-1 rounded-lg bg-[#d4af37] text-[#554300] font-['Inter'] text-xs font-bold hover:bg-[#ffe088] transition-colors"
                  >
                    PLAY
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      ) : (
        <>
          {/* Featured Exclusives Side-Scrolling Section */}
          <section className="space-y-3">
            <div className="flex justify-between items-end">
              <div>
                <h2 className="font-['Playfair_Display'] font-semibold text-2xl md:text-3xl text-[#dfe2eb]">
                  Featured Exclusives
                </h2>
                <p className="text-xs text-[#d0c5af]">Swipe side-to-side to browse VIP tables</p>
              </div>
              <button
                onClick={() => onNavigateTab('games')}
                className="font-['Inter'] text-xs font-semibold text-[#f2ca50] uppercase tracking-wider hover:text-[#ffe088] transition-colors"
              >
                VIEW ALL
              </button>
            </div>

            {/* Horizontal Side-Scrolling Row wrapped in HorizontalScrollContainer */}
            <HorizontalScrollContainer showArrows={true} arrowSize="md" className="gap-5 pb-3">
              {featuredGames.map((game) => (
                <div
                  key={game.id}
                  onClick={() => onSelectGame(game)}
                  className="relative min-w-[270px] sm:min-w-[320px] h-[320px] sm:h-[350px] rounded-2xl overflow-hidden snap-center glass-card border border-[#d4af37]/30 vip-card-glow group cursor-pointer flex-shrink-0"
                >
                  <img
                    src={game.image}
                    alt={game.title}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-80"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a0e14] via-[#0a0e14]/40 to-transparent" />

                  {/* Badge top right */}
                  <div className="absolute top-4 right-4 bg-[#0a0e14]/80 backdrop-blur-md px-3 py-1 rounded-full border border-white/10 flex items-center gap-1.5">
                    {game.isLive ? (
                      <>
                        <span className="w-2 h-2 rounded-full bg-[#66dd8b] animate-pulse"></span>
                        <span className="font-['Inter'] text-xs font-semibold text-[#dfe2eb]">Live</span>
                      </>
                    ) : (
                      <>
                        <span className="material-symbols-outlined text-xs text-[#f2ca50]">workspace_premium</span>
                        <span className="font-['Inter'] text-xs font-semibold text-[#f2ca50]">Exclusive</span>
                      </>
                    )}
                  </div>

                  {/* Info bottom */}
                  <div className="absolute bottom-0 left-0 w-full p-5 flex flex-col justify-end">
                    <h3 className="font-['Playfair_Display'] font-semibold text-xl text-[#f2ca50] mb-1">
                      {game.title}
                    </h3>
                    <p className="font-['Inter'] text-xs text-[#d0c5af] mb-3 line-clamp-1">
                      {game.description || game.provider}
                    </p>

                    <div className="flex justify-between items-center">
                      <span className="font-['Inter'] text-xs bg-[#1c2026] px-2.5 py-1 rounded text-[#f2ca50] border border-[#d4af37]/20">
                        {game.rtp ? `RTP ${game.rtp}` : `Min $${game.minBet}`}
                      </span>

                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onPlayGameModal(game);
                        }}
                        className="px-4 py-1.5 rounded-lg bg-[#d4af37] text-[#554300] font-['Inter'] font-bold text-xs hover:bg-[#ffe088] transition-colors btn-gold-glow"
                      >
                        PLAY NOW
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </HorizontalScrollContainer>
          </section>

          {/* Games Category Grid */}
          <section className="space-y-4">
            <div className="flex justify-between items-end">
              <h2 className="font-['Playfair_Display'] font-semibold text-2xl md:text-3xl text-[#dfe2eb]">
                {activeCategory === 'all'
                  ? 'All Games'
                  : activeCategory.toUpperCase() + ' Games'}
              </h2>
              <button
                onClick={() => onNavigateTab('games')}
                className="font-['Inter'] text-xs text-[#d0c5af] hover:text-[#f2ca50] transition-colors"
              >
                See All
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
              {filteredGames.map((game) => (
                <div
                  key={game.id}
                  onClick={() => onSelectGame(game)}
                  className="relative h-44 sm:h-52 rounded-2xl overflow-hidden glass-card group cursor-pointer border border-white/10 hover:border-[#d4af37]/40 transition-all flex flex-col justify-between"
                >
                  <img
                    src={game.image}
                    alt={game.title}
                    className="absolute inset-0 w-full h-full object-cover opacity-75 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a0e14] via-transparent to-transparent" />

                  {/* Top Badges */}
                  <div className="relative p-2.5 flex justify-between items-center z-10">
                    {game.isLive ? (
                      <span className="flex items-center gap-1 bg-[#ffb4ab]/20 border border-[#ffb4ab]/30 backdrop-blur-md px-2 py-0.5 rounded-full text-[9px] font-bold text-[#ffb4ab] uppercase">
                        <span className="w-1 h-1 rounded-full bg-[#ffb4ab] animate-pulse"></span>
                        Live
                      </span>
                    ) : (
                      <span className="bg-[#0a0e14]/70 backdrop-blur-md px-2 py-0.5 rounded-full border border-white/10 text-[9px] text-[#f2ca50] uppercase font-semibold">
                        {game.category}
                      </span>
                    )}
                  </div>

                  {/* Bottom Text */}
                  <div className="relative p-3.5 w-full z-10">
                    <h4 className="font-['Playfair_Display'] font-semibold text-base text-[#dfe2eb] leading-tight">
                      {game.title}
                    </h4>
                    <span className="font-['Inter'] text-xs text-[#f2ca50] mt-0.5 block">
                      {game.rtp ? `RTP ${game.rtp}` : `Min $${game.minBet}`}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </>
      )}
    </div>
  );
};
