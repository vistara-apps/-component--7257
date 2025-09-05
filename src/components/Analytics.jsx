import React from 'react';
import { TrendingUp, Users, Eye, Heart, DollarSign } from 'lucide-react';

const Analytics = () => {
  const stats = [
    { label: 'Total Followers', value: '12.4K', change: '+8.2%', icon: Users, color: 'text-blue-500' },
    { label: 'Post Views', value: '84.2K', change: '+15.3%', icon: Eye, color: 'text-green-500' },
    { label: 'Engagement Rate', value: '6.8%', change: '+2.1%', icon: Heart, color: 'text-pink-500' },
    { label: 'Earnings', value: '$142.50', change: '+23.5%', icon: DollarSign, color: 'text-yellow-500' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-white">Analytics Dashboard</h2>
        <select className="bg-slate-800 text-white border border-slate-600 rounded-lg px-3 py-2">
          <option>Last 7 days</option>
          <option>Last 30 days</option>
          <option>Last 90 days</option>
        </select>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="bg-slate-800 rounded-xl p-6 border border-slate-700">
              <div className="flex items-center justify-between mb-2">
                <Icon className={`${stat.color} w-6 h-6`} />
                <span className="text-green-400 text-sm font-medium">{stat.change}</span>
              </div>
              <h3 className="text-2xl font-bold text-white mb-1">{stat.value}</h3>
              <p className="text-slate-400 text-sm">{stat.label}</p>
            </div>
          );
        })}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
          <h3 className="text-lg font-semibold text-white mb-4">Engagement Over Time</h3>
          <div className="h-48 flex items-end justify-between gap-2">
            {[40, 65, 45, 80, 55, 90, 75].map((height, index) => (
              <div
                key={index}
                className="bg-gradient-to-t from-blue-600 to-purple-600 rounded-t flex-1"
                style={{ height: `${height}%` }}
              ></div>
            ))}
          </div>
        </div>

        <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
          <h3 className="text-lg font-semibold text-white mb-4">Top Performing Posts</h3>
          <div className="space-y-3">
            {[
              { title: 'DeFi Protocol Analysis', views: '2.3K', engagement: '8.4%' },
              { title: 'Crypto Market Update', views: '1.8K', engagement: '6.2%' },
              { title: 'NFT Collection Review', views: '1.5K', engagement: '5.9%' },
            ].map((post, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-slate-700 rounded-lg">
                <span className="text-white text-sm">{post.title}</span>
                <div className="flex gap-4 text-xs text-slate-400">
                  <span>{post.views} views</span>
                  <span>{post.engagement} engagement</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;