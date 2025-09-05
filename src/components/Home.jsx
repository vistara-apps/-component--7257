import React, { useState } from 'react';
import { Heart, MessageCircle, Share, Bookmark, Sparkles } from 'lucide-react';
import { useAI } from '../hooks/useAI';
import { usePaymentContext } from '../hooks/usePaymentContext';

const Home = () => {
  const [posts, setPosts] = useState([
    {
      id: 1,
      author: 'Alice M.',
      username: '@alice_m',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b5bb?w=150',
      content: 'Just discovered this amazing DeFi protocol! The yield farming opportunities are incredible. 🚀 #DeFi #Crypto',
      timestamp: '2h',
      likes: 24,
      comments: 8,
      isPremium: false
    },
    {
      id: 2,
      author: 'Bob K.',
      username: '@bob_crypto',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
      content: '🔥 PREMIUM CONTENT: Exclusive alpha on the next 100x gem. My research shows...',
      timestamp: '4h',
      likes: 156,
      comments: 43,
      isPremium: true
    }
  ]);

  const [newPost, setNewPost] = useState('');
  const [paidPosts, setPaidPosts] = useState(new Set());
  const { generateContent, isLoading } = useAI();
  const { createSession } = usePaymentContext();

  const handleAIGenerate = async () => {
    const content = await generateContent('Create an engaging social media post about cryptocurrency or DeFi trends');
    if (content) {
      setNewPost(content);
    }
  };

  const handlePayForContent = async (postId) => {
    try {
      await createSession();
      setPaidPosts(prev => new Set([...prev, postId]));
    } catch (error) {
      console.error('Payment failed:', error);
    }
  };

  const handlePost = () => {
    if (newPost.trim()) {
      const post = {
        id: Date.now(),
        author: 'You',
        username: '@you',
        avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150',
        content: newPost,
        timestamp: 'now',
        likes: 0,
        comments: 0,
        isPremium: false
      };
      setPosts([post, ...posts]);
      setNewPost('');
    }
  };

  return (
    <div className="space-y-6">
      {/* Create Post */}
      <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
        <div className="flex gap-4">
          <img
            src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150"
            alt="Your avatar"
            className="w-12 h-12 rounded-full"
          />
          <div className="flex-1">
            <textarea
              value={newPost}
              onChange={(e) => setNewPost(e.target.value)}
              placeholder="What's happening in the SocialFI space?"
              className="w-full bg-slate-700 text-white rounded-lg p-3 placeholder-slate-400 border border-slate-600 focus:border-blue-500 focus:outline-none resize-none"
              rows="3"
            />
            <div className="flex justify-between items-center mt-3">
              <button
                onClick={handleAIGenerate}
                disabled={isLoading}
                className="flex items-center gap-2 px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-colors disabled:opacity-50"
              >
                <Sparkles size={16} />
                {isLoading ? 'Generating...' : 'AI Generate'}
              </button>
              <button
                onClick={handlePost}
                disabled={!newPost.trim()}
                className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors disabled:opacity-50"
              >
                Post
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Posts Feed */}
      <div className="space-y-4">
        {posts.map((post) => (
          <div key={post.id} className="bg-slate-800 rounded-xl p-6 border border-slate-700">
            <div className="flex items-start gap-3">
              <img
                src={post.avatar}
                alt={post.author}
                className="w-12 h-12 rounded-full"
              />
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <span className="font-semibold text-white">{post.author}</span>
                  <span className="text-slate-400">{post.username}</span>
                  <span className="text-slate-400">·</span>
                  <span className="text-slate-400">{post.timestamp}</span>
                  {post.isPremium && (
                    <span className="px-2 py-1 bg-gradient-to-r from-purple-500 to-pink-500 text-white text-xs rounded-full">
                      PREMIUM
                    </span>
                  )}
                </div>
                
                {post.isPremium && !paidPosts.has(post.id) ? (
                  <div className="glassmorphism rounded-lg p-4 text-center">
                    <p className="text-slate-300 mb-4">🔒 Premium content - Pay to unlock</p>
                    <button
                      onClick={() => handlePayForContent(post.id)}
                      className="px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg hover:opacity-90 transition-opacity"
                    >
                      Unlock for $0.001
                    </button>
                  </div>
                ) : (
                  <p className="text-white mb-4">{post.content}</p>
                )}

                <div className="flex items-center gap-6 text-slate-400">
                  <button className="flex items-center gap-2 hover:text-pink-500 transition-colors">
                    <Heart size={18} />
                    <span>{post.likes}</span>
                  </button>
                  <button className="flex items-center gap-2 hover:text-blue-500 transition-colors">
                    <MessageCircle size={18} />
                    <span>{post.comments}</span>
                  </button>
                  <button className="flex items-center gap-2 hover:text-green-500 transition-colors">
                    <Share size={18} />
                  </button>
                  <button className="flex items-center gap-2 hover:text-yellow-500 transition-colors">
                    <Bookmark size={18} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;