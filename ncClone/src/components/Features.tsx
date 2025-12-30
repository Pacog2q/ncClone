import React from 'react';
import { Code2, Brain, Trophy, Users, Zap, Target, BookOpen, Briefcase, Clock, Shield, Sparkles, Layers } from 'lucide-react';

const Features: React.FC = () => {
  const features = [
    {
      icon: Code2,
      title: 'Extensive Problem Library',
      description: 'Access 2,500+ coding problems ranging from easy to hard, covering all essential data structures and algorithms.',
      color: 'from-blue-500 to-cyan-500',
      bgColor: 'bg-blue-500/10',
    },
    {
      icon: Brain,
      title: 'Smart Learning Path',
      description: 'AI-powered recommendations help you focus on problems that match your skill level and learning goals.',
      color: 'from-purple-500 to-pink-500',
      bgColor: 'bg-purple-500/10',
    },
    {
      icon: Trophy,
      title: 'Weekly Contests',
      description: 'Compete in weekly coding contests and climb the global leaderboard to showcase your skills.',
      color: 'from-amber-500 to-orange-500',
      bgColor: 'bg-amber-500/10',
    },
    {
      icon: Users,
      title: 'Active Community',
      description: 'Join discussions, share solutions, and learn from millions of developers worldwide.',
      color: 'from-emerald-500 to-teal-500',
      bgColor: 'bg-emerald-500/10',
    },
    {
      icon: Zap,
      title: 'Real-time Execution',
      description: 'Run your code instantly with our powerful execution engine supporting multiple languages.',
      color: 'from-yellow-500 to-amber-500',
      bgColor: 'bg-yellow-500/10',
    },
    {
      icon: Target,
      title: 'Interview Prep',
      description: 'Curated problem sets from top tech companies to help you ace your technical interviews.',
      color: 'from-red-500 to-pink-500',
      bgColor: 'bg-red-500/10',
    },
    {
      icon: BookOpen,
      title: 'Detailed Solutions',
      description: 'Learn from comprehensive editorials with step-by-step explanations and multiple approaches.',
      color: 'from-indigo-500 to-blue-500',
      bgColor: 'bg-indigo-500/10',
    },
    {
      icon: Briefcase,
      title: 'Career Opportunities',
      description: 'Connect with top companies looking for talented developers through our job board.',
      color: 'from-slate-500 to-gray-500',
      bgColor: 'bg-slate-500/10',
    },
  ];

  const companies = [
    'Google', 'Meta', 'Amazon', 'Apple', 'Microsoft', 'Netflix', 'Uber', 'Airbnb'
  ];

  return (
    <section className="py-20 bg-[#0a0a1a]">
      <div className="max-w-7xl mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-purple-500/10 border border-purple-500/20 rounded-full mb-4">
            <Sparkles className="w-4 h-4 text-purple-400" />
            <span className="text-purple-400 text-sm font-medium">Why Choose CodeQuest</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Everything You Need to
            <span className="block bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              Become a Better Developer
            </span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Our platform provides all the tools and resources you need to master coding, 
            prepare for interviews, and advance your career.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="group relative bg-[#1a1a2e] rounded-2xl p-6 border border-gray-800 hover:border-gray-700 transition-all hover:-translate-y-1"
            >
              {/* Gradient border on hover */}
              <div className={`absolute inset-0 bg-gradient-to-r ${feature.color} opacity-0 group-hover:opacity-10 rounded-2xl transition-opacity`} />
              
              <div className={`w-12 h-12 ${feature.bgColor} rounded-xl flex items-center justify-center mb-4`}>
                <feature.icon className={`w-6 h-6 bg-gradient-to-r ${feature.color} bg-clip-text`} style={{ color: 'transparent', backgroundClip: 'text', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }} />
                <feature.icon className={`w-6 h-6 absolute`} style={{ 
                  background: `linear-gradient(to right, var(--tw-gradient-stops))`,
                  WebkitBackgroundClip: 'text',
                  color: feature.color.includes('blue') ? '#3b82f6' : 
                         feature.color.includes('purple') ? '#a855f7' :
                         feature.color.includes('amber') ? '#f59e0b' :
                         feature.color.includes('emerald') ? '#10b981' :
                         feature.color.includes('yellow') ? '#eab308' :
                         feature.color.includes('red') ? '#ef4444' :
                         feature.color.includes('indigo') ? '#6366f1' : '#64748b'
                }} />
              </div>
              
              <h3 className="text-lg font-semibold text-white mb-2">{feature.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>

        {/* Companies Section */}
        <div className="text-center">
          <p className="text-gray-500 mb-8">Trusted by developers at top companies</p>
          <div className="flex flex-wrap justify-center gap-8 md:gap-12">
            {companies.map((company) => (
              <div
                key={company}
                className="text-2xl font-bold text-gray-700 hover:text-gray-500 transition-colors cursor-default"
              >
                {company}
              </div>
            ))}
          </div>
        </div>

        {/* Stats Banner */}
        <div className="mt-20 bg-gradient-to-r from-blue-500/10 via-purple-500/10 to-pink-500/10 rounded-3xl border border-gray-800 p-8 md:p-12">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="flex items-center justify-center gap-2 mb-2">
                <Clock className="w-6 h-6 text-blue-400" />
                <span className="text-4xl font-bold text-white">50M+</span>
              </div>
              <span className="text-gray-400">Hours of Practice</span>
            </div>
            <div>
              <div className="flex items-center justify-center gap-2 mb-2">
                <Shield className="w-6 h-6 text-emerald-400" />
                <span className="text-4xl font-bold text-white">99.9%</span>
              </div>
              <span className="text-gray-400">Uptime</span>
            </div>
            <div>
              <div className="flex items-center justify-center gap-2 mb-2">
                <Layers className="w-6 h-6 text-purple-400" />
                <span className="text-4xl font-bold text-white">15+</span>
              </div>
              <span className="text-gray-400">Languages Supported</span>
            </div>
            <div>
              <div className="flex items-center justify-center gap-2 mb-2">
                <Trophy className="w-6 h-6 text-amber-400" />
                <span className="text-4xl font-bold text-white">1000+</span>
              </div>
              <span className="text-gray-400">Weekly Contests</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;
