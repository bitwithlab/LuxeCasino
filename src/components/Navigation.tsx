import React from 'react';
import { ViewTab, UserProfile } from '../types';

interface NavigationProps {
  currentTab: ViewTab;
  onSelectTab: (tab: ViewTab) => void;
  user: UserProfile;
  unreadCount: number;
  onOpenAuth: () => void;
}

export const Navigation: React.FC<NavigationProps> = ({
  currentTab,
  onSelectTab,
  user,
  unreadCount,
  onOpenAuth,
}) => {
  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(val);
  };

  // Determine active tab highlight for bottom nav
  const isHomeActive = currentTab === 'home';
  const isGamesActive = currentTab === 'games' || currentTab === 'game-detail';
  const isWalletActive = currentTab === 'wallet' || currentTab === 'deposit' || currentTab === 'withdraw' || currentTab === 'transaction-history';
  const isOffersActive = currentTab === 'offers';
  const isProfileActive = currentTab === 'profile' || currentTab === 'vip-tiers' || currentTab === 'identity-verification' || currentTab === 'responsible-gambling';

  return (
    <>
      {/* Top Header - Mobile & Desktop */}
      <header className="fixed top-0 left-0 w-full z-40 flex justify-between items-center px-4 md:px-8 py-3.5 bg-[#10141a]/85 backdrop-blur-xl border-b border-white/10 text-[#dfe2eb]">
        {/* Left branding / menu */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => onSelectTab('profile')}
            className="w-10 h-10 rounded-full bg-[#1c2026] flex items-center justify-center border border-white/10 hover:border-[#d4af37]/40 transition-colors active:scale-95 overflow-hidden group"
            title="User Profile"
          >
            <span className="material-symbols-outlined text-[#f2ca50] text-[22px] group-hover:scale-110 transition-transform">
              account_circle
            </span>
          </button>
          
          <button 
            onClick={() => onSelectTab('home')}
            className="text-left font-['Playfair_Display'] font-bold text-xl md:text-2xl text-[#f2ca50] tracking-tight hover:opacity-90 transition-opacity"
          >
            LuxeCasino
          </button>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-6 ml-8">
            <button
              onClick={() => onSelectTab('home')}
              className={`font-['Inter'] text-sm font-medium transition-colors ${
                isHomeActive ? 'text-[#f2ca50] border-b-2 border-[#f2ca50] pb-1' : 'text-[#d0c5af] hover:text-[#dfe2eb]'
              }`}
            >
              Lobby
            </button>
            <button
              onClick={() => onSelectTab('games')}
              className={`font-['Inter'] text-sm font-medium transition-colors ${
                isGamesActive ? 'text-[#f2ca50] border-b-2 border-[#f2ca50] pb-1' : 'text-[#d0c5af] hover:text-[#dfe2eb]'
              }`}
            >
              Live Games
            </button>
            <button
              onClick={() => onSelectTab('wallet')}
              className={`font-['Inter'] text-sm font-medium transition-colors ${
                isWalletActive ? 'text-[#f2ca50] border-b-2 border-[#f2ca50] pb-1' : 'text-[#d0c5af] hover:text-[#dfe2eb]'
              }`}
            >
              Wallet
            </button>
            <button
              onClick={() => onSelectTab('offers')}
              className={`font-['Inter'] text-sm font-medium transition-colors ${
                isOffersActive ? 'text-[#f2ca50] border-b-2 border-[#f2ca50] pb-1' : 'text-[#d0c5af] hover:text-[#dfe2eb]'
              }`}
            >
              Offers
            </button>
            <button
              onClick={() => onSelectTab('vip-tiers')}
              className={`font-['Inter'] text-sm font-medium transition-colors ${
                currentTab === 'vip-tiers' ? 'text-[#f2ca50] border-b-2 border-[#f2ca50] pb-1' : 'text-[#d0c5af] hover:text-[#dfe2eb]'
              }`}
            >
              VIP Club
            </button>
          </nav>
        </div>

        {/* Right actions (Balance, Notifications, Auth) */}
        <div className="flex items-center gap-3">
          {/* Notifications Button */}
          <button
            onClick={() => onSelectTab('notifications')}
            className="relative p-2 rounded-full hover:bg-white/5 transition-colors text-[#d0c5af] hover:text-[#dfe2eb]"
            title="Notifications"
          >
            <span className="material-symbols-outlined text-[22px]">notifications</span>
            {unreadCount > 0 && (
              <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 rounded-full bg-[#f2ca50] shadow-[0_0_8px_rgba(242,202,80,0.8)]"></span>
            )}
          </button>

          {/* Balance Badge */}
          <button
            onClick={() => onSelectTab('deposit')}
            className="bg-[#1c2026] hover:bg-[#262a31] px-3.5 py-1.5 rounded-full border border-white/10 flex items-center gap-2 transition-all active:scale-95 group shadow-sm"
          >
            <span className="font-['Inter'] font-semibold text-sm text-[#66dd8b]">
              {formatCurrency(user.balanceUSD)}
            </span>
            <span className="material-symbols-outlined text-[#f2ca50] text-sm group-hover:rotate-90 transition-transform">
              add_circle
            </span>
          </button>

          {/* Login / Auth trigger button */}
          <button
            onClick={onOpenAuth}
            className="hidden sm:flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#d4af37]/10 hover:bg-[#d4af37]/20 border border-[#d4af37]/40 text-[#f2ca50] font-['Inter'] font-medium text-xs transition-colors"
          >
            <span className="material-symbols-outlined text-base">lock</span>
            <span>VIP Access</span>
          </button>
        </div>
      </header>

      {/* Bottom Navigation Bar (Mobile Only) */}
      <nav className="fixed bottom-0 left-0 w-full z-40 flex justify-around items-center px-2 py-2 bg-[#0a0e14]/90 backdrop-blur-2xl border-t border-white/5 shadow-2xl rounded-t-2xl md:hidden">
        {/* Home / Lobby */}
        <button
          onClick={() => onSelectTab('home')}
          className={`flex flex-col items-center justify-center py-1 px-3 transition-transform active:scale-90 ${
            isHomeActive ? 'text-[#f2ca50] scale-105' : 'text-[#c2c7d0]/60 hover:text-[#d0c5af]'
          }`}
        >
          <span className="material-symbols-outlined text-[24px]">
            {isHomeActive ? 'home' : 'home'}
          </span>
          <span className="font-['Inter'] text-[11px] font-medium mt-0.5">Home</span>
        </button>

        {/* Games / Live */}
        <button
          onClick={() => onSelectTab('games')}
          className={`flex flex-col items-center justify-center py-1 px-3 transition-transform active:scale-90 ${
            isGamesActive ? 'text-[#f2ca50] scale-105' : 'text-[#c2c7d0]/60 hover:text-[#d0c5af]'
          }`}
        >
          <span className="material-symbols-outlined text-[24px]">casino</span>
          <span className="font-['Inter'] text-[11px] font-medium mt-0.5">Games</span>
        </button>

        {/* Wallet */}
        <button
          onClick={() => onSelectTab('wallet')}
          className={`flex flex-col items-center justify-center py-1 px-3 transition-transform active:scale-90 ${
            isWalletActive ? 'text-[#f2ca50] scale-105' : 'text-[#c2c7d0]/60 hover:text-[#d0c5af]'
          }`}
        >
          <span className="material-symbols-outlined text-[24px]">account_balance_wallet</span>
          <span className="font-['Inter'] text-[11px] font-medium mt-0.5">Wallet</span>
        </button>

        {/* Offers */}
        <button
          onClick={() => onSelectTab('offers')}
          className={`flex flex-col items-center justify-center py-1 px-3 transition-transform active:scale-90 ${
            isOffersActive ? 'text-[#f2ca50] scale-105' : 'text-[#c2c7d0]/60 hover:text-[#d0c5af]'
          }`}
        >
          <span className="material-symbols-outlined text-[24px]">card_giftcard</span>
          <span className="font-['Inter'] text-[11px] font-medium mt-0.5">Offers</span>
        </button>

        {/* Profile */}
        <button
          onClick={() => onSelectTab('profile')}
          className={`flex flex-col items-center justify-center py-1 px-3 transition-transform active:scale-90 ${
            isProfileActive ? 'text-[#f2ca50] scale-105' : 'text-[#c2c7d0]/60 hover:text-[#d0c5af]'
          }`}
        >
          <span className="material-symbols-outlined text-[24px]">person</span>
          <span className="font-['Inter'] text-[11px] font-medium mt-0.5">Profile</span>
        </button>
      </nav>
    </>
  );
};
