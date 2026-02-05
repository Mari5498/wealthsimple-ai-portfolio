import { useState } from 'react';
import { ChatHeader } from './components/Chat/ChatHeader';
import { ChatMessages } from './components/Chat/ChatMessages';
import { ChatInput } from './components/Chat/ChatInput';
import { SuggestedPrompts } from './components/Chat/SuggestedPrompts';
import { BottomNav } from './components/BottomNav';
import { LandingPage } from './components/LandingPage';
import { useChat } from './hooks/useChat';

function App() {
  const [showChat, setShowChat] = useState(false);
  const { messages, isTyping, sendMessage } = useChat();

  return (
    <div className="h-screen bg-ws-bg flex items-center justify-center">
      {/* Mobile frame - iPhone dimensions */}
      <div className="w-full max-w-[430px] h-full md:h-[932px] md:rounded-[44px] md:border md:border-ws-border overflow-hidden flex flex-col bg-ws-bg relative">

        {showChat ? (
          <>
            {/* Chat View */}
            <ChatHeader onBack={() => setShowChat(false)} />
            <ChatMessages messages={messages} isTyping={isTyping} />
            <SuggestedPrompts onSelect={sendMessage} disabled={isTyping} />
            <ChatInput onSend={sendMessage} disabled={isTyping} />
          </>
        ) : (
          <>
            {/* Landing Page */}
            <LandingPage onOpenChat={() => setShowChat(true)} />
          </>
        )}

        <BottomNav activeTab={showChat ? 'search' : 'home'} />
      </div>
    </div>
  );
}

export default App;
