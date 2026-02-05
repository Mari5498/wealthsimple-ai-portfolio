import { useState, useCallback, useEffect } from 'react';
import { Message } from '../components/Chat/ChatMessage';

const generateId = () => Math.random().toString(36).substring(2, 9);

const API_URL = 'http://localhost:4000';

// GraphQL mutation query
const SEND_MESSAGE_MUTATION = `
  mutation SendMessage($content: String!) {
    sendMessage(content: $content) {
      message {
        id
        role
        content
        timestamp
        portfolioCard {
          type
          data
        }
      }
    }
  }
`;

export const useChat = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isTyping, setIsTyping] = useState(false);

  // Fetch welcome message from API on mount
  useEffect(() => {
    const fetchWelcome = async () => {
      try {
        const response = await fetch(`${API_URL}/api/welcome`);
        const data = await response.json();

        const welcomeMessage: Message = {
          id: data.message.id,
          role: 'assistant',
          content: data.message.content,
          timestamp: new Date(data.message.timestamp),
          portfolioCard: data.message.portfolioCard
            ? {
                type: data.message.portfolioCard.type,
                data: JSON.parse(data.message.portfolioCard.data),
              }
            : undefined,
        };
        setMessages([welcomeMessage]);
      } catch (error) {
        // Fallback to local message if server is not running
        console.warn('Server not available, using fallback welcome message');
        setMessages([
          {
            id: generateId(),
            role: 'assistant',
            content: `Welcome! 👋 I'm your Portfolio Assistant. The backend server isn't running yet.

**To start the server:**
\`\`\`
cd server && yarn dev
\`\`\`

Then refresh this page to connect to the GraphQL API.`,
            timestamp: new Date(),
          },
        ]);
      }
    };

    fetchWelcome();
  }, []);

  const sendMessage = useCallback(async (content: string) => {
    // Add user message immediately
    const userMessage: Message = {
      id: generateId(),
      role: 'user',
      content,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setIsTyping(true);

    try {
      // Send message via GraphQL mutation
      const response = await fetch(`${API_URL}/graphql`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          query: SEND_MESSAGE_MUTATION,
          variables: { content },
        }),
      });

      const { data } = await response.json();
      const msg = data.sendMessage.message;

      const assistantMessage: Message = {
        id: msg.id,
        role: 'assistant',
        content: msg.content,
        timestamp: new Date(msg.timestamp),
        portfolioCard: msg.portfolioCard
          ? {
              type: msg.portfolioCard.type,
              data: JSON.parse(msg.portfolioCard.data),
            }
          : undefined,
      };

      setMessages(prev => [...prev, assistantMessage]);
    } catch (error) {
      console.error('Error sending message:', error);
      setMessages(prev => [
        ...prev,
        {
          id: generateId(),
          role: 'assistant',
          content:
            "Sorry, I couldn't connect to the server. Make sure the backend is running with `cd server && yarn dev`.",
          timestamp: new Date(),
        },
      ]);
    } finally {
      setIsTyping(false);
    }
  }, []);

  return {
    messages,
    isTyping,
    sendMessage,
  };
};
