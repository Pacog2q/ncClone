import React from 'react';
import { Calendar, Clock, Trophy, Flame, ArrowRight, Zap, Star } from 'lucide-react';
import { Problem } from '@/data/problemData';

interface DailyChallengeProps {
  problem: Problem;
  onStartChallenge: () => void;
  streak: number;
}

const DailyChallenge: React.FC<DailyChallengeProps> = ({ problem, onStartChallenge, streak }) => {
  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Easy': return 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20';
      case 'Medium': return 'text-amber-400 bg-amber-400/10 border-amber-400/20';
      case 'Hard': return 'text-red-400 bg-red-400/10 border-red-400/20';
      default: return 'text-gray-400 bg-gray-400/10 border-gray-400/20';
    }
  };

  // Get current date
  const today = new Date();
  const dateString = today.toLocaleDateString('en-US', { 
    weekday: 'long', 
    month: 'long', 
    day: 'numeric' 
  });

  return (
    <section className="py-12 bg-[#0a0a1a]">
      <div className="max-w-7xl mx-auto px-4">
        <div className="relative overflow-hidden bg-gradient-to-br from-[#1a1a2e] to-[#0f0f1a] rounded-3xl border border-gray-800">
          {/* Background decoration */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-gradient-to-tr from-emerald-500/10 to-cyan-500/10 rounded-full blur-3xl" />
          
          <div className="relative p-8 md:p-12">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              {/* Left Side */}
              <div className="space-y-6">
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-2 px-3 py-1.5 bg-amber-500/10 border border-amber-500/20 rounded-full">
                    <Calendar className="w-4 h-4 text-amber-400" />
                    <span className="text-amber-400 text-sm font-medium">Daily Challenge</span>
                  </div>
                  <div className="flex items-center gap-2 px-3 py-1.5 bg-purple-500/10 border border-purple-500/20 rounded-full">
                    <Flame className="w-4 h-4 text-purple-400" />
                    <span className="text-purple-400 text-sm font-medium">{streak} day streak</span>
                  </div>
                </div>

                <div>
                  <p className="text-gray-500 text-sm mb-2">{dateString}</p>
                  <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">
                    {problem.id}. {problem.title}
                  </h2>
                  <div className="flex items-center gap-3">
                    <span className={`px-3 py-1 rounded-full text-sm font-medium border ${getDifficultyColor(problem.difficulty)}`}>
                      {problem.difficulty}
                    </span>
                    <span className="text-gray-500 text-sm">
                      Acceptance: {problem.acceptance}%
                    </span>
                  </div>
                </div>

                <p className="text-gray-400 line-clamp-3">
                  {problem.description.substring(0, 200)}...
                </p>

                <div className="flex flex-wrap gap-2">
                  {problem.topics.map((topic) => (
                    <span key={topic} className="px-3 py-1 bg-gray-800 text-gray-400 text-sm rounded-lg">
                      {topic}
                    </span>
                  ))}
                </div>

                <button
                  onClick={onStartChallenge}
                  className="group flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-semibold rounded-xl transition-all shadow-lg shadow-blue-500/25"
                >
                  <Zap className="w-5 h-5" />
                  Solve Challenge
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>

              {/* Right Side - Rewards */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-white flex items-center gap-2">
                  <Trophy className="w-5 h-5 text-amber-400" />
                  Complete to earn
                </h3>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-[#0f0f1a] rounded-xl p-4 border border-gray-800">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-10 h-10 bg-amber-500/20 rounded-lg flex items-center justify-center">
                        <Star className="w-5 h-5 text-amber-400" />
                      </div>
                      <div>
                        <div className="text-xl font-bold text-white">+50</div>
                        <div className="text-xs text-gray-500">XP Points</div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="bg-[#0f0f1a] rounded-xl p-4 border border-gray-800">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-10 h-10 bg-emerald-500/20 rounded-lg flex items-center justify-center">
                        <Flame className="w-5 h-5 text-emerald-400" />
                      </div>
                      <div>
                        <div className="text-xl font-bold text-white">+1</div>
                        <div className="text-xs text-gray-500">Day Streak</div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="bg-[#0f0f1a] rounded-xl p-4 border border-gray-800">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-10 h-10 bg-blue-500/20 rounded-lg flex items-center justify-center">
                        <Trophy className="w-5 h-5 text-blue-400" />
                      </div>
                      <div>
                        <div className="text-xl font-bold text-white">Badge</div>
                        <div className="text-xs text-gray-500">Daily Solver</div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="bg-[#0f0f1a] rounded-xl p-4 border border-gray-800">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-10 h-10 bg-purple-500/20 rounded-lg flex items-center justify-center">
                        <Clock className="w-5 h-5 text-purple-400" />
                      </div>
                      <div>
                        <div className="text-xl font-bold text-white">23:59</div>
                        <div className="text-xs text-gray-500">Time Left</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Streak Calendar Preview */}
                <div className="bg-[#0f0f1a] rounded-xl p-4 border border-gray-800">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm text-gray-400">This Week</span>
                    <span className="text-sm text-emerald-400">{streak}/7 days</span>
                  </div>
                  <div className="flex gap-2">
                    {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((day, index) => (
                      <div key={index} className="flex-1 text-center">
                        <div className="text-xs text-gray-600 mb-1">{day}</div>
                        <div className={`w-full aspect-square rounded-lg flex items-center justify-center ${
                          index < streak 
                            ? 'bg-emerald-500/20 border border-emerald-500/30' 
                            : index === streak 
                              ? 'bg-blue-500/20 border border-blue-500/30 animate-pulse'
                              : 'bg-gray-800'
                        }`}>
                          {index < streak && (
                            <Flame className="w-4 h-4 text-emerald-400" />
                          )}
                          {index === streak && (
                            <Zap className="w-4 h-4 text-blue-400" />
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DailyChallenge;
