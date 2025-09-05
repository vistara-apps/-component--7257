import React from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { Search, Bell, Mail } from 'lucide-react';

const Header = () => {
  return (
    <header className="bg-slate-900 border-b border-slate-700 px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <h1 className="text-2xl font-bold text-white">SocialFI Connect</h1>
          <div className="hidden md:flex items-center bg-slate-800 rounded-lg px-4 py-2 gap-2 min-w-[300px]">
            <Search size={18} className="text-slate-400" />
            <input
              type="text"
              placeholder="Search SocialFI..."
              className="bg-transparent text-white placeholder-slate-400 outline-none flex-1"
            />
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          <button className="p-2 text-slate-400 hover:text-white transition-colors">
            <Bell size={20} />
          </button>
          <button className="p-2 text-slate-400 hover:text-white transition-colors">
            <Mail size={20} />
          </button>
          <ConnectButton />
        </div>
      </div>
    </header>
  );
};

export default Header;