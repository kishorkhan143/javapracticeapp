import React from 'react';
import { Terminal, CheckCircle2 } from 'lucide-react';
import type { TestCaseResult } from '../types';
import { LiquidGlass } from './LiquidGlass';

interface OutputPanelProps {
  activeTab: 'output' | 'testcases';
  setActiveTab: (tab: 'output' | 'testcases') => void;
  stdout: string;
  stderr: string;
  testCaseResults: TestCaseResult[];
  isRunning: boolean;
  engineUsed?: string;
  executionTimeMs?: number;
}

export const OutputPanel: React.FC<OutputPanelProps> = ({
  activeTab,
  setActiveTab,
  stdout,
  stderr,
  testCaseResults,
  isRunning,
  engineUsed,
  executionTimeMs,
}) => {
  const passedCount = testCaseResults.filter((tc) => tc.passed).length;
  const totalCount = testCaseResults.length;

  return (
    <LiquidGlass
      radius={12}
      depth={7}
      strength={30}
      backgroundColor="rgba(10, 14, 18, 0.70)"
      className="flex h-full flex-col overflow-hidden text-neutral-300"
    >
      {/* Tab Header with Liquid Glass styling */}
      <div className="flex items-center justify-between border-b border-white/10 bg-black/40 px-3 py-2 text-xs">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setActiveTab('output')}
            className={`flex items-center gap-1.5 px-3 py-1 font-medium transition-colors rounded ${
              activeTab === 'output'
                ? 'bg-white/10 text-white shadow-[0_0_8px_rgba(255,255,255,0.15)] border-b-2 border-[#22c55e]'
                : 'text-neutral-400 hover:text-neutral-200'
            }`}
          >
            <Terminal size={14} />
            <span>Output</span>
          </button>
          <button
            onClick={() => setActiveTab('testcases')}
            className={`flex items-center gap-1.5 px-3 py-1 font-medium transition-colors rounded ${
              activeTab === 'testcases'
                ? 'bg-white/10 text-white shadow-[0_0_8px_rgba(255,255,255,0.15)] border-b-2 border-[#22c55e]'
                : 'text-neutral-400 hover:text-neutral-200'
            }`}
          >
            <CheckCircle2 size={14} />
            <span>Test Cases</span>
            {totalCount > 0 && (
              <span
                className={`ml-1 text-[11px] font-semibold ${
                  passedCount === totalCount ? 'text-[#22c55e]' : 'text-red-400'
                }`}
              >
                ({passedCount}/{totalCount})
              </span>
            )}
          </button>
        </div>

        {executionTimeMs !== undefined && (
          <div className="text-[11px] text-neutral-400 font-mono">
            {executionTimeMs}ms {engineUsed ? `(${engineUsed})` : ''}
          </div>
        )}
      </div>

      {/* Tab Body */}
      <div className="flex-1 overflow-auto p-3 font-mono text-xs">
        {isRunning ? (
          <div className="flex items-center gap-2 py-4 text-neutral-300">
            <span className="inline-block h-3.5 w-3.5 animate-spin rounded-full border-2 border-neutral-500 border-t-[#22c55e]"></span>
            <span>Executing Java code inside Web Worker...</span>
          </div>
        ) : activeTab === 'output' ? (
          <div className="space-y-2">
            {stderr && (
              <div className="rounded-lg border border-red-500/30 bg-red-950/30 p-2.5 text-red-400 backdrop-blur-md">
                <div className="mb-1 text-[11px] font-bold uppercase tracking-wider text-red-400">
                  Errors
                </div>
                <pre className="whitespace-pre-wrap">{stderr}</pre>
              </div>
            )}
            {stdout ? (
              <pre className="whitespace-pre-wrap text-neutral-200 leading-relaxed">{stdout}</pre>
            ) : !stderr ? (
              <div className="py-6 text-center text-neutral-500">
                No output yet. Click "Run" or press Ctrl+Enter.
              </div>
            ) : null}
          </div>
        ) : (
          <div className="space-y-3">
            {testCaseResults.length === 0 ? (
              <div className="py-6 text-center text-neutral-500">
                Click "Submit" (Ctrl+Shift+Enter) to evaluate all test cases.
              </div>
            ) : (
              <>
                <div className="flex items-center justify-between rounded-lg border border-white/10 bg-black/40 px-3 py-2 text-xs">
                  <span className="font-medium text-neutral-200">
                    Evaluation Summary
                  </span>
                  <span
                    className={`font-semibold ${
                      passedCount === totalCount ? 'text-[#22c55e] drop-shadow-[0_0_8px_rgba(34,197,94,0.4)]' : 'text-red-400'
                    }`}
                  >
                    {passedCount} / {totalCount} Passed
                  </span>
                </div>

                <div className="space-y-2">
                  {testCaseResults.map((tc, idx) => (
                    <div
                      key={tc.testCaseId}
                      className="rounded-lg border border-white/10 bg-black/40 p-2.5 backdrop-blur-md"
                    >
                      <div className="mb-2 flex items-center justify-between border-b border-white/10 pb-1.5 text-[11px]">
                        <span className="font-semibold text-neutral-400">
                          Case #{idx + 1}
                        </span>
                        <span
                          className={`font-bold uppercase tracking-wider ${
                            tc.passed ? 'text-[#22c55e]' : 'text-red-400'
                          }`}
                        >
                          {tc.passed ? 'PASS' : 'FAIL'}
                        </span>
                      </div>

                      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                        {tc.input && (
                          <div className="sm:col-span-2">
                            <span className="text-[10px] text-neutral-400 uppercase">
                              Input:
                            </span>
                            <pre className="mt-0.5 rounded border border-white/5 bg-black/50 p-1.5 text-neutral-200">
                              {tc.input}
                            </pre>
                          </div>
                        )}
                        <div>
                          <span className="text-[10px] text-neutral-400 uppercase">
                            Expected:
                          </span>
                          <pre className="mt-0.5 rounded border border-white/5 bg-black/50 p-1.5 text-neutral-200">
                            {tc.expectedOutput}
                          </pre>
                        </div>
                        <div>
                          <span className="text-[10px] text-neutral-400 uppercase">
                            Your Output:
                          </span>
                          <pre
                            className={`mt-0.5 rounded border border-white/5 bg-black/50 p-1.5 ${
                              tc.passed ? 'text-[#22c55e]' : 'text-red-400'
                            }`}
                          >
                            {tc.actualOutput || (tc.stderr ? `Error: ${tc.stderr}` : '(empty)')}
                          </pre>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        )}
      </div>
    </LiquidGlass>
  );
};
