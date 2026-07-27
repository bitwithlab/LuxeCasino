import React from 'react';
import { NotificationItem } from '../types';

interface NotificationsViewProps {
  notifications: NotificationItem[];
  onBack: () => void;
  onMarkAllRead: () => void;
  onToggleRead: (id: string) => void;
}

export const NotificationsView: React.FC<NotificationsViewProps> = ({
  notifications,
  onBack,
  onMarkAllRead,
  onToggleRead,
}) => {
  return (
    <div className="pt-20 pb-28 px-4 sm:px-6 max-w-2xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between py-2 border-b border-white/5">
        <div className="flex items-center gap-4">
          <button
            onClick={onBack}
            className="w-10 h-10 rounded-full bg-[#181c22] hover:bg-[#353940] flex items-center justify-center text-[#dfe2eb] transition-colors"
          >
            <span className="material-symbols-outlined text-xl">arrow_back</span>
          </button>
          <div>
            <h1 className="font-['Playfair_Display'] font-semibold text-2xl text-[#f2ca50]">
              Notifications
            </h1>
            <p className="font-['Inter'] text-xs text-[#d0c5af]">
              Stay updated on payouts, bonuses, and events
            </p>
          </div>
        </div>

        <button
          onClick={onMarkAllRead}
          className="font-['Inter'] text-xs font-semibold text-[#f2ca50] hover:underline"
        >
          Mark all read
        </button>
      </div>

      {/* List */}
      <div className="space-y-3">
        {notifications.map((item) => (
          <div
            key={item.id}
            onClick={() => onToggleRead(item.id)}
            className={`glass-panel rounded-2xl p-4 flex items-start gap-4 cursor-pointer transition-all border ${
              item.unread
                ? 'border-[#f2ca50]/40 bg-[#d4af37]/10'
                : 'border-white/5 hover:border-white/10 opacity-70'
            }`}
          >
            <div className="w-11 h-11 rounded-full bg-[#1c2026] flex items-center justify-center text-[#f2ca50] flex-shrink-0 border border-white/5">
              <span className="material-symbols-outlined text-xl">{item.icon}</span>
            </div>

            <div className="flex-grow space-y-1">
              <div className="flex justify-between items-center">
                <h4 className="font-['Playfair_Display'] font-semibold text-base text-[#dfe2eb]">
                  {item.title}
                </h4>
                <span className="font-['Inter'] text-[10px] text-[#d0c5af]">{item.time}</span>
              </div>
              <p className="font-['Inter'] text-xs text-[#d0c5af] leading-relaxed">
                {item.message}
              </p>
            </div>

            {item.unread && (
              <span className="w-2.5 h-2.5 rounded-full bg-[#f2ca50] shadow-[0_0_8px_rgba(242,202,80,0.8)] mt-2 flex-shrink-0" />
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
