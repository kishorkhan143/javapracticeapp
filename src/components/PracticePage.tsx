import React, { useState, useMemo } from 'react';
import { Search, CheckCircle2, ChevronRight, Filter, Sparkles } from 'lucide-react';
import type { Question } from '../types';
import { LiquidGlass } from './LiquidGlass';
import { LiquidButton } from './LiquidButton';

interface PracticePageProps {
  questions: Question[];
  solvedIds: Set<number>;
  onSelectQuestion: (question: Question) => void;
}

export const PracticePage: React.FC<PracticePageProps> = ({
  questions,
  solvedIds,
  onSelectQuestion,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTopic, setSelectedTopic] = useState('All');
  const [selectedDifficulty, setSelectedDifficulty] = useState('All');
  const [statusFilter, setStatusFilter] = useState<'All' | 'Solved' | 'Unsolved'>('All');

  // Extract unique topics
  const topics = useMemo(() => {
    const list = Array.from(new Set(questions.map((q) => q.topic)));
    return ['All', ...list];
  }, [questions]);

  const filteredQuestions = useMemo(() => {
    return questions.filter((q) => {
      const matchesSearch =
        q.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        q.id.toString().includes(searchQuery) ||
        q.topic.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesTopic = selectedTopic === 'All' || q.topic === selectedTopic;
      const matchesDifficulty =
        selectedDifficulty === 'All' || q.difficulty === selectedDifficulty;

      const isSolved = solvedIds.has(q.id);
      const matchesStatus =
        statusFilter === 'All' ||
        (statusFilter === 'Solved' && isSolved) ||
        (statusFilter === 'Unsolved' && !isSolved);

      return matchesSearch && matchesTopic && matchesDifficulty && matchesStatus;
    });
  }, [questions, searchQuery, selectedTopic, selectedDifficulty, statusFilter, solvedIds]);

  const solvedCount = solvedIds.size;
  const totalCount = questions.length;
  const progressPercent = totalCount > 0 ? Math.round((solvedCount / totalCount) * 100) : 0;

  return (
    <div className="relative min-h-screen text-neutral-200">
      {/* Ambient background for refraction */}
      <div className="ambient-emerald-canvas">
        <div className="ambient-glow-orb-1" />
        <div className="ambient-glow-orb-2" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 py-5 space-y-4">
        {/* Top Header in Liquid Glass */}
        <LiquidGlass
          radius={14}
          depth={8}
          strength={32}
          backgroundColor="rgba(12, 16, 20, 0.55)"
          className="px-6 py-4"
        >
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <Sparkles size={16} className="text-[#22c55e]" />
                <h1 className="text-base font-bold text-white tracking-wide uppercase">
                  Java Practice Platform
                </h1>
              </div>
              <p className="mt-0.5 text-xs text-neutral-400">
                Liquid glass interface &middot; 114 interactive problems &middot; In-browser client engine
              </p>
            </div>

            {/* Solved Counter & Progress */}
            <div className="flex items-center gap-4">
              <div className="text-right">
                <div className="text-xs font-semibold text-neutral-200">
                  <span className="text-[#22c55e]">{solvedCount}</span> / {totalCount} Solved
                </div>
                <div className="text-[11px] text-neutral-400">{progressPercent}% complete</div>
              </div>
              <div className="h-2 w-32 overflow-hidden rounded-full border border-white/10 bg-black/40">
                <div
                  className="h-full bg-gradient-to-r from-emerald-500 to-[#22c55e] shadow-[0_0_12px_rgba(34,197,94,0.6)] transition-all duration-300"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>
          </div>
        </LiquidGlass>

        {/* Filter and Search Bar in Liquid Glass */}
        <LiquidGlass
          radius={14}
          depth={7}
          strength={28}
          backgroundColor="rgba(14, 18, 22, 0.50)"
          className="p-4 space-y-3"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            {/* Search Input */}
            <div className="relative min-w-[260px] flex-1 max-w-md">
              <Search size={14} className="absolute left-3 top-2.5 text-neutral-400" />
              <input
                type="text"
                placeholder="Search by title, topic, or #id..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full rounded-lg border border-white/15 bg-black/40 py-1.5 pl-9 pr-3 text-xs text-neutral-100 outline-none backdrop-blur-md placeholder:text-neutral-500 focus:border-[#22c55e]/50 focus:ring-1 focus:ring-[#22c55e]/30"
              />
            </div>

            {/* Filters: Difficulty & Status */}
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1 text-xs text-neutral-400">
                <Filter size={13} />
                <span>Difficulty:</span>
              </div>
              <select
                value={selectedDifficulty}
                onChange={(e) => setSelectedDifficulty(e.target.value)}
                className="rounded-lg border border-white/15 bg-black/40 px-2.5 py-1.5 text-xs text-neutral-200 outline-none backdrop-blur-md focus:border-[#22c55e]/50"
              >
                <option value="All" className="bg-[#12161a] text-neutral-200">All Difficulties</option>
                <option value="Easy" className="bg-[#12161a] text-emerald-400">Easy</option>
                <option value="Medium" className="bg-[#12161a] text-yellow-400">Medium</option>
                <option value="Hard" className="bg-[#12161a] text-red-400">Hard</option>
              </select>

              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value as 'All' | 'Solved' | 'Unsolved')}
                className="rounded-lg border border-white/15 bg-black/40 px-2.5 py-1.5 text-xs text-neutral-200 outline-none backdrop-blur-md focus:border-[#22c55e]/50"
              >
                <option value="All" className="bg-[#12161a] text-neutral-200">All Status</option>
                <option value="Solved" className="bg-[#12161a] text-[#22c55e]">Solved</option>
                <option value="Unsolved" className="bg-[#12161a] text-neutral-300">Unsolved</option>
              </select>
            </div>
          </div>

          {/* Topic Filter Chips in Liquid Glass */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-xs no-scrollbar">
            {topics.map((topic) => {
              const isActive = selectedTopic === topic;
              return (
                <button
                  key={topic}
                  onClick={() => setSelectedTopic(topic)}
                  style={{
                    background: isActive ? 'rgba(34, 197, 94, 0.25)' : 'rgba(255, 255, 255, 0.05)',
                    borderColor: isActive ? 'rgba(34, 197, 94, 0.6)' : 'rgba(255, 255, 255, 0.1)',
                  }}
                  className={`whitespace-nowrap rounded-lg border px-3 py-1 text-xs font-medium backdrop-blur-md transition-all ${
                    isActive
                      ? 'text-[#22c55e] shadow-[0_0_12px_rgba(34,197,94,0.3)]'
                      : 'text-neutral-400 hover:bg-white/10 hover:text-neutral-200'
                  }`}
                >
                  {topic}
                </button>
              );
            })}
          </div>
        </LiquidGlass>

        {/* Questions Catalog Table inside Liquid Glass */}
        <LiquidGlass
          radius={14}
          depth={9}
          strength={35}
          backgroundColor="rgba(12, 16, 20, 0.55)"
          className="overflow-hidden"
          contentClassName="overflow-x-auto"
        >
          <table className="w-full text-left text-xs min-w-[640px]">
            <thead className="border-b border-white/10 bg-black/40 text-[11px] font-semibold text-neutral-400 uppercase tracking-wider">
              <tr>
                <th className="w-16 px-4 py-3 text-center">Status</th>
                <th className="w-16 px-3 py-3">#</th>
                <th className="px-4 py-3">Title</th>
                <th className="px-4 py-3">Topic</th>
                <th className="w-24 px-4 py-3">Difficulty</th>
                <th className="w-24 px-4 py-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {filteredQuestions.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-12 text-center text-neutral-500">
                    No matching questions found.
                  </td>
                </tr>
              ) : (
                filteredQuestions.map((q) => {
                  const isSolved = solvedIds.has(q.id);
                  return (
                    <tr
                      key={q.id}
                      onClick={() => onSelectQuestion(q)}
                      className="group cursor-pointer transition-colors hover:bg-white/5"
                    >
                      <td className="px-4 py-3 text-center">
                        {isSolved ? (
                          <CheckCircle2 size={16} className="mx-auto text-[#22c55e] drop-shadow-[0_0_8px_rgba(34,197,94,0.5)]" />
                        ) : (
                          <span className="inline-block h-2 w-2 rounded-full bg-white/20" />
                        )}
                      </td>
                      <td className="px-3 py-3 font-mono text-neutral-400">#{q.id}</td>
                      <td className="px-4 py-3 font-medium text-white group-hover:text-emerald-300 transition-colors">
                        {q.title}
                      </td>
                      <td className="px-4 py-3 text-neutral-400">{q.topic}</td>
                      <td className="px-4 py-3">
                        <span
                          className={`font-semibold ${
                            q.difficulty === 'Easy'
                              ? 'text-[#22c55e]'
                              : q.difficulty === 'Medium'
                              ? 'text-yellow-400'
                              : 'text-red-400'
                          }`}
                        >
                          {q.difficulty}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-right">
                        <LiquidButton
                          variant="ghost"
                          radius={6}
                          depth={4}
                          className="px-2.5 py-1 text-[11px] group-hover:border-emerald-500/40"
                          onClick={(e) => {
                            e.stopPropagation();
                            onSelectQuestion(q);
                          }}
                        >
                          <span>Solve</span>
                          <ChevronRight size={12} />
                        </LiquidButton>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </LiquidGlass>
      </div>
    </div>
  );
};
