import React from 'react';

interface SuggestedPromptsProps {
  onSelect: (prompt: string) => void;
  disabled?: boolean;
}

const prompts = [
  "How's my portfolio?",
  "Best performer",
  "Sector breakdown",
  "Losing holdings",
  "My strategy",
];

export const SuggestedPrompts: React.FC<SuggestedPromptsProps> = ({ onSelect, disabled }) => {
  return (
    <div className="px-4 py-2 bg-ws-bg">
      <div className="flex gap-2 overflow-x-auto hide-scrollbar">
        {prompts.map((prompt) => (
          <button
            key={prompt}
            onClick={() => !disabled && onSelect(prompt)}
            disabled={disabled}
            className={`flex-shrink-0 px-4 py-2 rounded-full text-[13px] font-medium transition-all ${
              disabled
                ? 'bg-ws-card text-ws-textTertiary cursor-not-allowed'
                : 'bg-ws-card text-ws-textPrimary active:bg-ws-cardLight hover:bg-ws-cardLight'
            }`}
          >
            {prompt}
          </button>
        ))}
      </div>
    </div>
  );
};
