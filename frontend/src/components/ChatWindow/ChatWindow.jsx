import React, { useState } from 'react';
import ChatInput from '../ChatInput/ChatInput';
import MessageBubble from '../MessageBubble/MessageBubble';
import { sendChatMessage } from '../../services/api';

const ChatWindow = () => {
  const [messages, setMessages] = useState([
    { text: "Hello! I am your AI assistant. How can I help you today?", isAi: true }
  ]);
  const [isLoading, setIsLoading] = useState(false);

  const handleSendMessage = async (text) => {
    // Add user message
    const newMessages = [...messages, { text, isAi: false }];
    setMessages(newMessages);
    setIsLoading(true);

    try {
      // Send to backend
      const response = await sendChatMessage(text, newMessages.slice(0, -1));
      setMessages([...newMessages, { text: response.reply, isAi: true }]);
    } catch (error) {
      setMessages([...newMessages, { 
        text: `Error: ${error.response?.data?.error || error.message}. Please check your API key in Settings.`, 
        isAi: true 
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', flex: 1, height: '100%', overflow: 'hidden' }}>
      <div className="chat-window">
        {messages.map((msg, index) => (
          <MessageBubble key={index} message={msg.text} isAi={msg.isAi} />
        ))}
        {isLoading && (
          <div style={{ padding: '20px', color: 'var(--text-secondary)' }}>AI is typing...</div>
        )}
      </div>
      <div className="input-area">
        <ChatInput onSendMessage={handleSendMessage} disabled={isLoading} />
      </div>
    </div>
  );
};

export default ChatWindow;
