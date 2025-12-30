import React from 'react';
import { Trophy, Target, Flame, TrendingUp, Calendar, Award, Zap, Clock } from 'lucide-react';
import { problems } from '@/data/problemData';

interface UserStatsProps {
  solvedProblems: Set<number>;
}

const UserStats: React.FC<UserStatsProps> = ({ solvedProblems }) => {
  const totalProblems = problems.length;
  const solvedCount = solvedProblems.size;
  
  const easySolved = problems.filter(p => p.difficulty === 'Easy' && solvedProblems.has(p.id)).length;
  const mediumSolved = problems.filter(p => p.difficulty === 'Medium' && solvedProblems.has(p.id)).length;
  const hardSolved = problems.filter(p => p.difficulty === 'Hard' && solvedProblems.has(p.id)).length;
  
  const easyTotal = problems.filter(p => p.difficulty === 'Easy').length;
  const mediumTotal = problems.filter(p => p.difficulty === 'Medium').length;
  const hardTotal = problems.filter(p => p.difficulty === 'Hard').length;

  const progressPercentage = (solvedCount / totalProblems) * 100;

  // Mock data for streaks and activity
  const currentStreak = 7;
  const maxStreak = 15;
  const totalSubmissions = solvedCount * 3 + Math.floor(Math.random() * 20);
  const acceptanceRate = solvedCount > 0 ? ((solvedCount / totalSubmissions) * 100).toFixed(1) : 0;

  // Generate mock activity data for the last 12 weeks
  const activityData = Array.from({ length: 84 }, () => Math.floor(Math.random() * 5));

  const getActivityColor = (count: number) => {
    if (count === 0) return 'bg-gray-800';
    if (count === 1) return 'bg-emerald-900';
    if (count === 2) return 'bg-emerald-700';
    if (count === 3) return 'bg-emerald-500';
    return 'bg-emerald-400';
  };

  return (
    <div className="space-y-6">
      {/* Main Stats Card */}
      <div className="bg-gradient-to-br from-[#1a1a2e] to-[#16162a] rounded-2xl border border-gray-800 p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Trophy className="w-6 h-6 text-amber-400" />
            Your Progress
          </h2>
          <div className="flex items-center gap-2 text-amber-400">
            <Flame className="w-5 h-5" />
            <span className="font-bold">{currentStreak} day streak</span>
          </div>
        </div>

        {/* Circular Progress */}
        <div className="flex items-center gap-8 mb-6">
          <div className="relative w-32 h-32">
            <svg className="w-full h-full transform -rotate-90">
              <circle
                cx="64"
                cy="64"
                r="56"
                stroke="currentColor"
                strokeWidth="12"
                fill="none"
                className="text-gray-800"
              />
              <circle
                cx="64"
                cy="64"
                r="56"
                stroke="url(#progressGradient)"
                strokeWidth="12"
                fill="none"
                strokeLinecap="round"
                strokeDasharray={`${progressPercentage * 3.52} 352`}
              />
              <defs>
                <linearGradient id="progressGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#10b981" />
                  <stop offset="50%" stopColor="#f59e0b" />
                  <stop offset="100%" stopColor="#ef4444" />
                </linearGradient>
              </defs>
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-3xl font-bold text-white">{solvedCount}</span>
              <span className="text-sm text-gray-500">/ {totalProblems}</span>
            </div>
          </div>

          {/* Difficulty Breakdown */}
          <div className="flex-1 space-y-4">
            {/* Easy */}
            <div className="space-y-1">
              <div className="flex items-center justify-between text-sm">
                <span className="text-emerald-400 font-medium">Easy</span>
                <span className="text-gray-400">{easySolved} / {easyTotal}</span>
              </div>
              <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-emerald-500 rounded-full transition-all duration-500"
                  style={{ width: `${(easySolved / easyTotal) * 100}%` }}
                />
              </div>
            </div>

            {/* Medium */}
            <div className="space-y-1">
              <div className="flex items-center justify-between text-sm">
                <span className="text-amber-400 font-medium">Medium</span>
                <span className="text-gray-400">{mediumSolved} / {mediumTotal}</span>
              </div>
              <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-amber-500 rounded-full transition-all duration-500"
                  style={{ width: `${(mediumSolved / mediumTotal) * 100}%` }}
                />
              </div>
            </div>

            {/* Hard */}
            <div className="space-y-1">
              <div className="flex items-center justify-between text-sm">
                <span className="text-red-400 font-medium">Hard</span>
                <span className="text-gray-400">{hardSolved} / {hardTotal}</span>
              </div>
              <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-red-500 rounded-full transition-all duration-500"
                  style={{ width: `${(hardSolved / hardTotal) * 100}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-4 gap-4">
          <div className="bg-[#0f0f1a] rounded-xl p-4 text-center">
            <div className="flex items-center justify-center w-10 h-10 bg-blue-500/20 rounded-lg mx-auto mb-2">
              <Target className="w-5 h-5 text-blue-400" />
            </div>
            <div className="text-2xl font-bold text-white">{totalSubmissions}</div>
            <div className="text-xs text-gray-500">Submissions</div>
          </div>
          <div className="bg-[#0f0f1a] rounded-xl p-4 text-center">
            <div className="flex items-center justify-center w-10 h-10 bg-emerald-500/20 rounded-lg mx-auto mb-2">
              <TrendingUp className="w-5 h-5 text-emerald-400" />
            </div>
            <div className="text-2xl font-bold text-white">{acceptanceRate}%</div>
            <div className="text-xs text-gray-500">Acceptance</div>
          </div>
          <div className="bg-[#0f0f1a] rounded-xl p-4 text-center">
            <div className="flex items-center justify-center w-10 h-10 bg-amber-500/20 rounded-lg mx-auto mb-2">
              <Flame className="w-5 h-5 text-amber-400" />
            </div>
            <div className="text-2xl font-bold text-white">{currentStreak}</div>
            <div className="text-xs text-gray-500">Current Streak</div>
          </div>
          <div className="bg-[#0f0f1a] rounded-xl p-4 text-center">
            <div className="flex items-center justify-center w-10 h-10 bg-purple-500/20 rounded-lg mx-auto mb-2">
              <Award className="w-5 h-5 text-purple-400" />
            </div>
            <div className="text-2xl font-bold text-white">{maxStreak}</div>
            <div className="text-xs text-gray-500">Max Streak</div>
          </div>
        </div>
      </div>

      {/* Activity Heatmap */}
      <div className="bg-[#1a1a2e] rounded-xl border border-gray-800 p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-white flex items-center gap-2">
            <Calendar className="w-5 h-5 text-gray-400" />
            Activity
          </h3>
          <div className="flex items-center gap-2 text-xs text-gray-500">
            <span>Less</span>
            <div className="flex gap-1">
              {[0, 1, 2, 3, 4].map((level) => (
                <div key={level} className={`w-3 h-3 rounded-sm ${getActivityColor(level)}`} />
              ))}
            </div>
            <span>More</span>
          </div>
        </div>
        
        <div className="grid grid-cols-12 gap-1">
          {activityData.map((count, index) => (
            <div
              key={index}
              className={`w-full aspect-square rounded-sm ${getActivityColor(count)} hover:ring-1 hover:ring-white/30 transition-all cursor-pointer`}
              title={`${count} submissions`}
            />
          ))}
        </div>
        
        <div className="mt-4 text-sm text-gray-500 text-center">
          {totalSubmissions} submissions in the last 12 weeks
        </div>
      </div>

      {/* Badges */}
      <div className="bg-[#1a1a2e] rounded-xl border border-gray-800 p-6">
        <h3 className="text-lg font-semibold text-white flex items-center gap-2 mb-4">
          <Award className="w-5 h-5 text-amber-400" />
          Badges
        </h3>
        <div className="grid grid-cols-4 gap-4">
          {[
            { name: 'First Steps', icon: Zap, color: 'text-blue-400', bg: 'bg-blue-500/20', earned: true },
            { name: 'Problem Solver', icon: Target, color: 'text-emerald-400', bg: 'bg-emerald-500/20', earned: solvedCount >= 5 },
            { name: 'Streak Master', icon: Flame, color: 'text-amber-400', bg: 'bg-amber-500/20', earned: currentStreak >= 7 },
            { name: 'Hard Worker', icon: Trophy, color: 'text-purple-400', bg: 'bg-purple-500/20', earned: hardSolved >= 1 },
          ].map((badge) => (
            <div
              key={badge.name}
              className={`flex flex-col items-center p-4 rounded-xl transition-all ${
                badge.earned 
                  ? 'bg-[#0f0f1a] hover:bg-gray-800' 
                  : 'bg-[#0f0f1a]/50 opacity-40'
              }`}
            >
              <div className={`w-12 h-12 ${badge.bg} rounded-full flex items-center justify-center mb-2`}>
                <badge.icon className={`w-6 h-6 ${badge.color}`} />
              </div>
              <span className="text-sm text-white font-medium text-center">{badge.name}</span>
              {badge.earned && <span className="text-xs text-emerald-400 mt-1">Earned</span>}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default UserStats;
