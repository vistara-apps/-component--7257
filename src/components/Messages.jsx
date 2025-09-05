import React, { useState } from 'react';
import { Search, Send, MoreVertical } from 'lucide-react';

const Messages = () => {
  const [selectedChat, setSelectedChat] = useState(1);
  const [newMessage, setNewMessage] = useState('');

  const chats = [
    {
      id: 1,
      name: 'Alice M.',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b5bb?w=150',
      lastMessage: 'Hey! Did you see the new DeFi protocol?',
      timestamp: '2m ago',
      unread: 2
    },
    {
      id: 2,
      name: 'Bob K.',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
      lastMessage: 'The NFT drop was amazing!',
      timestamp: '1h ago',
      unread: 0
    },
    {
      id: 3,
      name: 'Carol S.',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150',
      lastMessage: 'Thanks for the crypto tips',
      timestamp: '3h ago',
      unread: 1
    }
  ];

  const messages = [
    {
      id: 1,
      senderId: 1,
      senderName: 'Alice M.',
      content: 'Hey! Did you see the new DeFi protocol that launched today?',
      timestamp: '2:30 PM',
      isOwn: false
    },
    {
      id: 2,
      senderId: 'me',
      senderName: 'You',
      content: 'Yes! The yield looks incredible. Have you done your research on it?',
      timestamp: '2:32 PM',
      isOwn: true
    },
    {
      id: 3,
      senderId: 1,
      senderName: 'Alice M.',
      content: 'I\'m still analyzing the smart contracts. Want to collaborate on the analysis?',
      timestamp: '2:33 PM',
      isOwn: false
    }
  ];

  const handleSendMessage = () => {
    if (newMessage.trim()) {
      // Add message logic here
      setNewMessage('');
    }
  };

  return (
    <div className="h-[600px] bg-slate-800 rounded-xl border border-slate-700 flex">
      {/* Chat List */}
      <div className="w-1/3 border-r border-slate-700">
        <div className="p-4 border-b border-slate-700">
          <div className="flex items-center bg-slate-700 rounded-lg px-3 py-2 gap-2">
            <Search size={16} className="text-slate-400" />
            <input
              type="text"
              placeholder="Search messages..."
              className="bg-transparent text-white placeholder-slate-400 outline-none flex-1 text-sm"
            />
          </div>
        </div>
        
        <div className="overflow-y-auto">
          {chats.map((chat) => (
            <button
              key={chat.id}
              onClick={() => setSelectedChat(chat.id)}
              className={`w-full p-4 flex items-center gap-3 hover:bg-slate-700 transition-colors ${
                selectedChat === chat.id ? 'bg-slate-700' : ''
              }`}
            >
              <div className="relative">
                <img
                  src={chat.avatar}
                  alt={chat.name}
                  className="w-12 h-12 rounded-full"
                />
                {chat.unread > 0 && (
                  <div className="absolute -top-1 -right-1 bg-blue-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                    {chat.unread}
                  </div>
                )}
              </div>
              <div className="flex-1 text-left">
                <div className="flex items-center justify-between">
                  <span className="font-medium text-white">{chat.name}</span>
                  <span className="text-xs text-slate-400">{chat.timestamp}</span>
                </div>
                <p className="text-sm text-slate-400 truncate">{chat.lastMessage}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Chat Window */}
      <div className="flex-1 flex flex-col">
        {/* Chat Header */}
        <div className="p-4 border-b border-slate-700 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img
              src="https://images.unsplash.com/photo-1494790108755-2616b612b5bb?w=150"
              alt="Alice M."
              className="w-10 h-10 rounded-full"
            />
            <div>
              <h3 className="font-medium text-white">Alice M.</h3>
              <p className="text-sm text-green-400">Online</p>
            </div>
          </div>
          <button className="text-slate-400 hover:text-white">
            <MoreVertical size={20} />
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.isOwn ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                  message.isOwn
                    ? 'bg-blue-600 text-white'
                    : 'bg-slate-700 text-white'
                }`}
              >
                <p className="text-sm">{message.content}</p>
                <p className="text-xs opacity-75 mt-1">{message.timestamp}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Message Input */}
        <div className="p-4 border-t border-slate-700">
          <div className="flex items-center gap-2">
            <input
              type="text"
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              placeholder="Type a message..."
              className="flex-1 bg-slate-700 text-white rounded-lg px-4 py-2 placeholder-slate-400 border border-slate-600 focus:border-blue-500 focus:outline-none"
              onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
            />
            <button
              onClick={handleSendMessage}
              className="p-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
            >
              <Send size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Messages;