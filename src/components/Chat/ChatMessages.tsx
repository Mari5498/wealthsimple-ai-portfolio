import React, { useEffect, useRef } from 'react';
import { ChatMessage, Message } from './ChatMessage';

interface ChatMessagesProps {
  messages: Message[];
  isTyping: boolean;
}

const TypingIndicator: React.FC = () => (
  <div className="flex justify-start mb-4 animate-fade-in">
    <div className="bg-ws-card px-4 py-3 rounded-ws rounded-bl-ws-xs">
      <div className="flex gap-1.5 items-center h-5">
        <span
          className="w-2 h-2 bg-ws-textSecondary rounded-full animate-bounce-dot"
          style={{ animationDelay: '0ms' }}
        />
        <span
          className="w-2 h-2 bg-ws-textSecondary rounded-full animate-bounce-dot"
          style={{ animationDelay: '200ms' }}
        />
        <span
          className="w-2 h-2 bg-ws-textSecondary rounded-full animate-bounce-dot"
          style={{ animationDelay: '400ms' }}
        />
      </div>
    </div>
  </div>
);

export const ChatMessages: React.FC<ChatMessagesProps> = ({ messages, isTyping }) => {
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Smooth scroll to bottom when new messages arrive
    if (containerRef.current) {
      containerRef.current.scrollTo({
        top: containerRef.current.scrollHeight,
        behavior: 'smooth'
      });
    }
  }, [messages, isTyping]);

  return (
    <div
      ref={containerRef}
      className="flex-1 overflow-y-auto hide-scrollbar px-4 py-4"
    >
      {messages.map((message, index) => (
        <div
          key={message.id}
          className="animate-fade-in"
          style={{ animationDelay: `${index * 50}ms` }}
        >
          <ChatMessage message={message} />
        </div>
      ))}
      {isTyping && <TypingIndicator />}
      <div ref={messagesEndRef} />
    </div>
  );
};
