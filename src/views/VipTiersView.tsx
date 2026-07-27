import React from 'react';
import { UserProfile } from '../types';

interface VipTiersViewProps {
  user: UserProfile;
  onBack: () => void;
}

export const VipTiersView: React.FC<VipTiersViewProps> = ({ user, onBack }) => {
  return (
    <div className="pt-20 pb-28 px-4 sm:px-6 max-w-4xl mx-auto space-y-8">
      {/* Header */}
      <div className="flex items-center gap-4 py-2 border-b border-white/5">
        <button
          onClick={onBack}
          className="w-10 h-10 rounded-full bg-[#181c22] hover:bg-[#353940] flex items-center justify-center text-[#dfe2eb] transition-colors"
        >
          <span className="material-symbols-outlined text-xl">arrow_back</span>
        </button>
        <div>
          <h1 className="font-['Playfair_Display'] font-bold text-2xl sm:text-3xl text-[#dfe2eb]">
            VIP Tiers
          </h1>
          <p className="font-['Inter'] text-xs text-[#d0c5af]">
            Elevate your experience to extraordinary heights.
          </p>
        </div>
      </div>

      {/* Progress Section */}
      <div className="bg-[#0a0e14] rounded-2xl p-6 border border-[#d4af37]/30 vip-glow relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-[#d4af37] rounded-full blur-[80px] opacity-20 pointer-events-none" />

        <div className="flex justify-between items-end mb-4 relative z-10">
          <div>
            <span className="font-['Inter'] text-xs text-[#d0c5af] block mb-1 uppercase tracking-wider">
              Current Tier
            </span>
            <span className="font-['Playfair_Display'] font-bold text-3xl text-[#d4af37]">
              Gold
            </span>
          </div>
          <div className="text-right">
            <span className="font-['Inter'] text-xs text-[#d0c5af] block mb-1">
              Points Balance
            </span>
            <span className="font-['Inter'] font-bold text-xl text-[#dfe2eb]">
              {user.points.toLocaleString()}
            </span>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="relative h-2.5 bg-[#31353c] rounded-full mb-6 z-10 overflow-hidden">
          <div
            className="absolute top-0 left-0 h-full bg-[#d4af37] rounded-full shadow-[0_0_12px_rgba(212,175,55,0.7)] transition-all duration-500"
            style={{ width: `${(user.points / user.nextTierPoints) * 100}%` }}
          />
        </div>

        {/* Tier Markers */}
        <div className="flex justify-between relative z-10">
          {['Bronze', 'Silver', 'Gold', 'Platinum', 'Diamond'].map((tierName) => {
            const isGold = tierName === 'Gold';
            const isPassed = tierName === 'Bronze' || tierName === 'Silver' || isGold;

            return (
              <div key={tierName} className={`flex flex-col items-center ${!isPassed ? 'opacity-40' : ''}`}>
                <div
                  className={`w-4 h-4 rounded-full flex items-center justify-center ${
                    isGold
                      ? 'bg-[#10141a] border-2 border-[#d4af37] gold-glow text-[#d4af37]'
                      : isPassed
                      ? 'bg-[#d4af37]'
                      : 'bg-[#31353c]'
                  }`}
                >
                  {isGold && <div className="w-1.5 h-1.5 rounded-full bg-[#d4af37]" />}
                </div>
                <span
                  className={`font-['Inter'] text-xs mt-1.5 ${
                    isGold ? 'text-[#f2ca50] font-bold' : 'text-[#d0c5af]'
                  }`}
                >
                  {tierName}
                </span>
              </div>
            );
          })}
        </div>

        <div className="mt-6 text-center z-10 relative">
          <p className="font-['Inter'] text-xs text-[#d0c5af]">
            Next Tier (Platinum) in{' '}
            <span className="text-[#d4af37] font-bold">
              {(user.nextTierPoints - user.points).toLocaleString()}
            </span>{' '}
            points
          </p>
        </div>
      </div>

      {/* Gold Benefits Grid */}
      <div className="space-y-4">
        <h3 className="font-['Playfair_Display'] font-semibold text-2xl text-[#dfe2eb] border-b border-white/10 pb-3">
          Gold Benefits
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Benefit 1 */}
          <div className="bg-[#0a0e14] rounded-2xl p-5 flex items-center gap-4 border border-[#d4af37]/20 glass-card">
            <div className="w-12 h-12 rounded-full bg-[#1c2026] flex items-center justify-center text-[#d4af37] border border-white/5">
              <span className="material-symbols-outlined text-2xl">account_balance_wallet</span>
            </div>
            <div>
              <h4 className="font-['Inter'] font-semibold text-sm text-[#dfe2eb]">15% Weekly Cashback</h4>
              <p className="font-['Inter'] text-xs text-[#d0c5af] mt-0.5">Automatically credited every Monday.</p>
            </div>
          </div>

          {/* Benefit 2 */}
          <div className="bg-[#0a0e14] rounded-2xl p-5 flex items-center gap-4 border border-[#d4af37]/20 glass-card">
            <div className="w-12 h-12 rounded-full bg-[#1c2026] flex items-center justify-center text-[#d4af37] border border-white/5">
              <span className="material-symbols-outlined text-2xl">support_agent</span>
            </div>
            <div>
              <h4 className="font-['Inter'] font-semibold text-sm text-[#dfe2eb]">Personal Account Manager</h4>
              <p className="font-['Inter'] text-xs text-[#d0c5af] mt-0.5">24/7 direct access to VIP support.</p>
            </div>
          </div>

          {/* Benefit 3 */}
          <div className="bg-[#0a0e14] rounded-2xl p-5 flex items-center gap-4 border border-[#d4af37]/20 glass-card">
            <div className="w-12 h-12 rounded-full bg-[#1c2026] flex items-center justify-center text-[#d4af37] border border-white/5">
              <span className="material-symbols-outlined text-2xl">cake</span>
            </div>
            <div>
              <h4 className="font-['Inter'] font-semibold text-sm text-[#dfe2eb]">$500 Birthday Bonus</h4>
              <p className="font-['Inter'] text-xs text-[#d0c5af] mt-0.5">A special gift on your special day.</p>
            </div>
          </div>

          {/* Benefit 4 */}
          <div className="bg-[#0a0e14] rounded-2xl p-5 flex items-center gap-4 border border-[#d4af37]/20 glass-card">
            <div className="w-12 h-12 rounded-full bg-[#1c2026] flex items-center justify-center text-[#d4af37] border border-white/5">
              <span className="material-symbols-outlined text-2xl">bolt</span>
            </div>
            <div>
              <h4 className="font-['Inter'] font-semibold text-sm text-[#dfe2eb]">Priority Withdrawals</h4>
              <p className="font-['Inter'] text-xs text-[#d0c5af] mt-0.5">Fast-tracked processing times.</p>
            </div>
          </div>

          {/* Benefit 5 */}
          <div className="bg-[#0a0e14] rounded-2xl p-5 flex items-center gap-4 border border-[#d4af37]/20 glass-card">
            <div className="w-12 h-12 rounded-full bg-[#1c2026] flex items-center justify-center text-[#d4af37] border border-white/5">
              <span className="material-symbols-outlined text-2xl">trending_up</span>
            </div>
            <div>
              <h4 className="font-['Inter'] font-semibold text-sm text-[#dfe2eb]">Higher Betting Limits</h4>
              <p className="font-['Inter'] text-xs text-[#d0c5af] mt-0.5">Exclusive access to high-stakes tables.</p>
            </div>
          </div>

          {/* Benefit 6 */}
          <div className="bg-[#0a0e14] rounded-2xl p-5 flex items-center gap-4 border border-[#d4af37]/20 glass-card">
            <div className="w-12 h-12 rounded-full bg-[#1c2026] flex items-center justify-center text-[#d4af37] border border-white/5">
              <span className="material-symbols-outlined text-2xl">local_activity</span>
            </div>
            <div>
              <h4 className="font-['Inter'] font-semibold text-sm text-[#dfe2eb]">Luxury Event Invitations</h4>
              <p className="font-['Inter'] text-xs text-[#d0c5af] mt-0.5">Access to exclusive VIP-only gatherings.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
