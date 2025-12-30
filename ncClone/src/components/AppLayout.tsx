import React, { useState, useEffect } from 'react';
import { Problem, problems } from '@/data/problemData';
import Header from './Header';
import Hero from './Hero';
import Features from './Features';
import TopicCards from './TopicCards';
import DailyChallenge from './DailyChallenge';
import ProblemList from './ProblemList';
import ProblemDetail from './ProblemDetail';
import UserStats from './UserStats';
import Footer from './Footer';

type ViewType = 'home' | 'problems' | 'problem-detail' | 'dashboard';

const AppLayout: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewType>('home');
  const [selectedProblem, setSelectedProblem] = useState<Problem | null>(null);
  const [solvedProblems, setSolvedProblems] = useState<Set<number>>(new Set());
  const [streak] = useState(7);

  useEffect(() => {
    const saved = localStorage.getItem('solvedProblems');
    if (saved) {
      setSolvedProblems(new Set(JSON.parse(saved)));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('solvedProblems', JSON.stringify([...solvedProblems]));
  }, [solvedProblems]);

  const handleSelectProblem = (problem: Problem) => {
    setSelectedProblem(problem);
    setCurrentView('problem-detail');
  };

  const handleSolveProblem = (problemId: number) => {
    setSolvedProblems(prev => new Set([...prev, problemId]));
  };

  const handleNavigate = (view: 'home' | 'problems' | 'dashboard') => {
    setCurrentView(view);
    setSelectedProblem(null);
  };

  const handleBackFromProblem = () => {
    setCurrentView('problems');
    setSelectedProblem(null);
  };

  const handleSelectTopic = () => {
    setCurrentView('problems');
  };

  const handleStartDailyChallenge = () => {
    const dailyProblem = problems[Math.floor(Math.random() * problems.length)];
    handleSelectProblem(dailyProblem);
  };

  if (currentView === 'problem-detail' && selectedProblem) {
    return (
      <ProblemDetail
        problem={selectedProblem}
        onBack={handleBackFromProblem}
        onSolve={handleSolveProblem}
      />
    );
  }

  return (
    <div className="min-h-screen bg-[#0a0a1a]">
      <Header
        currentView={currentView}
        onNavigate={handleNavigate}
        solvedCount={solvedProblems.size}
        streak={streak}
      />

      {currentView === 'home' && (
        <>
          <Hero onStartCoding={() => setCurrentView('problems')} />
          <DailyChallenge
            problem={problems[0]}
            onStartChallenge={handleStartDailyChallenge}
            streak={streak}
          />
          <TopicCards onSelectTopic={handleSelectTopic} />
          <Features />
          
          <section className="py-16 bg-[#0a0a1a]">
            <div className="max-w-7xl mx-auto px-4">
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h2 className="text-2xl font-bold text-white mb-2">Popular Problems</h2>
                  <p className="text-gray-400">Start with these highly-rated problems</p>
                </div>
                <button 
                  onClick={() => setCurrentView('problems')}
                  className="text-blue-400 hover:text-blue-300 transition-colors"
                >
                  View all problems →
                </button>
              </div>
              
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {problems.slice(0, 6).map((problem) => (
                  <button
                    key={problem.id}
                    onClick={() => handleSelectProblem(problem)}
                    className="bg-[#1a1a2e] rounded-xl p-5 border border-gray-800 hover:border-gray-700 transition-all hover:-translate-y-1 text-left group"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <span className="text-gray-500">{problem.id}.</span>
                        <span className="text-white font-medium group-hover:text-blue-400 transition-colors">
                          {problem.title}
                        </span>
                      </div>
                      {solvedProblems.has(problem.id) && (
                        <div className="w-5 h-5 bg-emerald-500/20 rounded-full flex items-center justify-center">
                          <svg className="w-3 h-3 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                        </div>
                      )}
                    </div>
                    <div className="flex items-center gap-3 mb-3">
                      <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                        problem.difficulty === 'Easy' ? 'text-emerald-400 bg-emerald-400/10' :
                        problem.difficulty === 'Medium' ? 'text-amber-400 bg-amber-400/10' :
                        'text-red-400 bg-red-400/10'
                      }`}>
                        {problem.difficulty}
                      </span>
                      <span className="text-gray-500 text-sm">{problem.acceptance}% acceptance</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {problem.topics.slice(0, 3).map((topic) => (
                        <span key={topic} className="px-2 py-0.5 bg-gray-800 text-gray-400 text-xs rounded">
                          {topic}
                        </span>
                      ))}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </section>
          
          <Footer />
        </>
      )}

      {currentView === 'problems' && (
        <main className="max-w-7xl mx-auto px-4 py-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-white mb-2">Problem Set</h1>
            <p className="text-gray-400">
              Practice coding problems to improve your skills and prepare for interviews
            </p>
          </div>
          <ProblemList
            onSelectProblem={handleSelectProblem}
            solvedProblems={solvedProblems}
          />
        </main>
      )}

      {currentView === 'dashboard' && (
        <main className="max-w-4xl mx-auto px-4 py-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-white mb-2">Your Dashboard</h1>
            <p className="text-gray-400">
              Track your progress and achievements
            </p>
          </div>
          <UserStats solvedProblems={solvedProblems} />
        </main>
      )}
    </div>
  );
};

export default AppLayout;
