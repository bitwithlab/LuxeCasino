import React, { useState } from 'react';
import { ViewTab, GameItem, UserProfile, TransactionItem, PromoOffer, NotificationItem } from './types';
import {
  INITIAL_USER,
  INITIAL_GAMES,
  INITIAL_TRANSACTIONS,
  PROMO_OFFERS,
  INITIAL_NOTIFICATIONS,
} from './data/mockData';

import { Navigation } from './components/Navigation';
import { AuthModal } from './components/AuthModal';
import { SlotGameSimulatorModal } from './components/SlotGameSimulatorModal';

import { OnboardingView } from './views/OnboardingView';
import { HomeLobbyView } from './views/HomeLobbyView';
import { LiveCasinoView } from './views/LiveCasinoView';
import { GameDetailView } from './views/GameDetailView';
import { WalletView } from './views/WalletView';
import { DepositView } from './views/DepositView';
import { WithdrawView } from './views/WithdrawView';
import { ProfileView } from './views/ProfileView';
import { VipTiersView } from './views/VipTiersView';
import { OffersView } from './views/OffersView';
import { TransactionHistoryView } from './views/TransactionHistoryView';
import { IdentityVerificationView } from './views/IdentityVerificationView';
import { ResponsibleGamblingView } from './views/ResponsibleGamblingView';
import { NotificationsView } from './views/NotificationsView';

export function App() {
  const [currentTab, setCurrentTab] = useState<ViewTab>('home');
  const [showOnboarding, setShowOnboarding] = useState<boolean>(true); // Shows onboarding intro flow initially
  const [user, setUser] = useState<UserProfile>(INITIAL_USER);
  const [games] = useState<GameItem[]>(INITIAL_GAMES);
  const [transactions, setTransactions] = useState<TransactionItem[]>(INITIAL_TRANSACTIONS);
  const [offers] = useState<PromoOffer[]>(PROMO_OFFERS);
  const [notifications, setNotifications] = useState<NotificationItem[]>(INITIAL_NOTIFICATIONS);

  const [selectedGame, setSelectedGame] = useState<GameItem | null>(INITIAL_GAMES[0]); // Default Emerald Empress
  const [simulatorGame, setSimulatorGame] = useState<GameItem | null>(null);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState<boolean>(false);

  const unreadNotificationCount = notifications.filter((n) => n.unread).length;

  const navigateToTab = (tab: ViewTab) => {
    if (tab === 'onboarding') {
      setShowOnboarding(true);
      return;
    }
    setCurrentTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectGame = (game: GameItem) => {
    setSelectedGame(game);
    navigateToTab('game-detail');
  };

  const handlePlayGameModal = (game: GameItem) => {
    setSimulatorGame(game);
  };

  const handleUpdateBalance = (amountChange: number, description: string) => {
    setUser((prev) => ({
      ...prev,
      balanceUSD: Math.max(0, prev.balanceUSD + amountChange),
      points: prev.points + (amountChange > 0 ? Math.floor(amountChange / 10) : 5),
    }));

    // Record Transaction
    const newTx: TransactionItem = {
      id: `tx-${Date.now()}`,
      title: description,
      date: 'Just Now',
      amount: amountChange,
      currency: 'USD',
      status: 'COMPLETED',
      type: amountChange > 0 ? 'win' : 'bet',
      icon: amountChange > 0 ? 'paid' : 'casino',
    };
    setTransactions((prev) => [newTx, ...prev]);
  };

  const handleConfirmDeposit = (amount: number, method: string) => {
    handleUpdateBalance(amount, `Deposit via ${method}`);
    // Push notification
    const newNotif: NotificationItem = {
      id: `notif-${Date.now()}`,
      title: 'Deposit Successful',
      message: `Your deposit of $${amount.toLocaleString()} via ${method} has been credited to your wallet.`,
      time: 'Just Now',
      unread: true,
      group: 'Today',
      icon: 'account_balance_wallet',
    };
    setNotifications((prev) => [newNotif, ...prev]);
    navigateToTab('wallet');
  };

  const handleConfirmWithdrawal = (amount: number, method: string) => {
    handleUpdateBalance(-amount, `Withdrawal to ${method}`);
    const newNotif: NotificationItem = {
      id: `notif-${Date.now()}`,
      title: 'Withdrawal Initiated',
      message: `Your withdrawal of $${amount.toLocaleString()} via ${method} is processing.`,
      time: 'Just Now',
      unread: true,
      group: 'Today',
      icon: 'outbound',
    };
    setNotifications((prev) => [newNotif, ...prev]);
    navigateToTab('wallet');
  };

  const handleClaimOffer = (offer: PromoOffer) => {
    const newNotif: NotificationItem = {
      id: `notif-${Date.now()}`,
      title: `Claimed: ${offer.title}`,
      message: `Exclusive promotion code activated. Your bonus rewards have been linked to your account.`,
      time: 'Just Now',
      unread: true,
      group: 'Today',
      icon: 'card_giftcard',
    };
    setNotifications((prev) => [newNotif, ...prev]);
  };

  const handleMarkAllNotificationsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })));
  };

  const handleToggleNotificationRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, unread: !n.unread } : n))
    );
  };

  return (
    <div className="min-h-screen bg-[#10141a] text-[#dfe2eb] font-['Inter'] selection:bg-[#d4af37] selection:text-[#10141a] relative overflow-x-hidden">
      {/* Onboarding Screen Walkthrough Carousel */}
      {showOnboarding && (
        <OnboardingView
          onComplete={() => {
            setShowOnboarding(false);
            if (currentTab === 'onboarding') {
              setCurrentTab('home');
            }
          }}
        />
      )}

      {/* Top Header & Bottom Bar Navigation */}
      <Navigation
        currentTab={currentTab}
        onSelectTab={navigateToTab}
        user={user}
        unreadCount={unreadNotificationCount}
        onOpenAuth={() => setIsAuthModalOpen(true)}
      />

      {/* Main View Container */}
      <main className="w-full">
        {currentTab === 'home' && (
          <HomeLobbyView
            games={games}
            onSelectGame={handleSelectGame}
            onNavigateTab={navigateToTab}
            onPlayGameModal={handlePlayGameModal}
            onOpenOnboarding={() => setShowOnboarding(true)}
          />
        )}

        {currentTab === 'games' && (
          <LiveCasinoView
            games={games}
            onSelectGame={handleSelectGame}
            onPlayGameModal={handlePlayGameModal}
          />
        )}

        {currentTab === 'game-detail' && selectedGame && (
          <GameDetailView
            game={selectedGame}
            onBack={() => navigateToTab('home')}
            onPlay={(game) => handlePlayGameModal(game)}
            onOpenDeposit={() => navigateToTab('deposit')}
          />
        )}

        {currentTab === 'wallet' && (
          <WalletView
            user={user}
            transactions={transactions}
            onNavigateTab={navigateToTab}
          />
        )}

        {currentTab === 'deposit' && (
          <DepositView
            onBack={() => navigateToTab('wallet')}
            onConfirmDeposit={handleConfirmDeposit}
          />
        )}

        {currentTab === 'withdraw' && (
          <WithdrawView
            availableBalance={user.balanceUSD}
            onBack={() => navigateToTab('wallet')}
            onConfirmWithdrawal={handleConfirmWithdrawal}
          />
        )}

        {currentTab === 'profile' && (
          <ProfileView
            user={user}
            onNavigateTab={navigateToTab}
            onUpdateDepositLimit={(val) =>
              setUser((prev) => ({ ...prev, monthlyDepositLimit: val }))
            }
            onToggleSelfExclusion={() =>
              setUser((prev) => ({ ...prev, selfExcluded: !prev.selfExcluded }))
            }
            onOpenOnboarding={() => setShowOnboarding(true)}
          />
        )}

        {currentTab === 'vip-tiers' && (
          <VipTiersView
            user={user}
            onBack={() => navigateToTab('profile')}
          />
        )}

        {currentTab === 'offers' && (
          <OffersView
            offers={offers}
            onNavigateTab={navigateToTab}
            onClaimOffer={handleClaimOffer}
          />
        )}

        {currentTab === 'transaction-history' && (
          <TransactionHistoryView
            transactions={transactions}
            onBack={() => navigateToTab('wallet')}
          />
        )}

        {currentTab === 'identity-verification' && (
          <IdentityVerificationView
            onBack={() => navigateToTab('profile')}
            onVerifyComplete={() => navigateToTab('profile')}
          />
        )}

        {currentTab === 'responsible-gambling' && (
          <ResponsibleGamblingView
            user={user}
            onBack={() => navigateToTab('profile')}
            onUpdateLimit={(val) =>
              setUser((prev) => ({ ...prev, monthlyDepositLimit: val }))
            }
            onToggleSelfExclusion={() =>
              setUser((prev) => ({ ...prev, selfExcluded: !prev.selfExcluded }))
            }
          />
        )}

        {currentTab === 'notifications' && (
          <NotificationsView
            notifications={notifications}
            onBack={() => navigateToTab('home')}
            onMarkAllRead={handleMarkAllNotificationsRead}
            onToggleRead={handleToggleNotificationRead}
          />
        )}
      </main>

      {/* Auth Modal (Login / 2FA) */}
      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        onSuccessLogin={(email) => {
          setUser((prev) => ({ ...prev, email }));
        }}
      />

      {/* Playable Interactive Slot Game Simulator Modal */}
      <SlotGameSimulatorModal
        game={simulatorGame}
        isOpen={!!simulatorGame}
        onClose={() => setSimulatorGame(null)}
        userBalance={user.balanceUSD}
        onUpdateBalance={handleUpdateBalance}
      />
    </div>
  );
}

export default App;
