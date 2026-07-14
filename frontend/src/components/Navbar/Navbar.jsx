import React from 'react';
import { Search, User } from 'lucide-react';

const Navbar = ({ onOpenSettings }) => {
  return (
    <div className="navbar">
      <div style={{ fontWeight: 'bold', fontSize: '1.2rem', display: 'flex', alignItems: 'center', gap: '10px' }}>
        <div style={{ width: '30px', height: '30px', backgroundColor: 'var(--accent-color)', borderRadius: '50%' }}></div>
        Logo
      </div>
      
      <div className="nav-links">
        <div style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '5px' }}>
          <Search size={18} /> Search
        </div>
        <div style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '5px' }}>
           History
        </div>
        <div style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '5px' }} onClick={onOpenSettings}>
           Settings
        </div>
        <div style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '5px' }}>
          <User size={18} /> Profile
        </div>
      </div>
    </div>
  );
};

export default Navbar;
