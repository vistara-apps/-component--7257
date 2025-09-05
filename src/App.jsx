import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Home from './components/Home';
import Analytics from './components/Analytics';
import Messages from './components/Messages';
import Profile from './components/Profile';

function App() {
  const [activeTab, setActiveTab] = useState('home');

  const renderContent = () => {
    switch (activeTab) {
      case 'home':
        return <Home />;
      case 'analytics':
        return <Analytics />;
      case 'messages':
        return <Messages />;
      case 'profile':
        return <Profile />;
      case 'explore':
        return (
          <div className="bg-slate-800 rounded-xl p-8 border border-slate-700 text-center">
            <h2 className="text-2xl font-bold text-white mb-4">Explore</h2>
            <p className="text-slate-400">Discover new content and connections in the SocialFI ecosystem.</p>
          </div>
        );
      case 'notifications':
        return (
          <div className="bg-slate-800 rounded-xl p-8 border border-slate-700 text-center">
            <h2 className="text-2xl font-bold text-white mb-4">Notifications</h2>
            <p className="text-slate-400">Stay updated with all your interactions and mentions.</p>
          </div>
        );
      case 'bookmarks':
        return (
          <div className="bg-slate-800 rounded-xl p-8 border border-slate-700 text-center">
            <h2 className="text-2xl font-bold text-white mb-4">Bookmarks</h2>
            <p className="text-slate-400">Your saved posts and important content.</p>
          </div>
        );
      case 'trending':
        return (
          <div className="bg-slate-800 rounded-xl p-8 border border-slate-700 text-center">
            <h2 className="text-2xl font-bold text-white mb-4">Trending</h2>
            <p className="text-slate-400">What's hot in the SocialFI community right now.</p>
          </div>
        );
      case 'settings':
        return (
          <div className="bg-slate-800 rounded-xl p-8 border border-slate-700 text-center">
            <h2 className="text-2xl font-bold text-white mb-4">Settings</h2>
            <p className="text-slate-400">Customize your SocialFI experience.</p>
          </div>
        );
      default:
        return <Home />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 flex">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      <div className="flex-1 flex flex-col">
        <Header />
        <main className="flex-1 p-6 overflow-y-auto">
          <div className="max-w-4xl mx-auto">
            {renderContent()}
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;