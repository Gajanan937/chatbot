import React, { useState } from 'react';
import { Paperclip, Mic, Send } from 'lucide-react';

const ChatInput = ({ onSendMessage, disabled }) => {
  const [text, setText] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (text.trim() && !disabled) {
      onSendMessage(text);
      setText('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="input-container" style={{ opacity: disabled ? 0.6 : 1 }}>
      <button type="button" className="action-btn" title="Upload File" disabled={disabled}>
        <Paperclip size={20} />
      </button>
      <button type="button" className="action-btn" title="Voice Input" disabled={disabled}>
        <Mic size={20} />
      </button>
      
      <input 
        type="text" 
        placeholder={disabled ? "AI is typing..." : "Type message..."} 
        value={text}
        onChange={(e) => setText(e.target.value)}
        disabled={disabled}
      />
      
      <button type="submit" className="action-btn" style={{ color: text.trim() && !disabled ? 'var(--accent-color)' : 'var(--text-secondary)' }} disabled={disabled}>
        <Send size={20} />
      </button>
    </form>
  );
};

export default ChatInput;
