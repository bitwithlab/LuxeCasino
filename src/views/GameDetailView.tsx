import React, { useState } from 'react';
import { GameItem } from '../types';

interface GameDetailViewProps {
  game: GameItem;
  onBack: () => void;
  onPlay: (game: GameItem, bet: number) => void;
  onOpenDeposit: () => void;
}

export const GameDetailView: React.FC<GameDetailViewProps> = ({
  game,
  onBack,
  onPlay,
  onOpenDeposit,
}) => {
  const [betAmount, setBetAmount] = useState<number>(game.minBet || 50);
  const [isFavorited, setIsFavorited] = useState<boolean>(false);

  const handleAdjustBet = (delta: number) => {
    setBetAmount((prev) => Math.max(10, prev + delta));
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: game.title,
        text: `Play ${game.title} at LuxeCasino!`,
        url: window.location.href,
      }).catch(() => {});
    } else {
      alert(`Link copied for ${game.title}!`);
    }
  };

  return (
    <div className="pt-16 pb-36 px-4 sm:px-6 md:px-8 max-w-4xl mx-auto w-full min-h-screen flex flex-col justify-between">
      {/* Navigation Sub-header */}
      <div className="flex items-center justify-between py-4 border-b border-white/5">
        <button
          onClick={onBack}
          className="text-[#f2ca50] hover:opacity-80 transition-opacity p-2 -ml-2 rounded-full bg-[#181c22] flex items-center justify-center"
        >
          <span className="material-symbols-outlined text-xl">arrow_back</span>
        </button>

        <h2 className="font-['Playfair_Display'] font-bold text-xl text-[#f2ca50]">
          LuxeCasino
        </h2>

        <button
          onClick={onOpenDeposit}
          className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#1c2026] border border-white/10 hover:border-[#d4af37]/40 transition-colors"
        >
          <span className="font-['Inter'] font-semibold text-xs text-[#66dd8b]">$24,500</span>
          <span className="w-5 h-5 rounded-full bg-[#d4af37] text-[#554300] flex items-center justify-center font-bold text-xs">
            +
          </span>
        </button>
      </div>

      {/* Main Content */}
      <div className="mt-6 space-y-8">
        {/* Game Hero Card */}
        <div className="relative w-full h-[380px] sm:h-[460px] rounded-3xl overflow-hidden gold-glow border border-[#d4af37]/30 shadow-2xl">
          <img
            src={game.image}
            alt={game.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#10141a] via-[#10141a]/30 to-transparent flex flex-col justify-end p-6" />

          {/* Top Badges & Actions */}
          <div className="absolute inset-x-0 bottom-0 p-6 flex justify-between items-end z-10">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="bg-[#1c2026]/80 backdrop-blur-md px-3 py-1 rounded-full font-['Inter'] text-xs text-[#dfe2eb] border border-white/10 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#66dd8b] animate-pulse"></span>
                  Premium Slot
                </span>
              </div>
              <h1 className="font-['Playfair_Display'] font-bold text-2xl sm:text-4xl text-white">
                {game.title}
              </h1>
              <p className="font-['Inter'] text-xs sm:text-sm text-[#c2c7d0] mt-1">
                Provider: {game.provider}
              </p>
            </div>

            {/* Favorite & Share Buttons */}
            <div className="flex gap-2 sm:gap-3">
              <button
                onClick={() => setIsFavorited(!isFavorited)}
                className={`w-11 h-11 rounded-full glass-panel flex items-center justify-center transition-all active:scale-95 ${
                  isFavorited ? 'text-[#ffb4ab]' : 'text-white hover:text-[#f2ca50]'
                }`}
              >
                <span className="material-symbols-outlined text-xl">
                  {isFavorited ? 'favorite' : 'favorite'}
                </span>
              </button>
              <button
                onClick={handleShare}
                className="w-11 h-11 rounded-full glass-panel flex items-center justify-center text-white hover:text-[#f2ca50] transition-colors active:scale-95"
              >
                <span className="material-symbols-outlined text-xl">share</span>
              </button>
            </div>
          </div>
        </div>

        {/* Stats Bento Grid */}
        <div className="grid grid-cols-3 gap-3 sm:gap-4">
          <div className="glass-panel rounded-2xl p-4 flex flex-col items-center justify-center text-center">
            <span className="material-symbols-outlined text-[#f2ca50] mb-1">percent</span>
            <span className="font-['Inter'] text-[11px] font-semibold text-[#c2c7d0] uppercase tracking-wider">
              RTP
            </span>
            <span className="font-['Playfair_Display'] font-bold text-xl sm:text-2xl text-white mt-0.5">
              {game.rtp || '96.5%'}
            </span>
          </div>

          <div className="glass-panel rounded-2xl p-4 flex flex-col items-center justify-center text-center">
            <span className="material-symbols-outlined text-[#ffb4ab] mb-1">trending_up</span>
            <span className="font-['Inter'] text-[11px] font-semibold text-[#c2c7d0] uppercase tracking-wider">
              Volatility
            </span>
            <span className="font-['Playfair_Display'] font-bold text-xl sm:text-2xl text-white mt-0.5">
              {game.volatility || 'High'}
            </span>
          </div>

          <div className="glass-panel rounded-2xl p-4 flex flex-col items-center justify-center text-center">
            <span className="material-symbols-outlined text-[#66dd8b] mb-1">emoji_events</span>
            <span className="font-['Inter'] text-[11px] font-semibold text-[#c2c7d0] uppercase tracking-wider">
              Max Win
            </span>
            <span className="font-['Playfair_Display'] font-bold text-xl sm:text-2xl text-[#66dd8b] mt-0.5">
              {game.maxWin || '10,000X'}
            </span>
          </div>
        </div>

        {/* Description */}
        <div className="space-y-3">
          <h2 className="font-['Playfair_Display'] font-semibold text-2xl text-white">
            About The Game
          </h2>
          <p className="font-['Inter'] text-sm sm:text-base text-[#d0c5af] leading-relaxed">
            {game.description ||
              'Step into the opulence of an ancient empire ruled by the Emerald Empress. This high-volatility, 5-reel video slot offers exclusive expanding wilds, a mesmerizing free spins bonus round, and the chance to unlock the mythical Empress Treasury. Designed for players who appreciate sophisticated aesthetics and massive win potential.'}
          </p>
        </div>
      </div>

      {/* Fixed Bottom Bet Bar */}
      <div className="fixed bottom-0 left-0 w-full z-40 glass-panel px-4 sm:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-4 rounded-t-2xl shadow-[0_-8px_30px_rgba(0,0,0,0.8)] border-t border-white/10">
        {/* Bet Adjuster */}
        <div className="flex items-center justify-between w-full sm:w-auto bg-[#262a31] rounded-xl p-2 border border-[#4d4635]">
          <button
            onClick={() => handleAdjustBet(-25)}
            disabled={betAmount <= 10}
            className="w-10 h-10 rounded-lg text-white hover:text-[#f2ca50] hover:bg-[#353940] transition-colors flex items-center justify-center disabled:opacity-40"
          >
            <span className="material-symbols-outlined">remove</span>
          </button>
          
          <div className="px-6 text-center">
            <div className="font-['Inter'] text-[10px] text-[#c2c7d0] uppercase tracking-wider">Bet Amount</div>
            <div className="font-['Inter'] text-base font-bold text-white">${betAmount}.00</div>
          </div>

          <button
            onClick={() => handleAdjustBet(25)}
            className="w-10 h-10 rounded-lg text-white hover:text-[#f2ca50] hover:bg-[#353940] transition-colors flex items-center justify-center"
          >
            <span className="material-symbols-outlined">add</span>
          </button>
        </div>

        {/* Play Button */}
        <button
          onClick={() => onPlay(game, betAmount)}
          className="w-full sm:w-auto flex-1 max-w-md bg-[#d4af37] text-[#554300] font-['Inter'] font-bold text-sm sm:text-base py-4 px-8 rounded-xl hover:bg-[#ffe088] active:scale-[0.98] transition-all duration-200 flex items-center justify-center gap-2 shadow-[0_4px_20px_rgba(212,175,55,0.35)]"
        >
          <span className="material-symbols-outlined text-xl">play_circle</span>
          <span>PLAY NOW</span>
        </button>
      </div>
    </div>
  );
};
