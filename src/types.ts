export type ViewTab = 
  | 'home'
  | 'games'
  | 'game-detail'
  | 'wallet'
  | 'deposit'
  | 'withdraw'
  | 'offers'
  | 'profile'
  | 'vip-tiers'
  | 'transaction-history'
  | 'identity-verification'
  | 'responsible-gambling'
  | 'notifications'
  | 'auth'
  | 'onboarding';

export interface GameItem {
  id: string;
  title: string;
  category: 'slot' | 'roulette' | 'blackjack' | 'baccarat' | 'gameshow';
  provider: string;
  image: string;
  rtp?: string;
  volatility?: 'Low' | 'Medium' | 'High';
  maxWin?: string;
  minBet: number;
  maxBet?: number;
  isLive?: boolean;
  isExclusive?: boolean;
  livePlayers?: number;
  description?: string;
}

export interface TransactionItem {
  id: string;
  title: string;
  date: string;
  amount: number; // positive for deposit/win, negative for withdrawal/loss
  currency: string;
  status: 'COMPLETED' | 'PROCESSING' | 'PENDING' | 'FAILED';
  type: 'deposit' | 'withdrawal' | 'bet' | 'win' | 'bonus';
  icon: string;
}

export interface PromoOffer {
  id: string;
  title: string;
  tag: string;
  tagColor?: string;
  image: string;
  description: string;
  wagering?: string;
  expiresIn?: string;
  buttonText: string;
  isClaimed?: boolean;
  prizePool?: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  time: string;
  unread: boolean;
  group: 'Today' | 'Earlier';
  icon: string;
  iconBgColor?: string;
}

export interface UserProfile {
  name: string;
  tier: 'Bronze' | 'Silver' | 'Gold' | 'Platinum' | 'Diamond' | 'Black Tier';
  isKycVerified: boolean;
  kycStatus: 'Verified' | 'Pending' | 'Not Started';
  balanceUSD: number;
  balanceEUR: number;
  balanceBTC: number;
  balanceETH: number;
  points: number;
  nextTierPoints: number;
  monthlyDepositLimit: number;
  dailySessionTimeLimit: string;
  realityCheckMinutes: number;
  selfExcluded: boolean;
}
