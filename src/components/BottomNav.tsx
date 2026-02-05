import React from 'react';

// Exact WealthSimple bottom nav icons
const HomeIcon = ({ active }: { active?: boolean }) => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={active ? 2 : 1.5}>
    <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
    {active && <path d="M9 22V12h6v10" fill="currentColor" stroke="none" />}
  </svg>
);

const SearchIcon = ({ active }: { active?: boolean }) => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={active ? 2 : 1.5}>
    <circle cx="11" cy="11" r="8" />
    <path d="M21 21l-4.35-4.35" />
  </svg>
);

const TransferIcon = ({ active }: { active?: boolean }) => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={active ? 2 : 1.5}>
    <path d="M7 16l-4-4 4-4" />
    <path d="M3 12h18" />
    <path d="M17 8l4 4-4 4" />
    <path d="M21 12H3" />
  </svg>
);

const ActivityIcon = ({ active }: { active?: boolean }) => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={active ? 2 : 1.5}>
    <circle cx="12" cy="12" r="10" />
    <polyline points="12 6 12 12 16 14" />
  </svg>
);

interface BottomNavProps {
  activeTab?: 'home' | 'search' | 'transfer' | 'activity';
}

export const BottomNav: React.FC<BottomNavProps> = ({ activeTab = 'search' }) => {
  const tabs = [
    { id: 'home', icon: HomeIcon },
    { id: 'search', icon: SearchIcon },
    { id: 'transfer', icon: TransferIcon },
    { id: 'activity', icon: ActivityIcon },
  ] as const;

  return (
    <nav className="flex items-center justify-around py-2 pb-6 bg-ws-bg border-t border-ws-border">
      {tabs.map(({ id, icon: Icon }) => (
        <button
          key={id}
          className={`p-3 transition-colors ${
            activeTab === id ? 'text-ws-textPrimary' : 'text-ws-textSecondary'
          }`}
        >
          <Icon active={activeTab === id} />
        </button>
      ))}
    </nav>
  );
};
