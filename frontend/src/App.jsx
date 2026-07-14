import React, { useState } from 'react';
import Sidebar from './components/Sidebar/Sidebar';
import Navbar from './components/Navbar/Navbar';
import ChatWindow from './components/ChatWindow/ChatWindow';
import SettingsModal from './components/Settings/SettingsModal';

function App() {
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  return (
    <div className="app-container" data-theme="dark">
      <Sidebar onOpenSettings={() => setIsSettingsOpen(true)} />
      <div className="main-content">
        <Navbar onOpenSettings={() => setIsSettingsOpen(true)} />
        <ChatWindow />
      </div>
      <SettingsModal isOpen={isSettingsOpen} onClose={() => setIsSettingsOpen(false)} />
    </div>
  );
}

export default App;
