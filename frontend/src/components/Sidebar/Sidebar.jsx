import React from 'react';
import { Plus, Clock, Bookmark, Settings, Image as ImageIcon, Mic, MessageSquare } from 'lucide-react';

const Sidebar = ({ onOpenSettings }) => {
  return (
    <div className="sidebar">
      <button className="new-chat-btn">
        <Plus size={18} />
        New Chat
      </button>

      <div className="sidebar-nav">
        <div className="sidebar-item">
          <Clock size={18} />
          <span>History</span>
        </div>
        <div className="sidebar-item">
          <Bookmark size={18} />
          <span>Saved Chats</span>
        </div>
        <div className="sidebar-item">
          <MessageSquare size={18} />
          <span>GPT-5</span>
        </div>
        <div className="sidebar-item">
          <ImageIcon size={18} />
          <span>Image Generator</span>
        </div>
        <div className="sidebar-item">
          <Mic size={18} />
          <span>Voice Chat</span>
        </div>
      </div>

      <div className="sidebar-nav" style={{ flex: 0, marginTop: 'auto' }}>
        <div className="sidebar-item" onClick={onOpenSettings}>
          <Settings size={18} />
          <span>Settings</span>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
