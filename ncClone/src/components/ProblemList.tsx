import React, { useState, useMemo } from 'react';
import { Search, Filter, ChevronDown, Check, X, Clock, TrendingUp } from 'lucide-react';
import { problems, topics, difficulties, Problem } from '@/data/problemData';

interface ProblemListProps {
  onSelectProblem: (problem: Problem) => void;
  solvedProblems: Set<number>;
}

const ProblemList: React.FC<ProblemListProps> = ({ onSelectProblem, solvedProblems }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('All');
  const [selectedTopic, setSelectedTopic] = useState<string>('All');
  const [selectedStatus, setSelectedStatus] = useState<string>('All');
  const [showDifficultyDropdown, setShowDifficultyDropdown] = useState(false);
  const [showTopicDropdown, setShowTopicDropdown] = useState(false);
  const [showStatusDropdown, setShowStatusDropdown] = useState(false);
  const [sortBy, setSortBy] = useState<'id' | 'difficulty' | 'acceptance'>('id');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');

  const filteredProblems = useMemo(() => {
    let filtered = problems.filter((problem) => {
      const matchesSearch = problem.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        problem.id.toString().includes(searchQuery);
      const matchesDifficulty = selectedDifficulty === 'All' || problem.difficulty === selectedDifficulty;
      const matchesTopic = selectedTopic === 'All' || problem.topics.includes(selectedTopic);
      const matchesStatus = selectedStatus === 'All' ||
        (selectedStatus === 'Solved' && solvedProblems.has(problem.id)) ||
        (selectedStatus === 'Unsolved' && !solvedProblems.has(problem.id));
      
      return matchesSearch && matchesDifficulty && matchesTopic && matchesStatus;
    });

    // Sort
    filtered.sort((a, b) => {
      let comparison = 0;
      if (sortBy === 'id') {
        comparison = a.id - b.id;
      } else if (sortBy === 'difficulty') {
        const order = { Easy: 1, Medium: 2, Hard: 3 };
        comparison = order[a.difficulty] - order[b.difficulty];
      } else if (sortBy === 'acceptance') {
        comparison = a.acceptance - b.acceptance;
      }
      return sortOrder === 'asc' ? comparison : -comparison;
    });

    return filtered;
  }, [searchQuery, selectedDifficulty, selectedTopic, selectedStatus, sortBy, sortOrder, solvedProblems]);

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Easy': return 'text-emerald-400 bg-emerald-400/10';
      case 'Medium': return 'text-amber-400 bg-amber-400/10';
      case 'Hard': return 'text-red-400 bg-red-400/10';
      default: return 'text-gray-400 bg-gray-400/10';
    }
  };

  const handleSort = (column: 'id' | 'difficulty' | 'acceptance') => {
    if (sortBy === column) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(column);
      setSortOrder('asc');
    }
  };

  return (
    <div className="bg-[#1a1a2e] rounded-xl border border-gray-800 overflow-hidden">
      {/* Search and Filters */}
      <div className="p-4 border-b border-gray-800 space-y-4">
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
          <input
            type="text"
            placeholder="Search problems..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-[#0f0f1a] border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 transition-colors"
          />
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-3">
          {/* Difficulty Filter */}
          <div className="relative">
            <button
              onClick={() => {
                setShowDifficultyDropdown(!showDifficultyDropdown);
                setShowTopicDropdown(false);
                setShowStatusDropdown(false);
              }}
              className="flex items-center gap-2 px-4 py-2 bg-[#0f0f1a] border border-gray-700 rounded-lg text-gray-300 hover:border-gray-600 transition-colors"
            >
              <Filter className="w-4 h-4" />
              <span>{selectedDifficulty === 'All' ? 'Difficulty' : selectedDifficulty}</span>
              <ChevronDown className="w-4 h-4" />
            </button>
            {showDifficultyDropdown && (
              <div className="absolute top-full left-0 mt-2 w-40 bg-[#1a1a2e] border border-gray-700 rounded-lg shadow-xl z-50 overflow-hidden">
                <button
                  onClick={() => { setSelectedDifficulty('All'); setShowDifficultyDropdown(false); }}
                  className={`w-full px-4 py-2 text-left hover:bg-gray-800 transition-colors ${selectedDifficulty === 'All' ? 'text-blue-400' : 'text-gray-300'}`}
                >
                  All
                </button>
                {difficulties.map((diff) => (
                  <button
                    key={diff}
                    onClick={() => { setSelectedDifficulty(diff); setShowDifficultyDropdown(false); }}
                    className={`w-full px-4 py-2 text-left hover:bg-gray-800 transition-colors ${selectedDifficulty === diff ? 'text-blue-400' : getDifficultyColor(diff).split(' ')[0]}`}
                  >
                    {diff}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Topic Filter */}
          <div className="relative">
            <button
              onClick={() => {
                setShowTopicDropdown(!showTopicDropdown);
                setShowDifficultyDropdown(false);
                setShowStatusDropdown(false);
              }}
              className="flex items-center gap-2 px-4 py-2 bg-[#0f0f1a] border border-gray-700 rounded-lg text-gray-300 hover:border-gray-600 transition-colors"
            >
              <span>{selectedTopic === 'All' ? 'Topics' : selectedTopic}</span>
              <ChevronDown className="w-4 h-4" />
            </button>
            {showTopicDropdown && (
              <div className="absolute top-full left-0 mt-2 w-56 max-h-64 overflow-y-auto bg-[#1a1a2e] border border-gray-700 rounded-lg shadow-xl z-50">
                <button
                  onClick={() => { setSelectedTopic('All'); setShowTopicDropdown(false); }}
                  className={`w-full px-4 py-2 text-left hover:bg-gray-800 transition-colors ${selectedTopic === 'All' ? 'text-blue-400' : 'text-gray-300'}`}
                >
                  All Topics
                </button>
                {topics.map((topic) => (
                  <button
                    key={topic}
                    onClick={() => { setSelectedTopic(topic); setShowTopicDropdown(false); }}
                    className={`w-full px-4 py-2 text-left hover:bg-gray-800 transition-colors ${selectedTopic === topic ? 'text-blue-400' : 'text-gray-300'}`}
                  >
                    {topic}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Status Filter */}
          <div className="relative">
            <button
              onClick={() => {
                setShowStatusDropdown(!showStatusDropdown);
                setShowDifficultyDropdown(false);
                setShowTopicDropdown(false);
              }}
              className="flex items-center gap-2 px-4 py-2 bg-[#0f0f1a] border border-gray-700 rounded-lg text-gray-300 hover:border-gray-600 transition-colors"
            >
              <span>{selectedStatus === 'All' ? 'Status' : selectedStatus}</span>
              <ChevronDown className="w-4 h-4" />
            </button>
            {showStatusDropdown && (
              <div className="absolute top-full left-0 mt-2 w-40 bg-[#1a1a2e] border border-gray-700 rounded-lg shadow-xl z-50 overflow-hidden">
                {['All', 'Solved', 'Unsolved'].map((status) => (
                  <button
                    key={status}
                    onClick={() => { setSelectedStatus(status); setShowStatusDropdown(false); }}
                    className={`w-full px-4 py-2 text-left hover:bg-gray-800 transition-colors ${selectedStatus === status ? 'text-blue-400' : 'text-gray-300'}`}
                  >
                    {status}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Clear Filters */}
          {(selectedDifficulty !== 'All' || selectedTopic !== 'All' || selectedStatus !== 'All' || searchQuery) && (
            <button
              onClick={() => {
                setSelectedDifficulty('All');
                setSelectedTopic('All');
                setSelectedStatus('All');
                setSearchQuery('');
              }}
              className="flex items-center gap-2 px-4 py-2 text-gray-400 hover:text-white transition-colors"
            >
              <X className="w-4 h-4" />
              Clear
            </button>
          )}
        </div>
      </div>

      {/* Table Header */}
      <div className="grid grid-cols-12 gap-4 px-4 py-3 bg-[#0f0f1a] text-gray-500 text-sm font-medium border-b border-gray-800">
        <div className="col-span-1">Status</div>
        <div 
          className="col-span-5 flex items-center gap-1 cursor-pointer hover:text-gray-300"
          onClick={() => handleSort('id')}
        >
          Title
          {sortBy === 'id' && <TrendingUp className={`w-4 h-4 ${sortOrder === 'desc' ? 'rotate-180' : ''}`} />}
        </div>
        <div 
          className="col-span-2 flex items-center gap-1 cursor-pointer hover:text-gray-300"
          onClick={() => handleSort('acceptance')}
        >
          Acceptance
          {sortBy === 'acceptance' && <TrendingUp className={`w-4 h-4 ${sortOrder === 'desc' ? 'rotate-180' : ''}`} />}
        </div>
        <div 
          className="col-span-2 flex items-center gap-1 cursor-pointer hover:text-gray-300"
          onClick={() => handleSort('difficulty')}
        >
          Difficulty
          {sortBy === 'difficulty' && <TrendingUp className={`w-4 h-4 ${sortOrder === 'desc' ? 'rotate-180' : ''}`} />}
        </div>
        <div className="col-span-2">Topics</div>
      </div>

      {/* Problem List */}
      <div className="max-h-[600px] overflow-y-auto">
        {filteredProblems.length === 0 ? (
          <div className="p-8 text-center text-gray-500">
            No problems found matching your criteria.
          </div>
        ) : (
          filteredProblems.map((problem) => (
            <div
              key={problem.id}
              onClick={() => onSelectProblem(problem)}
              className="grid grid-cols-12 gap-4 px-4 py-3 border-b border-gray-800/50 hover:bg-[#0f0f1a] cursor-pointer transition-colors group"
            >
              <div className="col-span-1 flex items-center">
                {solvedProblems.has(problem.id) ? (
                  <div className="w-5 h-5 rounded-full bg-emerald-500/20 flex items-center justify-center">
                    <Check className="w-3 h-3 text-emerald-400" />
                  </div>
                ) : (
                  <div className="w-5 h-5 rounded-full border border-gray-600" />
                )}
              </div>
              <div className="col-span-5 flex items-center gap-2">
                <span className="text-gray-500">{problem.id}.</span>
                <span className="text-white group-hover:text-blue-400 transition-colors">
                  {problem.title}
                </span>
              </div>
              <div className="col-span-2 flex items-center text-gray-400">
                {problem.acceptance.toFixed(1)}%
              </div>
              <div className="col-span-2 flex items-center">
                <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${getDifficultyColor(problem.difficulty)}`}>
                  {problem.difficulty}
                </span>
              </div>
              <div className="col-span-2 flex items-center gap-1 overflow-hidden">
                {problem.topics.slice(0, 2).map((topic) => (
                  <span key={topic} className="px-2 py-0.5 bg-gray-800 text-gray-400 text-xs rounded truncate">
                    {topic}
                  </span>
                ))}
                {problem.topics.length > 2 && (
                  <span className="text-gray-500 text-xs">+{problem.topics.length - 2}</span>
                )}
              </div>
            </div>
          ))
        )}
      </div>

      {/* Footer Stats */}
      <div className="px-4 py-3 bg-[#0f0f1a] border-t border-gray-800 flex items-center justify-between text-sm text-gray-500">
        <span>Showing {filteredProblems.length} of {problems.length} problems</span>
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1">
            <div className="w-2 h-2 rounded-full bg-emerald-400" />
            Easy: {problems.filter(p => p.difficulty === 'Easy').length}
          </span>
          <span className="flex items-center gap-1">
            <div className="w-2 h-2 rounded-full bg-amber-400" />
            Medium: {problems.filter(p => p.difficulty === 'Medium').length}
          </span>
          <span className="flex items-center gap-1">
            <div className="w-2 h-2 rounded-full bg-red-400" />
            Hard: {problems.filter(p => p.difficulty === 'Hard').length}
          </span>
        </div>
      </div>
    </div>
  );
};

export default ProblemList;
