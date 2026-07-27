import React, { useState } from 'react';
import { UserProfile, TransactionItem, ViewTab } from '../types';

interface WalletViewProps {
  user: UserProfile;
  transactions: TransactionItem[];
  onNavigateTab: (tab: ViewTab) => void;
}

export const WalletView: React.FC<WalletViewProps> = ({
  user,
  transactions,
  onNavigateTab,
}) => {
  const [hideBalance, setHideBalance] = useState(false);

  const formatCurrency = (val: number) => {
    if (hideBalance) return '••••••••';
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(val);
  };

  return (
    <div className="pt-20 pb-28 px-4 sm:px-6 md:px-8 max-w-6xl mx-auto space-y-8">
      {/* Title */}
      <div className="flex justify-between items-center">
        <h1 className="font-['Playfair_Display'] font-semibold text-3xl md:text-4xl text-[#dfe2eb]">
          Wallet
        </h1>
        <button
          onClick={() => onNavigateTab('deposit')}
          className="hidden sm:flex items-center gap-1.5 text-xs font-['Inter'] font-semibold text-[#66dd8b]"
        >
          <span>$24,500 +</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        {/* Left Column: Total Balance & Asset Breakdown */}
        <div className="md:col-span-5 space-y-6">
          {/* Total Balance Card (Gold Emphasis) */}
          <div className="glass-card rounded-2xl p-6 relative overflow-hidden group shadow-2xl border border-[#d4af37]/30">
            <div className="absolute -inset-4 bg-[#d4af37]/10 blur-2xl rounded-full z-0 pointer-events-none" />

            <div className="relative z-10 flex flex-col gap-2">
              <div className="flex justify-between items-center text-[#d0c5af] font-['Inter'] text-xs font-semibold uppercase tracking-wider">
                <span>Total Balance (USD)</span>
                <button
                  onClick={() => setHideBalance(!hideBalance)}
                  className="text-[#f2ca50] opacity-80 hover:opacity-100 transition-opacity p-1"
                >
                  <span className="material-symbols-outlined text-lg">
                    {hideBalance ? 'visibility_off' : 'visibility'}
                  </span>
                </button>
              </div>

              <div className="font-['Playfair_Display'] font-bold text-3xl sm:text-4xl text-[#dfe2eb] mt-2">
                {hideBalance ? (
                  '••••••••'
                ) : (
                  <>
                    ${user.balanceUSD.toLocaleString()}
                    <span className="text-[#d0c5af] text-xl sm:text-2xl">.00</span>
                  </>
                )}
              </div>

              <div className="flex items-center gap-2 mt-3 font-['Inter'] font-semibold text-xs text-[#66dd8b]">
                <span className="material-symbols-outlined text-sm">trending_up</span>
                <span>+ $1,250.00 (24h)</span>
              </div>
            </div>
          </div>

          {/* Primary Deposit / Withdraw Buttons */}
          <div className="flex gap-4">
            <button
              onClick={() => onNavigateTab('deposit')}
              className="flex-1 bg-[#d4af37] text-[#554300] font-['Inter'] font-bold text-sm py-4 rounded-xl flex items-center justify-center gap-2 transition-transform active:scale-95 shadow-[0_0_15px_rgba(212,175,55,0.25)] hover:bg-[#ffe088]"
            >
              <span className="material-symbols-outlined text-lg">add_circle</span>
              Deposit
            </button>

            <button
              onClick={() => onNavigateTab('withdraw')}
              className="flex-1 bg-transparent border-2 border-[#d4af37] text-[#d4af37] font-['Inter'] font-bold text-sm py-4 rounded-xl flex items-center justify-center gap-2 transition-transform active:scale-95 hover:bg-[#d4af37]/10"
            >
              <span className="material-symbols-outlined text-lg">arrow_upward</span>
              Withdraw
            </button>
          </div>

          {/* Assets Section */}
          <div className="space-y-4">
            <h2 className="font-['Playfair_Display'] font-semibold text-2xl text-[#dfe2eb]">
              Assets
            </h2>

            {/* Fiat Assets */}
            <div className="glass-panel rounded-2xl p-4 space-y-4">
              {/* USD */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#262a31] border border-white/5 flex items-center justify-center text-[#f2ca50]">
                    <span className="material-symbols-outlined text-xl">payments</span>
                  </div>
                  <div>
                    <p className="font-['Inter'] font-semibold text-sm text-[#dfe2eb]">US Dollar</p>
                    <p className="font-['Inter'] text-xs text-[#d0c5af]">USD</p>
                  </div>
                </div>
                <p className="font-['Inter'] font-semibold text-sm text-[#dfe2eb]">
                  {formatCurrency(user.balanceUSD)}
                </p>
              </div>

              <div className="h-[1px] w-full bg-white/5" />

              {/* EUR */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#262a31] border border-white/5 flex items-center justify-center text-[#c2c7d0]">
                    <span className="material-symbols-outlined text-xl">euro</span>
                  </div>
                  <div>
                    <p className="font-['Inter'] font-semibold text-sm text-[#dfe2eb]">Euro</p>
                    <p className="font-['Inter'] text-xs text-[#d0c5af]">EUR</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-['Inter'] font-semibold text-sm text-[#dfe2eb]">
                    {hideBalance ? '••••' : `€${user.balanceEUR.toLocaleString()}.00`}
                  </p>
                  <p className="font-['Inter'] text-xs text-[#d0c5af]">≈ $4,860.00</p>
                </div>
              </div>
            </div>

            {/* Crypto Assets */}
            <div className="glass-panel rounded-2xl p-4 space-y-4">
              {/* Bitcoin */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#F7931A]/20 border border-[#F7931A]/30 flex items-center justify-center text-[#F7931A]">
                    <span className="material-symbols-outlined text-xl">currency_bitcoin</span>
                  </div>
                  <div>
                    <p className="font-['Inter'] font-semibold text-sm text-[#dfe2eb]">Bitcoin</p>
                    <p className="font-['Inter'] text-xs text-[#d0c5af]">BTC</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-['Inter'] font-semibold text-sm text-[#dfe2eb]">
                    {hideBalance ? '••••' : user.balanceBTC.toFixed(8)}
                  </p>
                  <p className="font-['Inter'] text-xs text-[#d0c5af]">≈ $5,240.00</p>
                </div>
              </div>

              <div className="h-[1px] w-full bg-white/5" />

              {/* Ethereum */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#627EEA]/20 border border-[#627EEA]/30 flex items-center justify-center text-[#627EEA]">
                    <span className="material-symbols-outlined text-xl">token</span>
                  </div>
                  <div>
                    <p className="font-['Inter'] font-semibold text-sm text-[#dfe2eb]">Ethereum</p>
                    <p className="font-['Inter'] text-xs text-[#d0c5af]">ETH</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-['Inter'] font-semibold text-sm text-[#dfe2eb]">
                    {hideBalance ? '••••' : user.balanceETH.toFixed(8)}
                  </p>
                  <p className="font-['Inter'] text-xs text-[#d0c5af]">≈ $2,400.00</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Recent Transactions */}
        <div className="md:col-span-7 space-y-4">
          <div className="flex justify-between items-end">
            <h2 className="font-['Playfair_Display'] font-semibold text-2xl text-[#dfe2eb]">
              Recent Transactions
            </h2>
            <button
              onClick={() => onNavigateTab('transaction-history')}
              className="font-['Inter'] text-xs font-semibold text-[#d4af37] hover:text-[#f2ca50] transition-colors"
            >
              View All
            </button>
          </div>

          <div className="glass-card rounded-2xl p-4 sm:p-6 space-y-3 max-h-[620px] overflow-y-auto hide-scrollbar">
            {transactions.slice(0, 6).map((tx) => (
              <div
                key={tx.id}
                className="flex items-center justify-between p-3.5 rounded-xl hover:bg-[#1c2026]/50 transition-colors group border border-transparent hover:border-white/5"
              >
                <div className="flex items-center gap-4">
                  <div className="w-11 h-11 rounded-full bg-[#262a31] border border-white/5 flex items-center justify-center group-hover:border-[#d4af37]/30 transition-colors">
                    <span className="material-symbols-outlined text-[#d4af37] text-xl">
                      {tx.icon}
                    </span>
                  </div>
                  <div>
                    <p className="font-['Inter'] font-semibold text-sm text-[#dfe2eb]">{tx.title}</p>
                    <p className="font-['Inter'] text-xs text-[#d0c5af]">{tx.date}</p>
                  </div>
                </div>

                <div className="flex flex-col items-end gap-1">
                  <p className={`font-['Inter'] font-semibold text-sm ${tx.amount > 0 ? 'text-[#66dd8b]' : 'text-[#dfe2eb]'}`}>
                    {tx.amount > 0 ? `+${tx.amount.toLocaleString()}` : tx.amount.toLocaleString()} {tx.currency !== 'USD' && tx.currency !== 'EUR' ? tx.currency : ''}
                  </p>
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider border flex items-center gap-1 ${
                      tx.status === 'COMPLETED'
                        ? 'bg-[#25a55a]/15 text-[#66dd8b] border-[#25a55a]/30'
                        : tx.status === 'PROCESSING' || tx.status === 'PENDING'
                        ? 'bg-[#d4af37]/15 text-[#f2ca50] border-[#d4af37]/30'
                        : 'bg-[#ffb4ab]/15 text-[#ffb4ab] border-[#ffb4ab]/30'
                    }`}
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-current"></span>
                    {tx.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
