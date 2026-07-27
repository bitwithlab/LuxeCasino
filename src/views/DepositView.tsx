import React, { useState } from 'react';

interface DepositViewProps {
  onBack: () => void;
  onConfirmDeposit: (amount: number, method: string) => void;
}

export const DepositView: React.FC<DepositViewProps> = ({ onBack, onConfirmDeposit }) => {
  const [currencyType, setCurrencyType] = useState<'Fiat' | 'Crypto'>('Fiat');
  const [selectedMethod, setSelectedMethod] = useState<'card' | 'bank' | 'btc'>('card');
  const [amount, setAmount] = useState<number>(250);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleQuickSelect = (val: number) => {
    setAmount(val);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (amount <= 0) return;

    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setIsSuccess(true);
      setTimeout(() => {
        const methodTitle =
          selectedMethod === 'card'
            ? 'Credit Card'
            : selectedMethod === 'bank'
            ? 'Bank Transfer'
            : 'Bitcoin (BTC)';
        onConfirmDeposit(amount, methodTitle);
      }, 1000);
    }, 1200);
  };

  return (
    <div className="pt-20 pb-32 px-4 sm:px-6 max-w-xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4 py-2 border-b border-white/5">
        <button
          onClick={onBack}
          className="w-10 h-10 rounded-full bg-[#181c22] hover:bg-[#353940] flex items-center justify-center text-[#dfe2eb] transition-colors"
        >
          <span className="material-symbols-outlined text-xl">arrow_back</span>
        </button>
        <h1 className="font-['Playfair_Display'] font-semibold text-2xl text-[#f2ca50]">
          Deposit Funds
        </h1>
      </div>

      {/* Currency Toggle */}
      <div className="glass-card rounded-xl p-1 flex">
        <button
          onClick={() => setCurrencyType('Fiat')}
          className={`flex-1 py-2.5 text-center font-['Inter'] font-semibold text-xs rounded-lg transition-all ${
            currencyType === 'Fiat'
              ? 'bg-[#d4af37] text-[#554300] shadow-sm'
              : 'text-[#d0c5af] hover:text-[#dfe2eb]'
          }`}
        >
          Fiat
        </button>
        <button
          onClick={() => setCurrencyType('Crypto')}
          className={`flex-1 py-2.5 text-center font-['Inter'] font-semibold text-xs rounded-lg transition-all ${
            currencyType === 'Crypto'
              ? 'bg-[#d4af37] text-[#554300] shadow-sm'
              : 'text-[#d0c5af] hover:text-[#dfe2eb]'
          }`}
        >
          Crypto
        </button>
      </div>

      {/* Select Method */}
      <section className="space-y-3">
        <h2 className="font-['Inter'] font-semibold text-xs text-[#d0c5af] uppercase tracking-wider">
          Select Method
        </h2>

        <div className="grid gap-3">
          {/* Credit Card */}
          <div
            onClick={() => setSelectedMethod('card')}
            className={`glass-card rounded-2xl p-4 flex items-center gap-4 cursor-pointer transition-all border ${
              selectedMethod === 'card'
                ? 'border-[#d4af37] bg-[#31353c]/30 shadow-[0_0_15px_rgba(212,175,55,0.15)]'
                : 'border-white/5 hover:border-white/10'
            }`}
          >
            <div className="w-12 h-12 rounded-full bg-[#262a31] flex items-center justify-center text-[#d4af37]">
              <span className="material-symbols-outlined text-2xl">credit_card</span>
            </div>
            <div className="flex-1">
              <h3 className="font-['Inter'] font-semibold text-sm text-[#dfe2eb]">Credit Card</h3>
              <p className="font-['Inter'] text-xs text-[#d0c5af]">Instant • Min $50</p>
            </div>
            <div
              className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                selectedMethod === 'card' ? 'border-[#d4af37]' : 'border-[#4d4635]'
              }`}
            >
              {selectedMethod === 'card' && <div className="w-3 h-3 rounded-full bg-[#25a55a]" />}
            </div>
          </div>

          {/* Bank Transfer */}
          <div
            onClick={() => setSelectedMethod('bank')}
            className={`glass-card rounded-2xl p-4 flex items-center gap-4 cursor-pointer transition-all border ${
              selectedMethod === 'bank'
                ? 'border-[#d4af37] bg-[#31353c]/30 shadow-[0_0_15px_rgba(212,175,55,0.15)]'
                : 'border-white/5 hover:border-white/10'
            }`}
          >
            <div className="w-12 h-12 rounded-full bg-[#262a31] flex items-center justify-center text-[#c2c7d0]">
              <span className="material-symbols-outlined text-2xl">account_balance</span>
            </div>
            <div className="flex-1">
              <h3 className="font-['Inter'] font-semibold text-sm text-[#dfe2eb]">Bank Transfer</h3>
              <p className="font-['Inter'] text-xs text-[#d0c5af]">1-3 Days • Min $100</p>
            </div>
            <div
              className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                selectedMethod === 'bank' ? 'border-[#d4af37]' : 'border-[#4d4635]'
              }`}
            >
              {selectedMethod === 'bank' && <div className="w-3 h-3 rounded-full bg-[#25a55a]" />}
            </div>
          </div>

          {/* Bitcoin */}
          <div
            onClick={() => setSelectedMethod('btc')}
            className={`glass-card rounded-2xl p-4 flex items-center gap-4 cursor-pointer transition-all border ${
              selectedMethod === 'btc'
                ? 'border-[#d4af37] bg-[#31353c]/30 shadow-[0_0_15px_rgba(212,175,55,0.15)]'
                : 'border-white/5 hover:border-white/10'
            }`}
          >
            <div className="w-12 h-12 rounded-full bg-[#262a31] flex items-center justify-center text-[#F7931A]">
              <span className="material-symbols-outlined text-2xl">currency_bitcoin</span>
            </div>
            <div className="flex-1">
              <h3 className="font-['Inter'] font-semibold text-sm text-[#dfe2eb]">Bitcoin (BTC)</h3>
              <p className="font-['Inter'] text-xs text-[#d0c5af]">Crypto Network • Min $20</p>
            </div>
            <div
              className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                selectedMethod === 'btc' ? 'border-[#d4af37]' : 'border-[#4d4635]'
              }`}
            >
              {selectedMethod === 'btc' && <div className="w-3 h-3 rounded-full bg-[#25a55a]" />}
            </div>
          </div>
        </div>
      </section>

      {/* Deposit Amount */}
      <section className="space-y-3">
        <h2 className="font-['Inter'] font-semibold text-xs text-[#d0c5af] uppercase tracking-wider">
          Deposit Amount
        </h2>

        {/* Input Field */}
        <div className="relative rounded-2xl bg-[#0a0e14] border border-[#1c2026] flex items-center px-4 py-3 input-glow transition-all">
          <span className="text-[#66dd8b] font-['Playfair_Display'] font-semibold text-2xl mr-2">
            $
          </span>
          <input
            type="number"
            value={amount || ''}
            onChange={(e) => setAmount(Number(e.target.value))}
            placeholder="0.00"
            className="w-full bg-transparent border-none text-[#dfe2eb] font-['Playfair_Display'] font-bold text-2xl sm:text-3xl focus:ring-0 focus:outline-none"
          />
        </div>

        {/* Quick Select Chips */}
        <div className="flex gap-2.5 overflow-x-auto hide-scrollbar pt-1">
          {[50, 100, 250, 500, 1000].map((val) => (
            <button
              key={val}
              type="button"
              onClick={() => handleQuickSelect(val)}
              className={`flex-shrink-0 px-5 py-2.5 rounded-full border font-['Inter'] font-semibold text-xs transition-colors ${
                amount === val
                  ? 'bg-[#d4af37]/20 border-[#d4af37] text-[#d4af37]'
                  : 'border-[#31353c] text-[#d0c5af] hover:border-[#d4af37]/50'
              }`}
            >
              ${val}
            </button>
          ))}
        </div>
      </section>

      {/* Bottom Sticky CTA */}
      <div className="fixed bottom-0 left-0 w-full p-4 sm:p-6 bg-[#10141a]/95 backdrop-blur-xl border-t border-white/10 z-40">
        <div className="max-w-xl mx-auto space-y-3">
          <button
            onClick={handleSubmit}
            disabled={isProcessing || isSuccess}
            className={`w-full py-4 rounded-xl font-['Inter'] font-bold text-sm shadow-[0_4px_20px_rgba(212,175,55,0.3)] transition-all active:scale-[0.98] ${
              isSuccess
                ? 'bg-[#25a55a] text-[#003115]'
                : 'bg-[#d4af37] text-[#241a00] hover:bg-[#ffe088]'
            }`}
          >
            {isProcessing ? (
              <span className="flex items-center justify-center gap-2">
                <span className="material-symbols-outlined animate-spin text-lg">
                  progress_activity
                </span>
                Processing Deposit...
              </span>
            ) : isSuccess ? (
              <span className="flex items-center justify-center gap-2">
                <span className="material-symbols-outlined text-lg">check_circle</span>
                Deposit Successful!
              </span>
            ) : (
              `Deposit $${amount.toLocaleString()} Now`
            )}
          </button>

          <div className="flex items-center justify-center gap-1.5 text-[#d0c5af]/70 text-xs">
            <span className="material-symbols-outlined text-sm">lock</span>
            <span>256-bit encrypted secure transaction</span>
          </div>
        </div>
      </div>
    </div>
  );
};
