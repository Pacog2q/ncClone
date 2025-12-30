import React from 'react';
import { ArrowRight, Hash, GitBranch, Layers, Database, Network, Binary, Workflow, Box, TreeDeciduous, Repeat, Search, Shuffle } from 'lucide-react';
import { problems } from '@/data/problemData';

interface TopicCardsProps {
  onSelectTopic: (topic: string) => void;
}

const TopicCards: React.FC<TopicCardsProps> = ({ onSelectTopic }) => {
  const topicData = [
    { name: 'Array', icon: Layers, color: 'from-blue-500 to-cyan-500', bgColor: 'bg-blue-500/10' },
    { name: 'Hash Table', icon: Hash, color: 'from-purple-500 to-pink-500', bgColor: 'bg-purple-500/10' },
    { name: 'Linked List', icon: GitBranch, color: 'from-emerald-500 to-teal-500', bgColor: 'bg-emerald-500/10' },
    { name: 'String', icon: Binary, color: 'from-amber-500 to-orange-500', bgColor: 'bg-amber-500/10' },
    { name: 'Tree', icon: TreeDeciduous, color: 'from-green-500 to-emerald-500', bgColor: 'bg-green-500/10' },
    { name: 'Dynamic Programming', icon: Workflow, color: 'from-red-500 to-pink-500', bgColor: 'bg-red-500/10' },
    { name: 'Stack', icon: Database, color: 'from-indigo-500 to-purple-500', bgColor: 'bg-indigo-500/10' },
    { name: 'Binary Search', icon: Search, color: 'from-cyan-500 to-blue-500', bgColor: 'bg-cyan-500/10' },
    { name: 'Two Pointers', icon: Repeat, color: 'from-pink-500 to-rose-500', bgColor: 'bg-pink-500/10' },
    { name: 'Sorting', icon: Shuffle, color: 'from-violet-500 to-purple-500', bgColor: 'bg-violet-500/10' },
    { name: 'Backtracking', icon: Network, color: 'from-orange-500 to-amber-500', bgColor: 'bg-orange-500/10' },
    { name: 'Recursion', icon: Box, color: 'from-teal-500 to-cyan-500', bgColor: 'bg-teal-500/10' },
  ];

  const getTopicCount = (topicName: string) => {
    return problems.filter(p => p.topics.includes(topicName)).length;
  };

  return (
    <section className="py-16 bg-[#0f0f1a]">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold text-white mb-2">Explore by Topic</h2>
            <p className="text-gray-400">Master specific data structures and algorithms</p>
          </div>
          <button className="hidden sm:flex items-center gap-2 text-blue-400 hover:text-blue-300 transition-colors">
            View all topics
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {topicData.map((topic) => {
            const count = getTopicCount(topic.name);
            return (
              <button
                key={topic.name}
                onClick={() => onSelectTopic(topic.name)}
                className="group relative bg-[#1a1a2e] rounded-xl p-4 border border-gray-800 hover:border-gray-700 transition-all hover:-translate-y-1 text-left"
              >
                <div className={`absolute inset-0 bg-gradient-to-r ${topic.color} opacity-0 group-hover:opacity-5 rounded-xl transition-opacity`} />
                
                <div className={`w-10 h-10 ${topic.bgColor} rounded-lg flex items-center justify-center mb-3`}>
                  <topic.icon className="w-5 h-5" style={{ 
                    color: topic.color.includes('blue') ? '#3b82f6' : 
                           topic.color.includes('purple') ? '#a855f7' :
                           topic.color.includes('emerald') ? '#10b981' :
                           topic.color.includes('amber') ? '#f59e0b' :
                           topic.color.includes('green') ? '#22c55e' :
                           topic.color.includes('red') ? '#ef4444' :
                           topic.color.includes('indigo') ? '#6366f1' :
                           topic.color.includes('cyan') ? '#06b6d4' :
                           topic.color.includes('pink') ? '#ec4899' :
                           topic.color.includes('violet') ? '#8b5cf6' :
                           topic.color.includes('orange') ? '#f97316' :
                           topic.color.includes('teal') ? '#14b8a6' : '#64748b'
                  }} />
                </div>
                
                <h3 className="text-sm font-medium text-white mb-1 truncate">{topic.name}</h3>
                <p className="text-xs text-gray-500">{count} problems</p>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default TopicCards;
