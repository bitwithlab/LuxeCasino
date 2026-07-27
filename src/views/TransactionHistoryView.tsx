import React, { useState } from 'react';
import { TransactionItem } from '../types';

interface TransactionHistoryViewProps {
  transactions: TransactionItem[];
  onBack: () => void;
}

export const TransactionHistoryView: React.FC<TransactionHistoryViewProps> = ({
  transactions,
  onBack,
}) => {
  const [search, setSearch] = useState('');
  const [selectedFilter, setSelectedFilter] = useState<'ALL' | 'COMPLETED' | 'PROCESSING' | 'PENDING' | 'FAILED'>('ALL');

  const filteredTxs = transactions.filter((tx) => {
    const matchesSearch =
      tx.title.toLowerCase().includes(search.toLowerCase()) ||
      tx.currency.toLowerCase().includes(search.toLowerCase());

    if (selectedFilter === 'ALL') return matchesSearch;
    return matchesSearch && tx.status === selectedFilter;
  });

  return (
    <div className="pt-20 pb-28 px-4 sm:px-6 max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4 py-2 border-b border-white/5">
        <button
          onClick={onBack}
          className="w-10 h-10 rounded-full bg-[#181c22] hover:bg-[#353940] flex items-center justify-center text-[#dfe2eb] transition-colors"
        >
          <span className="material-symbols-outlined text-xl">arrow_back</span>
        </button>
        <div>
          <h1 className="font-['Playfair_Display'] font-semibold text-2xl text-[#f2ca50]">
            Transaction History
          </h1>
          <p className="font-['Inter'] text-xs text-[#d0c5af]">
            Full audit log of deposits, payouts, and wagers
          </p>
        </div>
      </div>

      {/* Search & Filter */}
      <div className="space-y-3">
        <div className="relative">
          <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-[#d0c5af] text-xl">
            search
          </span>
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search transactions..."
            className="w-full bg-[#0a0e14] border border-[#262a31] rounded-xl py-3 pl-11 pr-4 font-['Inter'] text-sm text-[#dfe2eb] placeholder-[#d0c5af]/50 focus:outline-none focus:border-[#f2ca50]"
          />
        </div>

        {/* Filter Chips */}
        <div className="flex gap-2 overflow-x-auto hide-scrollbar pb-1">
          {(['ALL', 'COMPLETED', 'PROCESSING', 'PENDING', 'FAILED'] as const).map((filter) => (
            <button
              key={filter}
              onClick={() => setSelectedFilter(filter)}
              className={`px-4 py-2 rounded-xl text-xs font-['Inter'] font-semibold transition-all ${
                selectedFilter === filter
                  ? 'bg-[#d4af37] text-[#554300]'
                  : 'bg-[#1c2026] text-[#d0c5af] hover:text-[#dfe2eb]'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      {/* Transactions List */}
      <div className="space-y-3">
        {filteredTxs.length === 0 ? (
          <div className="text-center py-12 glass-panel rounded-2xl">
            <span className="material-symbols-outlined text-4xl text-[#d0c5af] mb-2">receipt</span>
            <p className="font-['Inter'] text-sm text-[#d0c5af]">No transactions found matching criteria.</p>
          </div>
        ) : (
          filteredTxs.map((tx) => (
            <div
              key={tx.id}
              className="glass-panel rounded-2xl p-4 flex items-center justify-between hover:bg-[#1c2026]/70 transition-colors border border-white/5"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-[#1c2026] border border-white/5 flex items-center justify-center text-[#d4af37]">
                  <span className="material-symbols-outlined text-xl">{tx.icon}</span>
                </div>
                <div>
                  <h4 className="font-['Inter'] font-semibold text-sm text-[#dfe2eb]">{tx.title}</h4>
                  <p className="font-['Inter'] text-xs text-[#d0c5af]">{tx.date}</p>
                </div>
              </div>

              <div className="text-right">
                <p className={`font-['Inter'] font-semibold text-sm ${tx.amount > 0 ? 'text-[#66dd8b]' : 'text-[#dfe2eb]'}`}>
                  {tx.amount > 0 ? `+${tx.amount.toLocaleString()}` : tx.amount.toLocaleString()} {tx.currency !== 'USD' && tx.currency !== 'EUR' ? tx.currency : ''}
                </p>
                <span
                  className={`inline-block mt-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                    tx.status === 'COMPLETED'
                      ? 'bg-[#25a55a]/15 text-[#66dd8b] border border-[#25a55a]/30'
                      : tx.status === 'PROCESSING' || tx.status === 'PENDING'
                      ? 'bg-[#d4af37]/15 text-[#f2ca50] border border-[#d4af37]/30'
                      : 'bg-[#ffb4ab]/15 text-[#ffb4ab] border border-[#ffb4ab]/30'
                  }`}
                >
                  {tx.status}
                </span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
