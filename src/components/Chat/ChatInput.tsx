import React, { useState, KeyboardEvent } from 'react';

interface ChatInputProps {
  onSend: (message: string) => void;
  disabled?: boolean;
}

export const ChatInput: React.FC<ChatInputProps> = ({ onSend, disabled }) => {
  const [input, setInput] = useState('');

  const handleSend = () => {
    if (input.trim() && !disabled) {
      onSend(input.trim());
      setInput('');
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="px-4 py-3 bg-ws-bg">
      <div className="flex items-center gap-3 bg-ws-card rounded-full px-4 py-2.5">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Ask about your portfolio..."
          disabled={disabled}
          className="flex-1 bg-transparent text-ws-textPrimary placeholder-ws-textSecondary outline-none text-[15px]"
        />
        <button
          onClick={handleSend}
          disabled={!input.trim() || disabled}
          className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${
            input.trim() && !disabled
              ? 'bg-ws-green text-white'
              : 'bg-ws-cardLight text-ws-textTertiary'
          }`}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
            <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" />
          </svg>
        </button>
      </div>
    </div>
  );
};
