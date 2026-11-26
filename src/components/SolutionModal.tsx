import React from 'react';
import { X, Copy, Check, Lightbulb } from 'lucide-react';
import { LiquidGlass } from './LiquidGlass';
import { LiquidButton } from './LiquidButton';

interface SolutionModalProps {
  isOpen: boolean;
  onClose: () => void;
  solutionCode: string;
  explanation: string;
  onCopyToEditor: (code: string) => void;
}

export const SolutionModal: React.FC<SolutionModalProps> = ({
  isOpen,
  onClose,
  solutionCode,
  explanation,
  onCopyToEditor,
}) => {
  const [confirmed, setConfirmed] = React.useState(false);
  const [copied, setCopied] = React.useState(false);

  React.useEffect(() => {
    if (!isOpen) {
      setConfirmed(false);
      setCopied(false);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleCopy = () => {
    onCopyToEditor(solutionCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-md p-4">
      <LiquidGlass
        radius={16}
        depth={10}
        strength={40}
        chromaticAberration={2}
        backgroundColor="rgba(14, 18, 24, 0.85)"
        className="w-full max-w-3xl border border-white/20 shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5 bg-black/30">
          <div className="flex items-center gap-2">
            <Lightbulb size={16} className="text-[#22c55e]" />
            <h2 className="text-sm font-semibold tracking-wide uppercase text-white">
              Reference Solution
            </h2>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-1.5 text-neutral-400 hover:bg-white/10 hover:text-white transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        {!confirmed ? (
          <div className="p-8 text-center space-y-4">
            <h3 className="text-base font-semibold text-white">
              Try solving it yourself first?
            </h3>
            <p className="mx-auto max-w-md text-xs text-neutral-400 leading-relaxed">
              Viewing the reference solution will reveal the complete Java implementation and beginner breakdown.
            </p>
            <div className="flex justify-center gap-3 pt-2">
              <LiquidButton
                variant="secondary"
                radius={8}
                onClick={onClose}
                className="px-4 py-2"
              >
                Keep Trying
              </LiquidButton>
              <LiquidButton
                variant="primary"
                radius={8}
                onClick={() => setConfirmed(true)}
                className="px-5 py-2 font-bold"
              >
                Show Anyway
              </LiquidButton>
            </div>
          </div>
        ) : (
          <div className="max-h-[75vh] overflow-y-auto p-5 space-y-4">
            <div className="rounded-xl border border-white/10 bg-black/40 p-4 text-xs leading-relaxed text-neutral-200 backdrop-blur-md">
              <div className="mb-1.5 font-bold uppercase tracking-wider text-[#22c55e] text-[11px]">
                Plain-English Explanation
              </div>
              <p className="leading-relaxed">{explanation}</p>
            </div>

            <div>
              <div className="mb-2 flex items-center justify-between">
                <span className="text-[11px] font-semibold text-neutral-400 uppercase tracking-wider">
                  Original Reference Code
                </span>
                <LiquidButton
                  variant="secondary"
                  radius={6}
                  onClick={handleCopy}
                  className="px-3 py-1"
                >
                  {copied ? <Check size={14} className="text-[#22c55e]" /> : <Copy size={14} />}
                  <span>{copied ? 'Copied to Editor' : 'Copy to Editor'}</span>
                </LiquidButton>
              </div>
              <pre className="overflow-x-auto rounded-xl border border-white/10 bg-black/60 p-4 font-mono text-xs text-emerald-300 backdrop-blur-md">
                <code>{solutionCode}</code>
              </pre>
            </div>
          </div>
        )}
      </LiquidGlass>
    </div>
  );
};
