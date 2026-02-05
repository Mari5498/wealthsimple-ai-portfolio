import React from 'react';

// Back arrow icon
const BackIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M19 12H5M12 19l-7-7 7-7" />
  </svg>
);

const GiftIcon = () => (
  <div className="relative">
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="3" y="8" width="18" height="4" rx="1" />
      <rect x="5" y="12" width="14" height="8" rx="1" />
      <line x1="12" y1="8" x2="12" y2="20" />
      <path d="M12 8c-2-2-4-2.5-4-4a2 2 0 0 1 4 0" />
      <path d="M12 8c2-2 4-2.5 4-4a2 2 0 0 0-4 0" />
    </svg>
    <div className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 bg-ws-red rounded-full border-2 border-ws-bg" />
  </div>
);

const ProfileIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <circle cx="12" cy="8" r="4" />
    <path d="M20 21a8 8 0 1 0-16 0" />
  </svg>
);

interface ChatHeaderProps {
  onBack?: () => void;
}

export const ChatHeader: React.FC<ChatHeaderProps> = ({ onBack }) => {
  return (
    <header className="relative flex items-center justify-between px-4 py-3 bg-ws-bg">
      {/* Left - Back button */}
      <button
        onClick={onBack}
        className="p-1 text-ws-textPrimary z-10 hover:text-ws-textSecondary transition-colors"
      >
        <BackIcon />
      </button>

      {/* Center - Tab indicator with dots - exactly like WealthSimple */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="flex items-center gap-2">
          <div className="w-1.5 h-1.5 rounded-full bg-ws-textTertiary" />
          <div className="bg-ws-cardLight px-4 py-1.5 rounded-full">
            <span className="text-ws-textPrimary text-sm font-medium">AI Chat</span>
          </div>
          <div className="w-1.5 h-1.5 rounded-full bg-ws-textTertiary" />
        </div>
      </div>

      {/* Right - Gift and Profile icons */}
      <div className="flex items-center gap-3 z-10">
        <button className="p-1 text-ws-textPrimary">
          <GiftIcon />
        </button>
        <button className="p-1 text-ws-textPrimary">
          <ProfileIcon />
        </button>
      </div>
    </header>
  );
};
