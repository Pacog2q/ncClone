import React, { useState, useEffect } from 'react';
import { ArrowLeft, Play, Send, RotateCcw, ChevronDown, Lightbulb, Check, X, Clock, Zap, BookOpen, MessageSquare, Copy, CheckCircle } from 'lucide-react';
import { Problem } from '@/data/problemData';
import CodeEditor from './CodeEditor';

interface TestResult {
  id: number;
  passed: boolean;
  input: string;
  expected: string;
  actual: string;
  runtime?: number;
}

interface ProblemDetailProps {
  problem: Problem;
  onBack: () => void;
  onSolve: (problemId: number) => void;
}

const ProblemDetail: React.FC<ProblemDetailProps> = ({ problem, onBack, onSolve }) => {
  const [activeTab, setActiveTab] = useState<'description' | 'editorial' | 'solutions' | 'submissions'>('description');
  const [language, setLanguage] = useState<'javascript' | 'python' | 'java' | 'cpp'>('javascript');
  const [code, setCode] = useState(problem.starterCode.javascript);
  const [showLanguageDropdown, setShowLanguageDropdown] = useState(false);
  const [showHints, setShowHints] = useState(false);
  const [testResults, setTestResults] = useState<TestResult[]>([]);
  const [isRunning, setIsRunning] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [activeTestCase, setActiveTestCase] = useState(0);
  const [submissionResult, setSubmissionResult] = useState<'success' | 'fail' | null>(null);
  const [copied, setCopied] = useState(false);
  const [consoleOutput, setConsoleOutput] = useState<string[]>([]);

  useEffect(() => {
    setCode(problem.starterCode[language]);
    setTestResults([]);
    setSubmissionResult(null);
  }, [problem, language]);

  const languageNames: Record<string, string> = {
    javascript: 'JavaScript',
    python: 'Python',
    java: 'Java',
    cpp: 'C++'
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Easy': return 'text-emerald-400';
      case 'Medium': return 'text-amber-400';
      case 'Hard': return 'text-red-400';
      default: return 'text-gray-400';
    }
  };

  const handleRun = async () => {
    setIsRunning(true);
    setTestResults([]);
    setConsoleOutput([]);
    
    // Simulate running test cases
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const results: TestResult[] = problem.testCases.slice(0, 3).map((tc, index) => {
      // Simulate some passing and some failing
      const passed = Math.random() > 0.3;
      return {
        id: tc.id,
        passed,
        input: tc.input,
        expected: tc.expectedOutput,
        actual: passed ? tc.expectedOutput : '[wrong output]',
        runtime: Math.floor(Math.random() * 50) + 10
      };
    });
    
    setTestResults(results);
    setConsoleOutput(['Running test cases...', `Executed ${results.length} test cases`, `Passed: ${results.filter(r => r.passed).length}/${results.length}`]);
    setIsRunning(false);
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    setTestResults([]);
    setConsoleOutput([]);
    
    // Simulate submission
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const results: TestResult[] = problem.testCases.map((tc) => {
      const passed = Math.random() > 0.2;
      return {
        id: tc.id,
        passed,
        input: tc.input,
        expected: tc.expectedOutput,
        actual: passed ? tc.expectedOutput : '[wrong output]',
        runtime: Math.floor(Math.random() * 50) + 10
      };
    });
    
    setTestResults(results);
    
    const allPassed = results.every(r => r.passed);
    setSubmissionResult(allPassed ? 'success' : 'fail');
    
    if (allPassed) {
      onSolve(problem.id);
      setConsoleOutput(['Accepted!', `Runtime: ${Math.floor(Math.random() * 100) + 50}ms`, `Memory: ${(Math.random() * 10 + 40).toFixed(1)}MB`, 'Beats 75% of submissions']);
    } else {
      setConsoleOutput(['Wrong Answer', `Failed on test case ${results.findIndex(r => !r.passed) + 1}`, 'Please check your solution']);
    }
    
    setIsSubmitting(false);
  };

  const handleReset = () => {
    setCode(problem.starterCode[language]);
    setTestResults([]);
    setSubmissionResult(null);
    setConsoleOutput([]);
  };

  const handleCopyCode = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="h-screen bg-[#0a0a1a] flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 bg-[#1a1a2e] border-b border-gray-800">
        <div className="flex items-center gap-4">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Problems</span>
          </button>
          <div className="h-6 w-px bg-gray-700" />
          <div className="flex items-center gap-2">
            <span className="text-gray-500">{problem.id}.</span>
            <span className="text-white font-medium">{problem.title}</span>
            <span className={`ml-2 ${getDifficultyColor(problem.difficulty)}`}>
              {problem.difficulty}
            </span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {problem.topics.map((topic) => (
            <span key={topic} className="px-2 py-1 bg-gray-800 text-gray-400 text-xs rounded">
              {topic}
            </span>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Panel - Problem Description */}
        <div className="w-1/2 flex flex-col border-r border-gray-800">
          {/* Tabs */}
          <div className="flex border-b border-gray-800 bg-[#1a1a2e]">
            {(['description', 'editorial', 'solutions', 'submissions'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-3 text-sm font-medium capitalize transition-colors ${
                  activeTab === tab
                    ? 'text-white border-b-2 border-blue-500'
                    : 'text-gray-500 hover:text-gray-300'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div className="flex-1 overflow-y-auto p-6">
            {activeTab === 'description' && (
              <div className="space-y-6">
                {/* Description */}
                <div className="prose prose-invert max-w-none">
                  <div className="text-gray-300 whitespace-pre-wrap leading-relaxed">
                    {problem.description}
                  </div>
                </div>

                {/* Examples */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-white">Examples</h3>
                  {problem.examples.map((example, index) => (
                    <div key={index} className="bg-[#1a1a2e] rounded-lg p-4 space-y-2">
                      <div className="text-sm text-gray-400">Example {index + 1}:</div>
                      <div className="font-mono text-sm">
                        <div className="text-gray-400">
                          <span className="text-blue-400">Input:</span> {example.input}
                        </div>
                        <div className="text-gray-400">
                          <span className="text-emerald-400">Output:</span> {example.output}
                        </div>
                        {example.explanation && (
                          <div className="text-gray-500 mt-2">
                            <span className="text-amber-400">Explanation:</span> {example.explanation}
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Constraints */}
                <div className="space-y-2">
                  <h3 className="text-lg font-semibold text-white">Constraints</h3>
                  <ul className="list-disc list-inside space-y-1">
                    {problem.constraints.map((constraint, index) => (
                      <li key={index} className="text-gray-400 font-mono text-sm">
                        {constraint}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Hints */}
                <div className="space-y-2">
                  <button
                    onClick={() => setShowHints(!showHints)}
                    className="flex items-center gap-2 text-amber-400 hover:text-amber-300 transition-colors"
                  >
                    <Lightbulb className="w-5 h-5" />
                    <span>{showHints ? 'Hide Hints' : 'Show Hints'}</span>
                    <ChevronDown className={`w-4 h-4 transition-transform ${showHints ? 'rotate-180' : ''}`} />
                  </button>
                  {showHints && (
                    <div className="space-y-2 mt-2">
                      {problem.hints.map((hint, index) => (
                        <div key={index} className="bg-amber-500/10 border border-amber-500/20 rounded-lg p-3 text-amber-200 text-sm">
                          <span className="font-medium">Hint {index + 1}:</span> {hint}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}

            {activeTab === 'editorial' && (
              <div className="text-center py-12">
                <BookOpen className="w-12 h-12 text-gray-600 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-400 mb-2">Editorial Coming Soon</h3>
                <p className="text-gray-500">Detailed solution explanations will be available here.</p>
              </div>
            )}

            {activeTab === 'solutions' && (
              <div className="text-center py-12">
                <MessageSquare className="w-12 h-12 text-gray-600 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-400 mb-2">Community Solutions</h3>
                <p className="text-gray-500">Browse solutions shared by other users.</p>
              </div>
            )}

            {activeTab === 'submissions' && (
              <div className="text-center py-12">
                <Clock className="w-12 h-12 text-gray-600 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-400 mb-2">Your Submissions</h3>
                <p className="text-gray-500">Your submission history will appear here.</p>
              </div>
            )}
          </div>
        </div>

        {/* Right Panel - Code Editor */}
        <div className="w-1/2 flex flex-col">
          {/* Editor Header */}
          <div className="flex items-center justify-between px-4 py-2 bg-[#1a1a2e] border-b border-gray-800">
            {/* Language Selector */}
            <div className="relative">
              <button
                onClick={() => setShowLanguageDropdown(!showLanguageDropdown)}
                className="flex items-center gap-2 px-3 py-1.5 bg-[#0f0f1a] border border-gray-700 rounded-lg text-gray-300 hover:border-gray-600 transition-colors"
              >
                <span>{languageNames[language]}</span>
                <ChevronDown className="w-4 h-4" />
              </button>
              {showLanguageDropdown && (
                <div className="absolute top-full left-0 mt-1 w-40 bg-[#1a1a2e] border border-gray-700 rounded-lg shadow-xl z-50 overflow-hidden">
                  {Object.entries(languageNames).map(([key, name]) => (
                    <button
                      key={key}
                      onClick={() => {
                        setLanguage(key as any);
                        setShowLanguageDropdown(false);
                      }}
                      className={`w-full px-4 py-2 text-left hover:bg-gray-800 transition-colors ${
                        language === key ? 'text-blue-400' : 'text-gray-300'
                      }`}
                    >
                      {name}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Editor Actions */}
            <div className="flex items-center gap-2">
              <button
                onClick={handleCopyCode}
                className="p-2 text-gray-400 hover:text-white transition-colors"
                title="Copy code"
              >
                {copied ? <CheckCircle className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
              </button>
              <button
                onClick={handleReset}
                className="p-2 text-gray-400 hover:text-white transition-colors"
                title="Reset code"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Code Editor */}
          <div className="flex-1 min-h-0">
            <CodeEditor
              code={code}
              onChange={setCode}
              language={language}
            />
          </div>

          {/* Test Cases Panel */}
          <div className="h-64 border-t border-gray-800 flex flex-col bg-[#1a1a2e]">
            {/* Test Case Tabs */}
            <div className="flex items-center gap-2 px-4 py-2 border-b border-gray-800 overflow-x-auto">
              <span className="text-gray-500 text-sm">Test Cases:</span>
              {problem.testCases.slice(0, 5).map((tc, index) => (
                <button
                  key={tc.id}
                  onClick={() => setActiveTestCase(index)}
                  className={`px-3 py-1 rounded text-sm transition-colors flex items-center gap-1 ${
                    activeTestCase === index
                      ? 'bg-gray-700 text-white'
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  {testResults[index] && (
                    testResults[index].passed 
                      ? <Check className="w-3 h-3 text-emerald-400" />
                      : <X className="w-3 h-3 text-red-400" />
                  )}
                  Case {index + 1}
                </button>
              ))}
            </div>

            {/* Test Case Content */}
            <div className="flex-1 overflow-y-auto p-4 font-mono text-sm">
              {testResults.length > 0 && testResults[activeTestCase] ? (
                <div className="space-y-2">
                  <div className={`flex items-center gap-2 ${testResults[activeTestCase].passed ? 'text-emerald-400' : 'text-red-400'}`}>
                    {testResults[activeTestCase].passed ? (
                      <>
                        <Check className="w-4 h-4" />
                        <span>Passed</span>
                      </>
                    ) : (
                      <>
                        <X className="w-4 h-4" />
                        <span>Failed</span>
                      </>
                    )}
                    <span className="text-gray-500 ml-2">Runtime: {testResults[activeTestCase].runtime}ms</span>
                  </div>
                  <div className="text-gray-400">
                    <span className="text-blue-400">Input:</span> {testResults[activeTestCase].input}
                  </div>
                  <div className="text-gray-400">
                    <span className="text-emerald-400">Expected:</span> {testResults[activeTestCase].expected}
                  </div>
                  <div className="text-gray-400">
                    <span className={testResults[activeTestCase].passed ? 'text-emerald-400' : 'text-red-400'}>Output:</span> {testResults[activeTestCase].actual}
                  </div>
                </div>
              ) : (
                <div className="space-y-2">
                  <div className="text-gray-400">
                    <span className="text-blue-400">Input:</span> {problem.testCases[activeTestCase]?.input}
                  </div>
                  <div className="text-gray-400">
                    <span className="text-emerald-400">Expected:</span> {problem.testCases[activeTestCase]?.expectedOutput}
                  </div>
                </div>
              )}
              
              {/* Console Output */}
              {consoleOutput.length > 0 && (
                <div className="mt-4 pt-4 border-t border-gray-700">
                  <div className="text-gray-500 mb-2">Console:</div>
                  {consoleOutput.map((line, index) => (
                    <div key={index} className={`${
                      line.includes('Accepted') ? 'text-emerald-400' : 
                      line.includes('Wrong') || line.includes('Failed') ? 'text-red-400' : 
                      'text-gray-400'
                    }`}>
                      {line}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center justify-between px-4 py-3 bg-[#0f0f1a] border-t border-gray-800">
            <div className="flex items-center gap-2">
              {submissionResult === 'success' && (
                <div className="flex items-center gap-2 text-emerald-400">
                  <CheckCircle className="w-5 h-5" />
                  <span>Accepted!</span>
                </div>
              )}
              {submissionResult === 'fail' && (
                <div className="flex items-center gap-2 text-red-400">
                  <X className="w-5 h-5" />
                  <span>Wrong Answer</span>
                </div>
              )}
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={handleRun}
                disabled={isRunning || isSubmitting}
                className="flex items-center gap-2 px-4 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isRunning ? (
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <Play className="w-4 h-4" />
                )}
                <span>Run</span>
              </button>
              <button
                onClick={handleSubmit}
                disabled={isRunning || isSubmitting}
                className="flex items-center gap-2 px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <Send className="w-4 h-4" />
                )}
                <span>Submit</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProblemDetail;
