import React from 'react';
import { Copy, ThumbsUp, ThumbsDown, RefreshCw } from 'lucide-react';

const MessageBubble = ({ message, isAi }) => {
  return (
    <div style={{
      display: 'flex',
      gap: '15px',
      padding: '20px',
      backgroundColor: isAi ? 'transparent' : 'rgba(0,0,0,0.05)',
      borderRadius: '8px',
      alignItems: 'flex-start'
    }}>
      <div style={{
        width: '30px',
        height: '30px',
        borderRadius: '50%',
        backgroundColor: isAi ? 'var(--accent-color)' : '#007bff',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: 'white',
        fontWeight: 'bold',
        flexShrink: 0
      }}>
        {isAi ? 'AI' : 'U'}
      </div>
      
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <div style={{ lineHeight: '1.6' }}>
          {message}
        </div>
        
        {isAi && (
          <div style={{ display: 'flex', gap: '10px', color: 'var(--text-secondary)' }}>
            <button className="action-btn" title="Copy"><Copy size={16} /></button>
            <button className="action-btn" title="Like"><ThumbsUp size={16} /></button>
            <button className="action-btn" title="Dislike"><ThumbsDown size={16} /></button>
            <button className="action-btn" title="Regenerate"><RefreshCw size={16} /></button>
          </div>
        )}
      </div>
    </div>
  );
};

export default MessageBubble;
