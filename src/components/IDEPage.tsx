import React, { useState } from 'react';
import { Play, Send, RotateCcw, Eye, ArrowLeft, Terminal } from 'lucide-react';
import Editor from '@monaco-editor/react';
import type { Question, TestCaseResult } from '../types';
import { executeJavaCode } from '../services/runner';
import { OutputPanel } from './OutputPanel';
import { SolutionModal } from './SolutionModal';
import { LiquidGlass } from './LiquidGlass';
import { LiquidButton } from './LiquidButton';

interface IDEPageProps {
  question: Question;
  onBack: () => void;
  isSolved: boolean;
  onMarkSolved: (id: number) => void;
}

export const IDEPage: React.FC<IDEPageProps> = ({
  question,
  onBack,
  isSolved,
  onMarkSolved,
}) => {
  const storageKey = `user_code_${question.id}`;
  const [code, setCode] = useState<string>(() => {
    return localStorage.getItem(storageKey) || question.starterCode;
  });

  const [stdin, setStdin] = useState<string>(() => {
    return question.testCases[0]?.input || '';
  });
  const [showStdin, setShowStdin] = useState(false);

  const [stdout, setStdout] = useState('');
  const [stderr, setStderr] = useState('');
  const [isRunning, setIsRunning] = useState(false);
  const [activeTab, setActiveTab] = useState<'output' | 'testcases'>('output');
  const [testCaseResults, setTestCaseResults] = useState<TestCaseResult[]>([]);
  const [executionTimeMs, setExecutionTimeMs] = useState<number | undefined>();
  const [engineUsed, setEngineUsed] = useState<string | undefined>();
  const [isSolutionOpen, setIsSolutionOpen] = useState(false);

  // Save code to localStorage on change
  const handleCodeChange = (newCode: string | undefined) => {
    const val = newCode ?? '';
    setCode(val);
    localStorage.setItem(storageKey, val);
  };

  const handleReset = () => {
    if (confirm('Reset code to starter code? Your changes will be lost.')) {
      setCode(question.starterCode);
      localStorage.setItem(storageKey, question.starterCode);
      setStdout('');
      setStderr('');
      setTestCaseResults([]);
    }
  };

  const handleRun = async () => {
    if (isRunning) return;
    setIsRunning(true);
    setActiveTab('output');
    setStdout('');
    setStderr('');

    const res = await executeJavaCode(code, stdin);
    setStdout(res.stdout);
    setStderr(res.stderr);
    setExecutionTimeMs(res.executionTimeMs);
    setEngineUsed(res.engineUsed);
    setIsRunning(false);
  };

  const handleSubmit = async () => {
    if (isRunning) return;
    setIsRunning(true);
    setActiveTab('testcases');
    setStdout('');
    setStderr('');

    const results: TestCaseResult[] = [];
    let allPassed = true;
    let totalTime = 0;

    for (const tc of question.testCases) {
      const res = await executeJavaCode(code, tc.input);
      totalTime += res.executionTimeMs;

      const normActual = (res.stdout || '').replace(/\r\n/g, '\n').trimEnd();
      const normExpected = (tc.expectedOutput || '').replace(/\r\n/g, '\n').trimEnd();
      const passed = normActual === normExpected && !res.stderr;

      if (!passed) allPassed = false;

      results.push({
        testCaseId: tc.id,
        input: tc.input,
        expectedOutput: tc.expectedOutput,
        actualOutput: res.stdout,
        passed,
        stderr: res.stderr,
      });
    }

    setTestCaseResults(results);
    setExecutionTimeMs(totalTime);
    setIsRunning(false);

    if (allPassed) {
      onMarkSolved(question.id);
    }
  };

  // Keyboard shortcuts: Ctrl+Enter = Run, Ctrl+Shift+Enter = Submit
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key === 'Enter') {
        e.preventDefault();
        handleSubmit();
      } else if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        e.preventDefault();
        handleRun();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [code, stdin, isRunning]);

  return (
    <div className="relative flex h-screen w-full flex-col overflow-hidden text-neutral-200">
      {/* Ambient background for refraction */}
      <div className="ambient-emerald-canvas">
        <div className="ambient-glow-orb-1" />
        <div className="ambient-glow-orb-2" />
      </div>

      <div className="relative z-10 flex h-full flex-col p-3 gap-3">
        {/* Top Header in Liquid Glass */}
        <LiquidGlass
          radius={12}
          depth={7}
          strength={28}
          backgroundColor="rgba(12, 16, 20, 0.65)"
          className="h-14 shrink-0 px-4"
          contentClassName="flex h-full items-center justify-between"
        >
          <div className="flex items-center gap-3">
            <LiquidButton
              variant="secondary"
              radius={7}
              depth={4}
              onClick={onBack}
              className="py-1 px-2.5"
            >
              <ArrowLeft size={14} />
              <span>Back</span>
            </LiquidButton>
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs font-semibold text-neutral-400">
                #{question.id}
              </span>
              <span className="text-sm font-semibold text-white truncate max-w-xs md:max-w-md">
                {question.title}
              </span>
              {isSolved && (
                <span className="rounded-full border border-emerald-500/40 bg-emerald-500/20 px-2 py-0.5 text-[10px] font-semibold text-[#22c55e] shadow-[0_0_8px_rgba(34,197,94,0.4)]">
                  Solved
                </span>
              )}
            </div>
          </div>

          {/* Action Buttons in Liquid Glass */}
          <div className="flex items-center gap-2">
            <LiquidButton
              variant={showStdin ? 'primary' : 'ghost'}
              radius={7}
              depth={4}
              onClick={() => setShowStdin(!showStdin)}
              title="Toggle Custom Stdin"
            >
              <Terminal size={13} />
              <span className="hidden sm:inline">Custom Stdin</span>
            </LiquidButton>

            <LiquidButton
              variant="secondary"
              radius={7}
              depth={4}
              onClick={() => setIsSolutionOpen(true)}
            >
              <Eye size={13} />
              <span className="hidden sm:inline">View Solution</span>
            </LiquidButton>

            <LiquidButton
              variant="ghost"
              radius={7}
              depth={4}
              onClick={handleReset}
              title="Reset code"
            >
              <RotateCcw size={13} />
              <span className="hidden md:inline">Reset</span>
            </LiquidButton>

            <LiquidButton
              variant="secondary"
              radius={7}
              depth={5}
              onClick={handleRun}
              disabled={isRunning}
              title="Ctrl+Enter"
            >
              <Play size={13} />
              <span>Run</span>
            </LiquidButton>

            <LiquidButton
              variant="primary"
              radius={7}
              depth={6}
              onClick={handleSubmit}
              disabled={isRunning}
              title="Ctrl+Shift+Enter"
              className="font-bold shadow-[0_0_14px_rgba(34,197,94,0.4)]"
            >
              <Send size={13} />
              <span>Submit</span>
            </LiquidButton>
          </div>
        </LiquidGlass>

        {/* Main Content Split in Liquid Glass */}
        <div className="flex flex-1 gap-3 overflow-hidden flex-col md:flex-row min-h-0">
          {/* Left Pane: Question Description */}
          <LiquidGlass
            radius={14}
            depth={8}
            strength={30}
            backgroundColor="rgba(12, 16, 20, 0.60)"
            className="w-full md:w-5/12 p-4 text-xs leading-relaxed text-neutral-300 min-h-0"
            contentClassName="h-full overflow-y-auto pr-2"
          >
            <div className="mb-3 flex items-center gap-2">
              <span className="rounded-lg border border-white/10 bg-black/40 px-2.5 py-0.5 text-[11px] font-medium text-neutral-300">
                {question.topic}
              </span>
              <span
                className={`rounded-lg border border-white/10 bg-black/40 px-2.5 py-0.5 text-[11px] font-semibold ${
                  question.difficulty === 'Easy'
                    ? 'text-[#22c55e]'
                    : question.difficulty === 'Medium'
                    ? 'text-yellow-400'
                    : 'text-red-400'
                }`}
              >
                {question.difficulty}
              </span>
            </div>

            <h1 className="mb-4 text-base font-bold text-white">{question.title}</h1>

            <div className="space-y-4">
              <div>
                <h2 className="mb-1 text-[11px] font-bold uppercase tracking-wider text-neutral-400">
                  Description
                </h2>
                <div className="whitespace-pre-line text-neutral-200 leading-relaxed">
                  {question.description}
                </div>
              </div>

              {question.testCases.length > 0 && (
                <div>
                  <h2 className="mb-2 text-[11px] font-bold uppercase tracking-wider text-neutral-400">
                    Sample Test Cases
                  </h2>
                  <div className="space-y-2">
                    {question.testCases.slice(0, 2).map((tc, idx) => (
                      <div
                        key={tc.id}
                        className="rounded-lg border border-white/10 bg-black/40 p-2.5 font-mono text-[11px] backdrop-blur-md"
                      >
                        <div className="mb-1 font-semibold text-neutral-400">
                          Sample #{idx + 1}
                        </div>
                        {tc.input && (
                          <div className="mb-1.5">
                            <span className="text-[10px] text-neutral-500 uppercase">
                              Input:
                            </span>
                            <pre className="mt-0.5 text-neutral-200">{tc.input}</pre>
                          </div>
                        )}
                        <div>
                          <span className="text-[10px] text-neutral-500 uppercase">
                            Expected Output:
                          </span>
                          <pre className="mt-0.5 text-[#22c55e] font-semibold">{tc.expectedOutput}</pre>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </LiquidGlass>

          {/* Right Pane: Editor + Output Panel */}
          <div className="flex w-full md:w-7/12 flex-1 flex-col gap-3 overflow-hidden min-h-0">
            {/* Optional Stdin Drawer in Liquid Glass */}
            {showStdin && (
              <LiquidGlass
                radius={10}
                depth={5}
                backgroundColor="rgba(14, 18, 22, 0.70)"
                className="p-3 shrink-0"
              >
                <label className="mb-1 block font-mono text-[11px] text-neutral-300 font-semibold">
                  Standard Input (stdin):
                </label>
                <textarea
                  value={stdin}
                  onChange={(e) => setStdin(e.target.value)}
                  placeholder="Enter input to be read by Scanner / System.in..."
                  className="h-16 w-full rounded-lg border border-white/10 bg-black/50 p-2 font-mono text-xs text-neutral-100 outline-none focus:border-[#22c55e]/50"
                />
              </LiquidGlass>
            )}

            {/* Monaco Code Editor in Liquid Glass Frame */}
            <LiquidGlass
              radius={14}
              depth={8}
              strength={32}
              backgroundColor="rgba(12, 15, 18, 0.75)"
              className="flex-1 p-1.5 min-h-0"
              contentClassName="h-full w-full"
            >
              <div className="h-full w-full rounded-xl overflow-hidden border border-white/10">
                <Editor
                  height="100%"
                  language="java"
                  theme="vs-dark"
                  value={code}
                  onChange={handleCodeChange}
                  options={{
                    fontSize: 13,
                    fontFamily: 'JetBrains Mono, Menlo, Monaco, Consolas, monospace',
                    tabSize: 4,
                    minimap: { enabled: false },
                    lineNumbers: 'on',
                    glyphMargin: false,
                    folding: true,
                    lineDecorationsWidth: 6,
                    lineNumbersMinChars: 3,
                    automaticLayout: true,
                    autoClosingBrackets: 'always',
                    autoClosingQuotes: 'always',
                    formatOnPaste: true,
                    formatOnType: true,
                    scrollBeyondLastLine: false,
                    renderLineHighlight: 'line',
                    quickSuggestions: true,
                  }}
                />
              </div>
            </LiquidGlass>

            {/* Output / Result Panel in Liquid Glass */}
            <div className="h-56 shrink-0 min-h-0">
              <OutputPanel
                activeTab={activeTab}
                setActiveTab={setActiveTab}
                stdout={stdout}
                stderr={stderr}
                testCaseResults={testCaseResults}
                isRunning={isRunning}
                engineUsed={engineUsed}
                executionTimeMs={executionTimeMs}
              />
            </div>
          </div>
        </div>
      </div>

      {/* View Solution Modal */}
      <SolutionModal
        isOpen={isSolutionOpen}
        onClose={() => setIsSolutionOpen(false)}
        solutionCode={question.solutionCode}
        explanation={question.explanation}
        onCopyToEditor={(solution) => {
          setCode(solution);
          localStorage.setItem(storageKey, solution);
        }}
      />
    </div>
  );
};
