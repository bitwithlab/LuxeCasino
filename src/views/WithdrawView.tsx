import React, { useState } from 'react';

interface WithdrawViewProps {
  availableBalance: number;
  onBack: () => void;
  onConfirmWithdrawal: (amount: number, method: string) => void;
}

export const WithdrawView: React.FC<WithdrawViewProps> = ({
  availableBalance,
  onBack,
  onConfirmWithdrawal,
}) => {
  const [withdrawAmount, setWithdrawAmount] = useState<number>(5000);
  const [method, setMethod] = useState<'bitcoin' | 'bank' | 'ethereum'>('bitcoin');
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleQuickSelect = (amt: number) => {
    setWithdrawAmount(Math.min(amt, availableBalance));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (withdrawAmount <= 0 || withdrawAmount > availableBalance) return;

    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setIsSuccess(true);
      setTimeout(() => {
        const methodLabel =
          method === 'bitcoin'
            ? 'Bitcoin (BTC)'
            : method === 'bank'
            ? 'Bank Transfer'
            : 'Ethereum (ETH)';
        onConfirmWithdrawal(withdrawAmount, methodLabel);
      }, 1000);
    }, 1200);
  };

  return (
    <div className="pt-20 pb-36 px-4 sm:px-6 max-w-xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4 py-2 border-b border-white/5">
        <button
          onClick={onBack}
          className="w-10 h-10 rounded-full bg-[#181c22] hover:bg-[#353940] flex items-center justify-center text-[#dfe2eb] transition-colors"
        >
          <span className="material-symbols-outlined text-xl">arrow_back</span>
        </button>
        <h1 className="font-['Playfair_Display'] font-semibold text-2xl text-[#f2ca50]">
          Withdraw Funds
        </h1>
      </div>

      {/* Available Balance Header */}
      <section className="flex flex-col items-center justify-center py-4 text-center">
        <p className="font-['Inter'] text-xs font-semibold text-[#d0c5af] uppercase tracking-widest mb-2">
          Available for Withdrawal
        </p>
        <div className="flex items-baseline gap-1 font-['Playfair_Display'] font-bold text-3xl sm:text-4xl text-[#dfe2eb]">
          <span className="text-[#f2ca50]">$</span>
          <span>{availableBalance.toLocaleString()}</span>
          <span className="text-xl sm:text-2xl text-[#d0c5af]">.00</span>
        </div>
      </section>

      {/* Amount Input */}
      <section className="space-y-3">
        <div className="glass-panel rounded-2xl p-4 gold-border-focus transition-all">
          <label className="block font-['Inter'] font-semibold text-xs text-[#d0c5af] mb-1.5" htmlFor="withdraw-amount">
            Withdrawal Amount
          </label>
          <div className="flex items-center">
            <span className="font-['Playfair_Display'] font-semibold text-2xl text-[#f2ca50] mr-2">
              $
            </span>
            <input
              id="withdraw-amount"
              type="number"
              value={withdrawAmount || ''}
              onChange={(e) => setWithdrawAmount(Number(e.target.value))}
              placeholder="0.00"
              className="w-full bg-transparent border-none text-[#dfe2eb] font-['Playfair_Display'] font-bold text-2xl sm:text-3xl focus:ring-0 focus:outline-none"
            />
          </div>
        </div>

        {/* Quick Chips */}
        <div className="grid grid-cols-4 gap-2.5">
          <button
            type="button"
            onClick={() => handleQuickSelect(100)}
            className={`py-2 px-3 rounded-xl border text-xs font-['Inter'] font-semibold transition-colors bg-[#0a0e14] ${
              withdrawAmount === 100
                ? 'border-[#f2ca50] text-[#f2ca50]'
                : 'border-[#31353c] text-[#dfe2eb] hover:border-[#f2ca50]/50'
            }`}
          >
            $100
          </button>
          <button
            type="button"
            onClick={() => handleQuickSelect(500)}
            className={`py-2 px-3 rounded-xl border text-xs font-['Inter'] font-semibold transition-colors bg-[#0a0e14] ${
              withdrawAmount === 500
                ? 'border-[#f2ca50] text-[#f2ca50]'
                : 'border-[#31353c] text-[#dfe2eb] hover:border-[#f2ca50]/50'
            }`}
          >
            $500
          </button>
          <button
            type="button"
            onClick={() => handleQuickSelect(1000)}
            className={`py-2 px-3 rounded-xl border text-xs font-['Inter'] font-semibold transition-colors ${
              withdrawAmount === 1000
                ? 'border-[#f2ca50] bg-[#f2ca50]/10 text-[#f2ca50]'
                : 'border-[#31353c] text-[#dfe2eb] hover:border-[#f2ca50]/50'
            }`}
          >
            $1k
          </button>
          <button
            type="button"
            onClick={() => handleQuickSelect(availableBalance)}
            className={`py-2 px-3 rounded-xl border text-xs font-['Inter'] font-semibold transition-colors bg-[#0a0e14] ${
              withdrawAmount === availableBalance
                ? 'border-[#f2ca50] text-[#f2ca50]'
                : 'border-[#31353c] text-[#dfe2eb] hover:border-[#f2ca50]/50'
            }`}
          >
            MAX
          </button>
        </div>
      </section>

      {/* Withdrawal Methods */}
      <section className="space-y-3">
        <h2 className="font-['Playfair_Display'] font-semibold text-xl text-[#dfe2eb]">
          Withdrawal Method
        </h2>

        <div className="flex flex-col gap-3">
          {/* Bitcoin */}
          <label
            onClick={() => setMethod('bitcoin')}
            className={`glass-panel rounded-2xl p-4 flex items-center justify-between cursor-pointer transition-all border ${
              method === 'bitcoin'
                ? 'border-[#f2ca50] bg-[#d4af37]/10 shadow-[0_0_15px_rgba(212,175,55,0.15)]'
                : 'border-white/5 hover:border-white/10'
            }`}
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-[#1c2026] flex items-center justify-center border border-white/5">
                <span className="material-symbols-outlined text-[#F7931A] text-2xl">
                  currency_bitcoin
                </span>
              </div>
              <div>
                <p className="font-['Inter'] font-semibold text-sm text-[#dfe2eb]">
                  Bitcoin (BTC)
                </p>
                <p className="font-['Inter'] text-xs text-[#66dd8b] flex items-center gap-1">
                  <span className="material-symbols-outlined text-sm">bolt</span> Instant (15-30 mins)
                </p>
              </div>
            </div>
            <input
              type="radio"
              name="withdraw-method"
              checked={method === 'bitcoin'}
              onChange={() => setMethod('bitcoin')}
              className="accent-[#f2ca50] w-5 h-5"
            />
          </label>

          {/* Bank Transfer */}
          <label
            onClick={() => setMethod('bank')}
            className={`glass-panel rounded-2xl p-4 flex items-center justify-between cursor-pointer transition-all border ${
              method === 'bank'
                ? 'border-[#f2ca50] bg-[#d4af37]/10 shadow-[0_0_15px_rgba(212,175,55,0.15)]'
                : 'border-white/5 hover:border-white/10'
            }`}
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-[#1c2026] flex items-center justify-center border border-white/5">
                <span className="material-symbols-outlined text-[#d0c5af] text-2xl">
                  account_balance
                </span>
              </div>
              <div>
                <p className="font-['Inter'] font-semibold text-sm text-[#dfe2eb]">
                  Bank Transfer
                </p>
                <p className="font-['Inter'] text-xs text-[#d0c5af]">1-3 Business Days</p>
              </div>
            </div>
            <input
              type="radio"
              name="withdraw-method"
              checked={method === 'bank'}
              onChange={() => setMethod('bank')}
              className="accent-[#f2ca50] w-5 h-5"
            />
          </label>

          {/* Ethereum */}
          <label
            onClick={() => setMethod('ethereum')}
            className={`glass-panel rounded-2xl p-4 flex items-center justify-between cursor-pointer transition-all border ${
              method === 'ethereum'
                ? 'border-[#f2ca50] bg-[#d4af37]/10 shadow-[0_0_15px_rgba(212,175,55,0.15)]'
                : 'border-white/5 hover:border-white/10'
            }`}
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-[#1c2026] flex items-center justify-center border border-white/5">
                <span className="material-symbols-outlined text-[#627EEA] text-2xl">
                  token
                </span>
              </div>
              <div>
                <p className="font-['Inter'] font-semibold text-sm text-[#dfe2eb]">
                  Ethereum (ETH)
                </p>
                <p className="font-['Inter'] text-xs text-[#66dd8b] flex items-center gap-1">
                  <span className="material-symbols-outlined text-sm">bolt</span> Instant (10 mins)
                </p>
              </div>
            </div>
            <input
              type="radio"
              name="withdraw-method"
              checked={method === 'ethereum'}
              onChange={() => setMethod('ethereum')}
              className="accent-[#f2ca50] w-5 h-5"
            />
          </label>
        </div>
      </section>

      {/* Sticky Bottom Action */}
      <div className="fixed bottom-0 left-0 w-full p-4 sm:p-6 bg-[#10141a]/95 backdrop-blur-xl border-t border-white/10 z-40">
        <div className="max-w-xl mx-auto space-y-3">
          <button
            onClick={handleSubmit}
            disabled={isProcessing || isSuccess || withdrawAmount > availableBalance}
            className={`w-full py-4 rounded-xl font-['Inter'] font-bold text-sm shadow-[0_0_24px_rgba(212,175,55,0.2)] flex justify-center items-center gap-2 transition-all active:scale-[0.98] ${
              isSuccess
                ? 'bg-[#25a55a] text-[#003115]'
                : 'bg-[#d4af37] text-[#554300] hover:bg-[#ffe088]'
            }`}
          >
            {isProcessing ? (
              <span className="flex items-center gap-2">
                <span className="material-symbols-outlined animate-spin text-lg">
                  progress_activity
                </span>
                Processing Withdrawal...
              </span>
            ) : isSuccess ? (
              <span className="flex items-center gap-2">
                <span className="material-symbols-outlined text-lg">check_circle</span>
                Withdrawal Submitted
              </span>
            ) : (
              <>
                <span className="material-symbols-outlined text-lg">outbound</span>
                <span>Confirm ${withdrawAmount.toLocaleString()} Withdrawal</span>
              </>
            )}
          </button>

          <p className="text-center font-['Inter'] text-xs text-[#d0c5af]/60">
            Play responsibly. Set limits that work for you.
          </p>
        </div>
      </div>
    </div>
  );
};
