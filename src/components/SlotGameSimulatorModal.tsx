import React, { useState } from 'react';
import { GameItem } from '../types';

interface SlotGameSimulatorModalProps {
  game: GameItem | null;
  isOpen: boolean;
  onClose: () => void;
  userBalance: number;
  onUpdateBalance: (amountChange: number, description: string) => void;
}

const SYMBOLS = ['💎', '👑', '7️⃣', '🎰', '🔔', '🏺', '✨'];

export const SlotGameSimulatorModal: React.FC<SlotGameSimulatorModalProps> = ({
  game,
  isOpen,
  onClose,
  userBalance,
  onUpdateBalance,
}) => {
  const [betAmount, setBetAmount] = useState<number>(game?.minBet || 50);
  const [reels, setReels] = useState<string[]>(['👑', '💎', '👑']);
  const [isSpinning, setIsSpinning] = useState<boolean>(false);
  const [lastWin, setLastWin] = useState<number | null>(null);
  const [message, setMessage] = useState<string>('Good luck! Select bet and click SPIN.');

  if (!isOpen || !game) return null;

  const handleAdjustBet = (delta: number) => {
    const newBet = Math.max(10, Math.min(betAmount + delta, userBalance));
    setBetAmount(newBet);
  };

  const handleSpin = () => {
    if (userBalance < betAmount) {
      setMessage('Insufficient balance! Deposit funds to continue playing.');
      return;
    }

    setIsSpinning(true);
    setLastWin(null);
    setMessage('Spinning the reels...');

    // Deduct bet amount immediately
    onUpdateBalance(-betAmount, `Wager on ${game.title}`);

    // Spin animation interval
    let spinsCount = 0;
    const interval = setInterval(() => {
      setReels([
        SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)],
        SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)],
        SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)],
      ]);
      spinsCount++;
      if (spinsCount >= 15) {
        clearInterval(interval);
        
        // Final outcome
        const finalReels = [
          SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)],
          SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)],
          SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)],
        ];

        // Force a win ~50% probability for fun interactive experience
        if (Math.random() < 0.45) {
          const winSymbol = SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)];
          finalReels[0] = winSymbol;
          finalReels[1] = winSymbol;
          if (Math.random() < 0.5) finalReels[2] = winSymbol;
        }

        setReels(finalReels);
        setIsSpinning(false);

        // Calculate Payout
        let multiplier = 0;
        if (finalReels[0] === finalReels[1] && finalReels[1] === finalReels[2]) {
          multiplier = 10; // Triple match
        } else if (finalReels[0] === finalReels[1] || finalReels[1] === finalReels[2] || finalReels[0] === finalReels[2]) {
          multiplier = 2.5; // Double match
        }

        if (multiplier > 0) {
          const winAmount = betAmount * multiplier;
          setLastWin(winAmount);
          onUpdateBalance(winAmount, `${game.title} Win`);
          setMessage(`🎉 JACKPOT! You won $${winAmount.toLocaleString()} (${multiplier}x)!`);
        } else {
          setMessage('No match this round. Try another spin!');
        }
      }
    }, 100);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-xl">
      <div className="relative w-full max-w-xl bg-[#0a0e14] border border-[#d4af37]/40 rounded-2xl overflow-hidden shadow-2xl glass-panel flex flex-col">
        {/* Header Bar */}
        <div className="flex justify-between items-center px-6 py-4 border-b border-white/10 bg-[#1c2026]/80">
          <div className="flex items-center gap-3">
            <span className="material-symbols-outlined text-[#f2ca50] text-2xl">casino</span>
            <div>
              <h3 className="font-['Playfair_Display'] font-bold text-lg text-[#dfe2eb]">{game.title}</h3>
              <p className="font-['Inter'] text-xs text-[#d0c5af]">Provider: {game.provider}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-[#d0c5af] hover:text-[#dfe2eb] p-1.5 rounded-full hover:bg-white/10 transition-colors"
          >
            <span className="material-symbols-outlined text-xl">close</span>
          </button>
        </div>

        {/* Game Stage */}
        <div className="relative p-6 sm:p-8 flex flex-col items-center justify-center bg-gradient-to-b from-[#10141a] via-[#1c2026] to-[#0a0e14] min-h-[300px]">
          {/* Decorative Gold Frame */}
          <div className="relative w-full max-w-md bg-[#0a0e14] border-2 border-[#d4af37] rounded-2xl p-6 vip-glow flex flex-col items-center">
            {/* Status Header */}
            <div className="mb-4 text-center">
              <span className="inline-block px-3 py-1 rounded-full bg-[#d4af37]/15 border border-[#d4af37]/30 font-['Inter'] text-xs font-semibold text-[#f2ca50] uppercase tracking-widest">
                RTP {game.rtp || '96.5%'} • Volatility {game.volatility || 'High'}
              </span>
            </div>

            {/* Reel Display */}
            <div className="flex justify-center items-center gap-3 sm:gap-4 my-4 w-full bg-[#181c22] p-4 rounded-xl border border-white/10 shadow-inner">
              {reels.map((symbol, i) => (
                <div
                  key={i}
                  className={`w-20 h-24 sm:w-24 sm:h-28 rounded-xl bg-gradient-to-b from-[#262a31] to-[#10141a] border border-[#d4af37]/30 flex items-center justify-center text-4xl sm:text-5xl shadow-lg transition-transform ${
                    isSpinning ? 'animate-bounce scale-95 opacity-80' : 'scale-100'
                  }`}
                >
                  {symbol}
                </div>
              ))}
            </div>

            {/* Win Alert Banner */}
            {lastWin !== null && (
              <div className="mt-2 px-4 py-2 bg-[#25a55a]/20 border border-[#66dd8b] rounded-xl text-center text-[#66dd8b] font-['Playfair_Display'] font-bold text-lg animate-pulse">
                +${lastWin.toLocaleString()} WIN!
              </div>
            )}

            {/* Sub Message */}
            <p className="font-['Inter'] text-xs text-[#d0c5af] text-center mt-3 h-5">
              {message}
            </p>
          </div>
        </div>

        {/* Control Footer */}
        <div className="p-6 bg-[#10141a] border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* Bet Adjuster */}
          <div className="flex items-center gap-3 bg-[#181c22] p-2 rounded-xl border border-[#4d4635] w-full sm:w-auto justify-between">
            <button
              onClick={() => handleAdjustBet(-25)}
              disabled={isSpinning || betAmount <= 10}
              className="w-9 h-9 rounded-lg bg-[#262a31] hover:bg-[#353940] text-[#dfe2eb] flex items-center justify-center disabled:opacity-40 transition-colors"
            >
              <span className="material-symbols-outlined text-lg">remove</span>
            </button>
            <div className="text-center px-4">
              <p className="font-['Inter'] text-[10px] text-[#d0c5af] uppercase tracking-wider">Bet Amount</p>
              <p className="font-['Inter'] font-semibold text-base text-[#dfe2eb]">${betAmount}.00</p>
            </div>
            <button
              onClick={() => handleAdjustBet(25)}
              disabled={isSpinning || betAmount >= userBalance}
              className="w-9 h-9 rounded-lg bg-[#262a31] hover:bg-[#353940] text-[#dfe2eb] flex items-center justify-center disabled:opacity-40 transition-colors"
            >
              <span className="material-symbols-outlined text-lg">add</span>
            </button>
          </div>

          {/* Quick Bet Presets */}
          <div className="hidden sm:flex gap-1.5">
            {[25, 50, 100, 250].map((amt) => (
              <button
                key={amt}
                onClick={() => setBetAmount(amt)}
                className={`px-3 py-1.5 rounded-lg border text-xs font-['Inter'] font-semibold transition-colors ${
                  betAmount === amt
                    ? 'border-[#d4af37] bg-[#d4af37]/20 text-[#f2ca50]'
                    : 'border-[#31353c] text-[#d0c5af] hover:border-[#d4af37]/50'
                }`}
              >
                ${amt}
              </button>
            ))}
          </div>

          {/* Spin CTA */}
          <button
            onClick={handleSpin}
            disabled={isSpinning}
            className="w-full sm:w-auto flex-1 bg-[#d4af37] hover:bg-[#ffe088] text-[#554300] font-['Inter'] font-bold text-sm py-3.5 px-8 rounded-xl flex items-center justify-center gap-2 btn-gold-glow transition-all disabled:opacity-50 active:scale-[0.98]"
          >
            <span className="material-symbols-outlined text-xl">
              {isSpinning ? 'cached' : 'play_circle'}
            </span>
            <span>{isSpinning ? 'SPINNING...' : 'SPIN NOW'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
