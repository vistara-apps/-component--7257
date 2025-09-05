import React, { useState } from 'react';
import { MapPin, Calendar, Link as LinkIcon, Edit3 } from 'lucide-react';
import { useAI } from '../hooks/useAI';

const Profile = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [bio, setBio] = useState('Passionate about DeFi, NFTs, and building the future of social finance. Always learning and sharing knowledge with the community.');
  const { generateContent, isLoading } = useAI();

  const handleGenerateBio = async () => {
    const newBio = await generateContent('Create a professional bio for a social media profile focused on DeFi and cryptocurrency', 'bio');
    if (newBio) {
      setBio(newBio);
    }
  };

  const userStats = [
    { label: 'Posts', value: '1,234' },
    { label: 'Followers', value: '12.4K' },
    { label: 'Following', value: '567' },
    { label: 'Earned', value: '$1,234' }
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Profile Header */}
      <div className="bg-slate-800 rounded-xl border border-slate-700 overflow-hidden">
        {/* Cover Photo */}
        <div className="h-48 bg-gradient-to-r from-blue-600 to-purple-600"></div>
        
        <div className="p-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-end gap-4 -mt-20 sm:-mt-16">
            <img
              src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150"
              alt="Profile"
              className="w-32 h-32 rounded-full border-4 border-slate-800 bg-slate-800"
            />
            <div className="flex-1 sm:mt-16">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                  <h1 className="text-2xl font-bold text-white">John Doe</h1>
                  <p className="text-slate-400">@johndoe</p>
                </div>
                <button
                  onClick={() => setIsEditing(!isEditing)}
                  className="flex items-center gap-2 px-4 py-2 bg-slate-700 hover:bg-slate-600 text-white rounded-lg transition-colors"
                >
                  <Edit3 size={16} />
                  Edit Profile
                </button>
              </div>
            </div>
          </div>

          {/* Bio */}
          <div className="mt-6">
            {isEditing ? (
              <div className="space-y-3">
                <textarea
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  className="w-full bg-slate-700 text-white rounded-lg p-3 placeholder-slate-400 border border-slate-600 focus:border-blue-500 focus:outline-none resize-none"
                  rows="3"
                />
                <div className="flex gap-2">
                  <button
                    onClick={handleGenerateBio}
                    disabled={isLoading}
                    className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-colors disabled:opacity-50"
                  >
                    {isLoading ? 'Generating...' : 'AI Generate'}
                  </button>
                  <button
                    onClick={() => setIsEditing(false)}
                    className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
                  >
                    Save
                  </button>
                </div>
              </div>
            ) : (
              <p className="text-white">{bio}</p>
            )}
          </div>

          {/* Profile Info */}
          <div className="flex flex-wrap gap-4 mt-4 text-slate-400">
            <div className="flex items-center gap-1">
              <MapPin size={16} />
              <span>San Francisco, CA</span>
            </div>
            <div className="flex items-center gap-1">
              <Calendar size={16} />
              <span>Joined March 2021</span>
            </div>
            <div className="flex items-center gap-1">
              <LinkIcon size={16} />
              <a href="#" className="text-blue-400 hover:underline">johndoe.crypto</a>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6">
            {userStats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-xl font-bold text-white">{stat.value}</div>
                <div className="text-sm text-slate-400">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Posts */}
      <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
        <h2 className="text-xl font-bold text-white mb-4">Recent Posts</h2>
        <div className="space-y-4">
          {[
            {
              content: "Just launched my new DeFi analytics dashboard! Check it out and let me know what you think. 🚀",
              timestamp: "2 hours ago",
              likes: 45,
              comments: 12
            },
            {
              content: "The future of social finance is here. Excited to be part of this revolution! #SocialFI #DeFi",
              timestamp: "1 day ago",
              likes: 89,
              comments: 23
            }
          ].map((post, index) => (
            <div key={index} className="p-4 bg-slate-700 rounded-lg">
              <p className="text-white mb-2">{post.content}</p>
              <div className="flex items-center gap-4 text-sm text-slate-400">
                <span>{post.timestamp}</span>
                <span>{post.likes} likes</span>
                <span>{post.comments} comments</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Profile;