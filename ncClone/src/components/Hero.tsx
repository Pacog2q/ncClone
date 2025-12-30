import React, { useState, useEffect } from 'react';
import { ArrowRight, Code2, Zap, Trophy, Users, Play, ChevronRight } from 'lucide-react';

interface HeroProps {
  onStartCoding: () => void;
}

const Hero: React.FC<HeroProps> = ({ onStartCoding }) => {
  const [typedText, setTypedText] = useState('');
  const [currentLineIndex, setCurrentLineIndex] = useState(0);
  
  const codeLines = [
    'function solve(nums, target) {',
    '  const map = new Map();',
    '  for (let i = 0; i < nums.length; i++) {',
    '    const complement = target - nums[i];',
    '    if (map.has(complement)) {',
    '      return [map.get(complement), i];',
    '    }',
    '    map.set(nums[i], i);',
    '  }',
    '  return [];',
    '}'
  ];

  useEffect(() => {
    if (currentLineIndex >= codeLines.length) {
      setTimeout(() => {
        setCurrentLineIndex(0);
        setTypedText('');
      }, 3000);
      return;
    }

    const currentLine = codeLines[currentLineIndex];
    let charIndex = 0;

    const typingInterval = setInterval(() => {
      if (charIndex <= currentLine.length) {
        setTypedText(
          codeLines.slice(0, currentLineIndex).join('\n') + 
          (currentLineIndex > 0 ? '\n' : '') + 
          currentLine.slice(0, charIndex)
        );
        charIndex++;
      } else {
        clearInterval(typingInterval);
        setTimeout(() => {
          setCurrentLineIndex(prev => prev + 1);
        }, 100);
      }
    }, 30);

    return () => clearInterval(typingInterval);
  }, [currentLineIndex]);

  const stats = [
    { value: '2,500+', label: 'Problems', icon: Code2 },
    { value: '50M+', label: 'Submissions', icon: Zap },
    { value: '10M+', label: 'Users', icon: Users },
    { value: '500+', label: 'Companies', icon: Trophy },
  ];

  return (
    <div className="relative overflow-hidden">
      {/* Background */}
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-20"
        style={{ backgroundImage: `url(https://d64gsuwffb70l.cloudfront.net/69531a8cd2435191faadae91_1767054057838_4e542ba6.png)` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a1a] via-[#0a0a1a]/90 to-[#0a0a1a]" />
      
      {/* Animated grid */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `linear-gradient(rgba(59, 130, 246, 0.3) 1px, transparent 1px),
                           linear-gradient(90deg, rgba(59, 130, 246, 0.3) 1px, transparent 1px)`,
          backgroundSize: '50px 50px'
        }} />
      </div>

      {/* Content */}
      <div className="relative max-w-7xl mx-auto px-4 py-20 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Side - Text */}
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-500/10 border border-blue-500/20 rounded-full">
              <Zap className="w-4 h-4 text-blue-400" />
              <span className="text-blue-400 text-sm font-medium">Level up your coding skills</span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
              Master Your
              <span className="block bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                Coding Skills
              </span>
            </h1>

            <p className="text-lg text-gray-400 max-w-xl">
              Practice coding problems, prepare for technical interviews, and compete with developers worldwide. 
              Join millions of programmers in their journey to excellence.
            </p>

            <div className="flex flex-wrap gap-4">
              <button
                onClick={onStartCoding}
                className="group flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-semibold rounded-xl transition-all shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40"
              >
                <Play className="w-5 h-5" />
                Start Coding
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="flex items-center gap-2 px-6 py-3 bg-gray-800 hover:bg-gray-700 text-white font-semibold rounded-xl transition-colors border border-gray-700">
                <Trophy className="w-5 h-5 text-amber-400" />
                View Contests
              </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-8 border-t border-gray-800">
              {stats.map((stat) => (
                <div key={stat.label} className="text-center sm:text-left">
                  <div className="flex items-center justify-center sm:justify-start gap-2 mb-1">
                    <stat.icon className="w-5 h-5 text-blue-400" />
                    <span className="text-2xl font-bold text-white">{stat.value}</span>
                  </div>
                  <span className="text-sm text-gray-500">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Side - Code Animation */}
          <div className="relative hidden lg:block">
            {/* Glow effect */}
            <div className="absolute -inset-4 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-3xl blur-2xl" />
            
            {/* Code window */}
            <div className="relative bg-[#1e1e1e] rounded-2xl border border-gray-700 shadow-2xl overflow-hidden">
              {/* Window header */}
              <div className="flex items-center gap-2 px-4 py-3 bg-[#2d2d2d] border-b border-gray-700">
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500" />
                  <div className="w-3 h-3 rounded-full bg-green-500" />
                </div>
                <span className="text-gray-500 text-sm ml-4">solution.js</span>
              </div>
              
              {/* Code content */}
              <div className="p-6 font-mono text-sm">
                <pre className="text-gray-300 whitespace-pre-wrap">
                  {typedText.split('\n').map((line, index) => (
                    <div key={index} className="flex">
                      <span className="text-gray-600 w-8 select-none">{index + 1}</span>
                      <span className="flex-1">
                        {line.includes('function') && (
                          <>
                            <span className="text-purple-400">function</span>
                            <span className="text-blue-300">{line.replace('function', '')}</span>
                          </>
                        )}
                        {line.includes('const') && (
                          <>
                            <span className="text-purple-400">const</span>
                            <span className="text-blue-300">{line.replace('const', '').replace('new Map()', '')}</span>
                            {line.includes('new Map()') && <span className="text-amber-400">new Map()</span>}
                          </>
                        )}
                        {line.includes('for') && (
                          <>
                            <span className="text-purple-400">for</span>
                            <span className="text-blue-300">{line.replace('for', '')}</span>
                          </>
                        )}
                        {line.includes('if') && (
                          <>
                            <span className="text-purple-400">if</span>
                            <span className="text-blue-300">{line.replace('if', '')}</span>
                          </>
                        )}
                        {line.includes('return') && (
                          <>
                            <span className="text-purple-400">return</span>
                            <span className="text-blue-300">{line.replace('return', '')}</span>
                          </>
                        )}
                        {!line.includes('function') && !line.includes('const') && !line.includes('for') && !line.includes('if') && !line.includes('return') && (
                          <span className="text-blue-300">{line}</span>
                        )}
                      </span>
                    </div>
                  ))}
                  <span className="inline-block w-2 h-5 bg-white/70 animate-pulse ml-8" />
                </pre>
              </div>
            </div>

            {/* Floating badges */}
            <div className="absolute -top-4 -right-4 px-4 py-2 bg-emerald-500/20 border border-emerald-500/30 rounded-full flex items-center gap-2 animate-bounce">
              <div className="w-2 h-2 bg-emerald-400 rounded-full" />
              <span className="text-emerald-400 text-sm font-medium">Accepted</span>
            </div>
            
            <div className="absolute -bottom-4 -left-4 px-4 py-2 bg-purple-500/20 border border-purple-500/30 rounded-full flex items-center gap-2">
              <Zap className="w-4 h-4 text-purple-400" />
              <span className="text-purple-400 text-sm font-medium">Runtime: 52ms</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="#0a0a1a"/>
        </svg>
      </div>
    </div>
  );
};

export default Hero;
