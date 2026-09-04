import React, { useState } from 'react';
import {
  FileCode2,
  Sparkles,
  CheckCircle2,
  BookOpen,
  ArrowRight,
  HelpCircle,
  Zap,
  RotateCcw,
  GraduationCap,
  Lightbulb,
} from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { DERIVATIONS_DATA } from '../data/physicsData';
import { DerivationItem, UserProfile } from '../types';

interface DerivationAssistantViewProps {
  user: UserProfile;
  onAskAI: (query: string) => void;
}

export const DerivationAssistantView: React.FC<DerivationAssistantViewProps> = ({
  user,
  onAskAI,
}) => {
  const [selectedDerivation, setSelectedDerivation] = useState<DerivationItem>(DERIVATIONS_DATA[0]);
  const [formatMode, setFormatMode] = useState<'Standard' | 'Simple' | 'Exam-Board'>('Exam-Board');
  const [customDerivationQuery, setCustomDerivationQuery] = useState('');
  const [aiDerivationResult, setAiDerivationResult] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleCustomDerivation = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!customDerivationQuery.trim()) return;

    setIsLoading(true);
    try {
      const res = await fetch('/api/derivation', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          topic: customDerivationQuery,
          examTarget: user.examTarget || 'CBSE Board & JEE Main',
          format: formatMode,
          studentProfile: user,
        }),
      });
      const data = await res.json();
      setAiDerivationResult(data.derivation);
    } catch (err) {
      console.error(err);
      setAiDerivationResult('### ⚠️ Error generating derivation. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6 animate-in fade-in">
      {/* Header */}
      <div className="p-6 bg-slate-900 border border-slate-800 rounded-3xl shadow-xl flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-amber-500 to-orange-500 flex items-center justify-center font-bold text-slate-950 shadow-lg shadow-amber-500/20">
            <FileCode2 className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-white">Mathematical Derivation Assistant</h1>
            <p className="text-xs text-slate-400">
              Rigorous step-by-step calculus derivations with physical assumptions, diagram notes, and exam answer layouts.
            </p>
          </div>
        </div>

        {/* Presentation Format Switcher */}
        <div className="flex items-center gap-1.5 bg-slate-950 p-1 rounded-2xl border border-slate-800 text-xs">
          <span className="text-[10px] text-slate-400 font-bold px-2 hidden sm:inline">Format:</span>
          {(['Exam-Board', 'Standard', 'Simple'] as const).map((fmt) => (
            <button
              key={fmt}
              onClick={() => setFormatMode(fmt)}
              className={`px-3 py-1.5 rounded-xl font-bold transition ${
                formatMode === fmt
                  ? 'bg-amber-500 text-slate-950 shadow'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {fmt}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Derivation Library & Custom Request */}
        <div className="lg:col-span-5 space-y-6">
          {/* Custom Query Card */}
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-4">
            <h2 className="text-sm font-bold text-slate-200 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span>Ask for Any Physics Derivation</span>
            </h2>

            <form onSubmit={handleCustomDerivation} className="space-y-3">
              <input
                type="text"
                value={customDerivationQuery}
                onChange={(e) => setCustomDerivationQuery(e.target.value)}
                placeholder="e.g. Lens Maker Formula, Motional EMF, or Time Period of Pendulum"
                className="w-full bg-slate-950 border border-slate-800 focus:border-amber-500 rounded-2xl p-3 text-xs text-slate-100 placeholder-slate-500 focus:outline-none transition"
              />

              <button
                type="submit"
                disabled={isLoading || !customDerivationQuery.trim()}
                className="w-full py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 font-bold text-xs shadow-md shadow-amber-500/20 flex items-center justify-center gap-2 disabled:opacity-50 transition"
              >
                {isLoading ? (
                  <>
                    <span className="w-3 h-3 rounded-full border-2 border-slate-950 border-t-transparent animate-spin" />
                    <span>Deriving step-by-step...</span>
                  </>
                ) : (
                  <>
                    <Zap className="w-4 h-4" />
                    <span>Generate Complete Derivation</span>
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Curated Derivation Bank */}
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-5 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
              📚 High-Frequency Exam Derivations:
            </h3>
            {DERIVATIONS_DATA.map((deriv) => (
              <div
                key={deriv.id}
                onClick={() => {
                  setSelectedDerivation(deriv);
                  setAiDerivationResult(null);
                }}
                className={`p-3.5 rounded-2xl border cursor-pointer transition ${
                  selectedDerivation.id === deriv.id && !aiDerivationResult
                    ? 'bg-amber-500/10 border-amber-500/60 text-amber-300'
                    : 'bg-slate-950/60 border-slate-800 hover:border-slate-700 text-slate-300'
                }`}
              >
                <div className="flex items-center justify-between text-[10px] uppercase font-bold text-slate-400 mb-1">
                  <span>{deriv.chapter}</span>
                  <span className="text-amber-400 font-bold">5 Marks Board</span>
                </div>
                <h4 className="font-bold text-sm text-white">{deriv.title}</h4>
                <p className="font-mono text-xs text-emerald-300 mt-1 bg-slate-900/80 p-1.5 rounded-lg border border-slate-800/80 truncate">
                  {deriv.finalEquation}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Mathematical Presentation */}
        <div className="lg:col-span-7">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xl min-h-[500px] space-y-6">
            {aiDerivationResult ? (
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                  <h2 className="text-base font-bold text-white flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                    <span>AI Generated Derivation</span>
                  </h2>
                  <button
                    onClick={() => setAiDerivationResult(null)}
                    className="text-xs text-slate-400 hover:text-white"
                  >
                    View Standard Bank
                  </button>
                </div>

                <div className="prose prose-invert prose-sm max-w-none space-y-3 leading-relaxed">
                  <ReactMarkdown>{aiDerivationResult}</ReactMarkdown>
                </div>
              </div>
            ) : (
              <div className="space-y-6">
                {/* Derivation Title & Meta */}
                <div className="border-b border-slate-800 pb-4">
                  <span className="text-[10px] uppercase font-bold text-amber-400">
                    {selectedDerivation.chapter} • High Frequency Derivation
                  </span>
                  <h2 className="text-xl font-bold text-white mt-0.5">{selectedDerivation.title}</h2>
                  <p className="text-xs text-slate-400 mt-1">{selectedDerivation.concept}</p>
                </div>

                {/* Physical Assumptions Box */}
                <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-2">
                  <h3 className="text-xs font-bold text-indigo-300 uppercase tracking-wider flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Initial Assumptions & Starting Equation:</span>
                  </h3>
                  <div className="font-mono text-xs text-amber-300 bg-slate-900 p-2 rounded-xl border border-slate-800">
                    Starting Point: {selectedDerivation.startingEquation}
                  </div>
                  <ul className="list-disc list-inside space-y-1 text-xs text-slate-300">
                    {selectedDerivation.assumptions.map((asm, idx) => (
                      <li key={idx}>{asm}</li>
                    ))}
                  </ul>
                </div>

                {/* Step-by-Step Proof Blocks */}
                <div className="space-y-4">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Logical Mathematical Progression:
                  </h3>

                  {selectedDerivation.stepByStepDerivation.map((st) => (
                    <div
                      key={st.stepNumber}
                      className="bg-slate-950/80 p-4 rounded-2xl border border-slate-800 space-y-2 group hover:border-slate-700 transition"
                    >
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-bold text-amber-400 flex items-center gap-2">
                          <span className="w-5 h-5 rounded-full bg-amber-500/20 text-amber-300 flex items-center justify-center text-[10px] font-extrabold">
                            {st.stepNumber}
                          </span>
                          <span>{st.explanation}</span>
                        </span>
                      </div>

                      <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800/80 font-mono text-xs text-emerald-300 overflow-x-auto">
                        {st.equation}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Final Result Box */}
                <div className="p-5 rounded-2xl bg-gradient-to-r from-amber-500/10 via-orange-500/10 to-indigo-500/10 border border-amber-500/40 space-y-2">
                  <span className="text-[10px] uppercase font-bold text-amber-400">
                    Final Derived Equation:
                  </span>
                  <div className="font-mono text-base font-extrabold text-white bg-slate-950 p-3 rounded-xl border border-amber-500/30">
                    {selectedDerivation.finalEquation}
                  </div>
                  <p className="text-xs text-slate-300 pt-1">
                    <strong>Physical Meaning:</strong> {selectedDerivation.physicalMeaning}
                  </p>
                </div>

                {/* Exam Tips & Limitations */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-1">
                    <span className="font-bold text-amber-400 flex items-center gap-1.5">
                      <Lightbulb className="w-3.5 h-3.5" />
                      Exam Presentation Tips:
                    </span>
                    <p className="text-slate-400">{selectedDerivation.examTips}</p>
                  </div>

                  <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-1">
                    <span className="font-bold text-indigo-400">Conditions & Limitations:</span>
                    <ul className="list-disc list-inside text-slate-400 space-y-0.5 text-[11px]">
                      {selectedDerivation.conditionsAndLimitations.map((c, i) => (
                        <li key={i}>{c}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Follow-up Button */}
                <button
                  onClick={() =>
                    onAskAI(
                      `Please explain Step 2 of ${selectedDerivation.title} in simpler intuitive Hinglish with a real-life analogy.`
                    )
                  }
                  className="w-full py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold border border-slate-700 transition flex items-center justify-center gap-2"
                >
                  <span>Ask Manju Mam to Explain Any Step in Detail</span>
                  <ArrowRight className="w-4 h-4 text-amber-400" />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
