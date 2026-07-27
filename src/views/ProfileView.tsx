import React, { useState } from 'react';
import { UserProfile, ViewTab } from '../types';

interface ProfileViewProps {
  user: UserProfile;
  onNavigateTab: (tab: ViewTab) => void;
  onUpdateDepositLimit: (val: number) => void;
  onToggleSelfExclusion: () => void;
  onOpenOnboarding?: () => void;
}

export const ProfileView: React.FC<ProfileViewProps> = ({
  user,
  onNavigateTab,
  onUpdateDepositLimit,
  onToggleSelfExclusion,
  onOpenOnboarding,
}) => {
  const [isDepositLimitActive, setIsDepositLimitActive] = useState(true);
  const [sliderVal, setSliderVal] = useState(user.monthlyDepositLimit || 5000);
  const [showSupportModal, setShowSupportModal] = useState(false);

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = Number(e.target.value);
    setSliderVal(val);
    onUpdateDepositLimit(val);
  };

  return (
    <div className="pt-20 pb-28 px-4 sm:px-6 md:px-8 max-w-3xl mx-auto space-y-8">
      {/* Profile Header */}
      <section className="flex flex-col items-center pt-4 text-center">
        <div className="relative mb-5">
          <div className="w-28 h-28 rounded-full p-1 border-2 border-[#f2ca50]/50 vip-glow bg-[#1c2026] flex items-center justify-center overflow-hidden z-10 relative">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAfMuK_jHGJ7GmFCtjizQNjGLRoV35cfKIfD1qeM0ZVzArsB84v6hcmtp3xwBTCIvHivFxUcp9Nt0uBr3RF9ZqqM7Fdwl49JTP6Cki0a1Y8EM7b-0n8TnVvqsKsYqtfdwdIv1g5wlNvd2nf-GUPWg0-wt3qcg04mIzcW8BcgT6HVaQW9yDyg0Cjh9ZYm0kTkBbtP0e-cFK8WtgWzRjkAKIxfZRJv_RsFVHdKWE4eONFfptdkwvxTxW920ObW4MW9eMqEUsTliEp6TQ"
              alt={user.name}
              className="w-full h-full object-cover rounded-full"
            />
          </div>
          <div className="absolute -bottom-1 -right-1 bg-[#10141a] rounded-full p-1 z-20">
            <div 
              onClick={() => onNavigateTab('vip-tiers')}
              className="w-8 h-8 rounded-full bg-[#d4af37] flex items-center justify-center cursor-pointer hover:scale-110 transition-transform"
              title="View VIP Tiers"
            >
              <span className="material-symbols-outlined text-[#554300] text-lg">workspace_premium</span>
            </div>
          </div>
        </div>

        <h2 className="font-['Playfair_Display'] font-semibold text-2xl sm:text-3xl text-[#dfe2eb] mb-2 tracking-wide">
          {user.name}
        </h2>

        <div className="flex flex-wrap justify-center items-center gap-3">
          <button
            onClick={() => onNavigateTab('vip-tiers')}
            className="bg-[#262a31] border border-white/10 px-4 py-1.5 rounded-full flex items-center gap-1.5 hover:border-[#f2ca50]/50 transition-colors"
          >
            <span className="w-2 h-2 rounded-full bg-[#f2ca50]"></span>
            <span className="font-['Inter'] text-xs font-semibold text-[#d0c5af] uppercase tracking-widest">
              {user.tier}
            </span>
          </button>

          <button
            onClick={() => onNavigateTab('identity-verification')}
            className="bg-[#25a55a]/15 border border-[#25a55a]/30 px-4 py-1.5 rounded-full flex items-center gap-1.5 hover:bg-[#25a55a]/25 transition-colors"
          >
            <span className="material-symbols-outlined text-[#66dd8b] text-sm">verified</span>
            <span className="font-['Inter'] text-xs font-semibold text-[#66dd8b]">KYC Verified</span>
          </button>
        </div>
      </section>

      {/* Menu Bento Grid */}
      <section className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Full width card: Transaction History */}
        <button
          onClick={() => onNavigateTab('transaction-history')}
          className="sm:col-span-2 glass-card bg-[#0a0e14] rounded-2xl p-5 flex items-center justify-between group hover:bg-[#1c2026] transition-all border border-white/5 text-left"
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-[#262a31] flex items-center justify-center group-hover:bg-[#d4af37]/20 transition-colors">
              <span className="material-symbols-outlined text-[#d0c5af] group-hover:text-[#f2ca50] transition-colors text-xl">
                receipt_long
              </span>
            </div>
            <div>
              <h3 className="font-['Playfair_Display'] font-semibold text-lg text-[#dfe2eb]">
                Transaction History
              </h3>
              <p className="font-['Inter'] text-xs text-[#c2c7d0] mt-0.5">
                View deposits, withdrawals, and bets
              </p>
            </div>
          </div>
          <span className="material-symbols-outlined text-[#c2c7d0] group-hover:text-[#f2ca50] transition-colors">
            chevron_right
          </span>
        </button>

        {/* Half width card 1: App Onboarding Tour */}
        {onOpenOnboarding && (
          <button
            onClick={onOpenOnboarding}
            className="glass-card bg-[#0a0e14] rounded-2xl p-5 flex flex-col items-start gap-3 group hover:bg-[#1c2026] transition-all border border-white/5 text-left"
          >
            <div className="w-10 h-10 rounded-full bg-[#262a31] flex items-center justify-center group-hover:bg-[#d4af37]/20 transition-colors">
              <span className="material-symbols-outlined text-[#d0c5af] group-hover:text-[#f2ca50] transition-colors text-lg">
                explore
              </span>
            </div>
            <div>
              <h3 className="font-['Inter'] font-semibold text-sm text-[#dfe2eb] mb-0.5">
                Welcome Walkthrough
              </h3>
              <p className="font-['Inter'] text-xs text-[#c2c7d0]">Replay App Intro Tour</p>
            </div>
          </button>
        )}

        {/* Half width card 2: VIP Support */}
        <button
          onClick={() => setShowSupportModal(true)}
          className="glass-card bg-[#0a0e14] rounded-2xl p-5 flex flex-col items-start gap-3 group hover:bg-[#1c2026] transition-all border border-white/5 text-left"
        >
          <div className="w-10 h-10 rounded-full bg-[#262a31] flex items-center justify-center group-hover:bg-[#d4af37]/20 transition-colors">
            <span className="material-symbols-outlined text-[#d0c5af] group-hover:text-[#f2ca50] transition-colors text-lg">
              support_agent
            </span>
          </div>
          <div>
            <h3 className="font-['Inter'] font-semibold text-sm text-[#dfe2eb] mb-0.5">
              VIP Support
            </h3>
            <p className="font-['Inter'] text-xs text-[#c2c7d0]">24/7 Concierge</p>
          </div>
        </button>
      </section>

      {/* Responsible Gambling Section */}
      <section className="glass-card bg-[#1c2026] rounded-2xl p-5 sm:p-6 border border-white/10 space-y-6">
        <div className="flex items-center gap-3 pb-4 border-b border-white/5">
          <span className="material-symbols-outlined text-[#f2ca50] text-2xl">health_and_safety</span>
          <h3 className="font-['Playfair_Display'] font-semibold text-xl text-[#dfe2eb]">
            Responsible Gambling
          </h3>
        </div>

        <div className="space-y-6">
          {/* Monthly Deposit Limit */}
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <div>
                <h4 className="font-['Inter'] font-medium text-sm text-[#dfe2eb]">Monthly Deposit Limit</h4>
                <p className="font-['Inter'] text-xs text-[#c2c7d0] mt-0.5">Control your spending</p>
              </div>

              {/* Active Toggle Switch */}
              <button
                type="button"
                onClick={() => setIsDepositLimitActive(!isDepositLimitActive)}
                className={`w-12 h-6 rounded-full relative transition-colors duration-200 flex items-center p-1 ${
                  isDepositLimitActive ? 'bg-[#d4af37]' : 'bg-[#31353c]'
                }`}
              >
                <span
                  className={`w-4 h-4 rounded-full bg-[#10141a] shadow-sm transition-transform duration-200 ${
                    isDepositLimitActive ? 'translate-x-6' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>

            {isDepositLimitActive && (
              <div className="bg-[#0a0e14] p-4 rounded-xl border border-white/5 space-y-3">
                <div className="flex justify-between font-['Inter'] font-semibold text-xs text-[#f2ca50]">
                  <span>$1,000</span>
                  <span>${sliderVal.toLocaleString()}</span>
                </div>
                <div className="relative pt-1">
                  <input
                    type="range"
                    min="1000"
                    max="10000"
                    step="500"
                    value={sliderVal}
                    onChange={handleSliderChange}
                    className="w-full"
                  />
                  <div
                    className="absolute top-1 left-0 h-1 bg-[#f2ca50] rounded-full pointer-events-none"
                    style={{ width: `${((sliderVal - 1000) / 9000) * 100}%` }}
                  />
                </div>
                <div className="flex justify-between font-['Inter'] text-[10px] text-[#c2c7d0] opacity-60">
                  <span>Min</span>
                  <span>$10,000+ Max</span>
                </div>
              </div>
            )}
          </div>

          {/* Self-Exclusion Toggle */}
          <div className="flex justify-between items-center pt-2 border-t border-white/5">
            <div>
              <h4 className="font-['Inter'] font-medium text-sm text-[#dfe2eb]">Self-Exclusion</h4>
              <p className="font-['Inter'] text-xs text-[#c2c7d0] mt-0.5">Temporarily disable access</p>
            </div>

            <button
              type="button"
              onClick={onToggleSelfExclusion}
              className={`w-12 h-6 rounded-full relative transition-colors duration-200 flex items-center p-1 ${
                user.selfExcluded ? 'bg-[#ffb4ab]' : 'bg-[#31353c]'
              }`}
            >
              <span
                className={`w-4 h-4 rounded-full bg-[#10141a] shadow-sm transition-transform duration-200 ${
                  user.selfExcluded ? 'translate-x-6' : 'translate-x-0'
                }`}
              />
            </button>
          </div>

          <div className="pt-2 text-center">
            <button
              onClick={() => onNavigateTab('responsible-gambling')}
              className="font-['Inter'] text-xs font-semibold text-[#f2ca50] hover:underline"
            >
              Manage Full Responsible Gaming Settings →
            </button>
          </div>
        </div>
      </section>

      {/* Concierge Modal */}
      {showSupportModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="bg-[#0a0e14] border border-[#d4af37]/40 rounded-2xl p-6 max-w-md w-full glass-panel space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="font-['Playfair_Display'] font-bold text-xl text-[#f2ca50]">
                24/7 VIP Concierge
              </h3>
              <button
                onClick={() => setShowSupportModal(false)}
                className="text-[#d0c5af] hover:text-[#dfe2eb]"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <p className="font-['Inter'] text-sm text-[#d0c5af]">
              Welcome, Alexander Sterling. Your dedicated VIP Account Manager is available online now.
            </p>
            <div className="bg-[#1c2026] p-4 rounded-xl border border-white/5 space-y-2">
              <p className="font-['Inter'] text-xs text-[#66dd8b] font-semibold flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[#66dd8b] animate-pulse"></span>
                Dedicated Manager: Lord Harrington
              </p>
              <p className="font-['Inter'] text-xs text-[#c2c7d0]">Direct Phone: +44 (0)20 7946 0912</p>
              <p className="font-['Inter'] text-xs text-[#c2c7d0]">Email: vip@luxecasino.com</p>
            </div>
            <button
              onClick={() => {
                alert('Connecting to VIP Live Chat Concierge...');
                setShowSupportModal(false);
              }}
              className="w-full py-3 rounded-xl bg-[#d4af37] text-[#554300] font-['Inter'] font-bold text-sm hover:bg-[#ffe088] transition-colors"
            >
              Start Live Chat
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
