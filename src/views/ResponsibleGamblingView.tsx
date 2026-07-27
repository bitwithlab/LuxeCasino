import React, { useState } from 'react';
import { UserProfile } from '../types';

interface ResponsibleGamblingViewProps {
  user: UserProfile;
  onBack: () => void;
  onUpdateLimit: (val: number) => void;
  onToggleSelfExclusion: () => void;
}

export const ResponsibleGamblingView: React.FC<ResponsibleGamblingViewProps> = ({
  user,
  onBack,
  onUpdateLimit,
  onToggleSelfExclusion,
}) => {
  const [depositLimit, setDepositLimit] = useState(user.monthlyDepositLimit || 5000);
  const [sessionTimeLimit, setSessionTimeLimit] = useState(120); // minutes
  const [realityCheckInterval, setRealityCheckInterval] = useState(60); // minutes

  return (
    <div className="pt-20 pb-28 px-4 sm:px-6 max-w-xl mx-auto space-y-6">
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
            Responsible Gaming Controls
          </h1>
          <p className="font-['Inter'] text-xs text-[#d0c5af]">
            Play responsibly with enforceable limits and breaks
          </p>
        </div>
      </div>

      {/* Deposit Limits */}
      <div className="glass-panel rounded-2xl p-5 space-y-4 border border-white/10">
        <div className="flex items-center gap-3">
          <span className="material-symbols-outlined text-[#f2ca50]">payments</span>
          <h3 className="font-['Playfair_Display'] font-semibold text-lg text-[#dfe2eb]">
            Deposit Limit
          </h3>
        </div>

        <div className="space-y-2">
          <div className="flex justify-between font-['Inter'] text-xs font-semibold text-[#f2ca50]">
            <span>Monthly Deposit Cap</span>
            <span>${depositLimit.toLocaleString()}</span>
          </div>
          <input
            type="range"
            min="1000"
            max="25000"
            step="1000"
            value={depositLimit}
            onChange={(e) => {
              const val = Number(e.target.value);
              setDepositLimit(val);
              onUpdateLimit(val);
            }}
            className="w-full"
          />
        </div>
      </div>

      {/* Session Time Limit */}
      <div className="glass-panel rounded-2xl p-5 space-y-4 border border-white/10">
        <div className="flex items-center gap-3">
          <span className="material-symbols-outlined text-[#f2ca50]">timer</span>
          <h3 className="font-['Playfair_Display'] font-semibold text-lg text-[#dfe2eb]">
            Session Time Reminder
          </h3>
        </div>

        <div className="grid grid-cols-3 gap-2">
          {[30, 60, 120].map((mins) => (
            <button
              key={mins}
              onClick={() => setSessionTimeLimit(mins)}
              className={`py-2 rounded-xl border text-xs font-['Inter'] font-semibold ${
                sessionTimeLimit === mins
                  ? 'border-[#f2ca50] bg-[#f2ca50]/15 text-[#f2ca50]'
                  : 'border-[#31353c] text-[#d0c5af]'
              }`}
            >
              {mins} mins
            </button>
          ))}
        </div>
      </div>

      {/* Self Exclusion Option */}
      <div className="glass-panel rounded-2xl p-5 space-y-3 border border-[#ffb4ab]/30 bg-[#ffb4ab]/5">
        <div className="flex items-center gap-3">
          <span className="material-symbols-outlined text-[#ffb4ab]">block</span>
          <h3 className="font-['Playfair_Display'] font-semibold text-lg text-[#ffb4ab]">
            Self-Exclusion Break
          </h3>
        </div>
        <p className="font-['Inter'] text-xs text-[#d0c5af]">
          If you need a break from gaming, self-exclusion freezes access to your account for 24 hours, 7 days, or indefinitely.
        </p>

        <button
          onClick={onToggleSelfExclusion}
          className={`w-full py-3 rounded-xl font-['Inter'] font-bold text-xs transition-colors ${
            user.selfExcluded
              ? 'bg-[#25a55a] text-white'
              : 'bg-[#93000a] text-[#ffb4ab] hover:bg-[#b3261e]'
          }`}
        >
          {user.selfExcluded ? 'Account Currently Excluded (Click to Lift)' : 'Activate Self-Exclusion Now'}
        </button>
      </div>
    </div>
  );
};
