import React, { useState } from 'react';
import {
  Calculator,
  Camera,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  Send,
  RotateCcw,
  BookOpen,
  Zap,
} from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { SAMPLE_NUMERICALS } from '../data/physicsData';
import { NumericalProblem, UserProfile } from '../types';

interface NumericalSolverViewProps {
  user: UserProfile;
}

export const NumericalSolverView: React.FC<NumericalSolverViewProps> = ({ user }) => {
  const [problemStatement, setProblemStatement] = useState('');
  const [givenInput, setGivenInput] = useState('');
  const [toFindInput, setToFindInput] = useState('');
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [solutionMarkdown, setSolutionMarkdown] = useState<string | null>(null);
  const [selectedSample, setSelectedSample] = useState<NumericalProblem | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const fileInputRef = React.useRef<HTMLInputElement>(null);

  const handleSolve = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!problemStatement.trim() && !selectedImage && !selectedSample) return;

    setIsLoading(true);
    try {
      const res = await fetch('/api/numerical', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          problemStatement: problemStatement || selectedSample?.statement,
          givenData: givenInput,
          toFind: toFindInput,
          studentProfile: user,
        }),
      });
      const data = await res.json();
      setSolutionMarkdown(data.solution);
    } catch (err) {
      console.error(err);
      setSolutionMarkdown('### ⚠️ Error solving numerical. Please check inputs and try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleLoadSample = (sample: NumericalProblem) => {
    setSelectedSample(sample);
    setProblemStatement(sample.statement);
    setGivenInput(JSON.stringify(sample.givenData, null, 2));
    setToFindInput(sample.toFind);
    setSolutionMarkdown(null);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setSelectedImage(event.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6 animate-in fade-in">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-6 bg-slate-900 border border-slate-800 rounded-3xl shadow-xl">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-amber-500 to-orange-500 flex items-center justify-center font-bold text-slate-950 shadow-lg shadow-amber-500/20">
            <Calculator className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-white">Dedicated Numerical Solver</h1>
            <p className="text-xs text-slate-400">
              Rigorous physics step-by-step calculations with SI unit conversion, dimensional checks & error prevention.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-300 border border-indigo-500/20">
            Target: {user.examTarget || 'JEE/NEET'}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Input Form & Samples */}
        <div className="lg:col-span-5 space-y-6">
          {/* Input Card */}
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-4">
            <h2 className="text-sm font-bold text-slate-200 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span>Enter Problem Statement</span>
            </h2>

            <form onSubmit={handleSolve} className="space-y-3">
              <div>
                <label className="block text-[11px] font-semibold text-slate-400 mb-1">
                  Question / Word Problem
                </label>
                <textarea
                  rows={4}
                  value={problemStatement}
                  onChange={(e) => setProblemStatement(e.target.value)}
                  placeholder="Paste or type any physics question... e.g., 'A coil of 200 turns and area 100 cm² in 0.5 T magnetic field drops to 0.1 T in 0.02 s. Find induced EMF.'"
                  className="w-full bg-slate-950 border border-slate-800 focus:border-amber-500 rounded-2xl p-3 text-xs text-slate-100 placeholder-slate-500 focus:outline-none transition resize-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-semibold text-slate-400 mb-1">
                    Given Values (Optional)
                  </label>
                  <input
                    type="text"
                    value={givenInput}
                    onChange={(e) => setGivenInput(e.target.value)}
                    placeholder="N=200, B=0.5T, t=0.02s"
                    className="w-full bg-slate-950 border border-slate-800 focus:border-amber-500 rounded-xl p-2.5 text-xs text-slate-100 placeholder-slate-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-400 mb-1">
                    To Find (Optional)
                  </label>
                  <input
                    type="text"
                    value={toFindInput}
                    onChange={(e) => setToFindInput(e.target.value)}
                    placeholder="Induced EMF (e)"
                    className="w-full bg-slate-950 border border-slate-800 focus:border-amber-500 rounded-xl p-2.5 text-xs text-slate-100 placeholder-slate-500 focus:outline-none"
                  />
                </div>
              </div>

              {/* Upload Image Option */}
              <div>
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleImageUpload}
                  accept="image/*"
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="w-full py-2 px-3 rounded-xl bg-slate-800/60 hover:bg-slate-800 border border-slate-700 text-xs text-slate-300 flex items-center justify-center gap-2 transition"
                >
                  <Camera className="w-4 h-4 text-amber-400" />
                  <span>{selectedImage ? 'Change Uploaded Photo' : 'Upload Handwritten / Textbook Image'}</span>
                </button>
              </div>

              {selectedImage && (
                <div className="relative rounded-xl overflow-hidden border border-amber-500/40">
                  <img src={selectedImage} alt="Uploaded" className="w-full max-h-40 object-cover" />
                </div>
              )}

              <button
                type="submit"
                disabled={isLoading || (!problemStatement.trim() && !selectedImage)}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 font-bold text-xs shadow-lg shadow-amber-500/20 flex items-center justify-center gap-2 disabled:opacity-50 transition"
              >
                {isLoading ? (
                  <>
                    <span className="w-3.5 h-3.5 rounded-full border-2 border-slate-950 border-t-transparent animate-spin" />
                    <span>Calculating Physics & Checking Units...</span>
                  </>
                ) : (
                  <>
                    <Zap className="w-4 h-4" />
                    <span>Solve Step-by-Step</span>
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Sample Bank */}
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-5 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
              ⚡ Try Curated Exam Numericals:
            </h3>
            {SAMPLE_NUMERICALS.map((sample) => (
              <div
                key={sample.id}
                onClick={() => handleLoadSample(sample)}
                className={`p-3 rounded-2xl border cursor-pointer transition ${
                  selectedSample?.id === sample.id
                    ? 'bg-amber-500/10 border-amber-500/50 text-amber-300'
                    : 'bg-slate-950/60 border-slate-800 hover:border-slate-700 text-slate-300'
                }`}
              >
                <div className="flex items-center justify-between text-[11px] mb-1">
                  <span className="font-bold text-white">{sample.topic}</span>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-slate-800 text-slate-400">
                    {sample.difficulty}
                  </span>
                </div>
                <p className="text-xs line-clamp-2 text-slate-400">{sample.statement}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Structured Solution Presentation */}
        <div className="lg:col-span-7">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl min-h-[500px]">
            {solutionMarkdown ? (
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                  <h2 className="text-base font-bold text-white flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                    <span>Structured Solution Breakdown</span>
                  </h2>
                  <button
                    onClick={() => {
                      setSolutionMarkdown(null);
                      setSelectedSample(null);
                    }}
                    className="text-xs text-slate-400 hover:text-white"
                  >
                    Clear Solution
                  </button>
                </div>

                <div className="prose prose-invert prose-sm max-w-none space-y-3 leading-relaxed">
                  <ReactMarkdown>{solutionMarkdown}</ReactMarkdown>
                </div>
              </div>
            ) : selectedSample ? (
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                  <div>
                    <span className="text-[10px] uppercase font-bold text-amber-400">
                      {selectedSample.chapter} • {selectedSample.difficulty}
                    </span>
                    <h2 className="text-base font-bold text-white">{selectedSample.title}</h2>
                  </div>
                  <button
                    onClick={() => handleSolve()}
                    className="px-3 py-1.5 rounded-xl bg-amber-500 text-slate-950 text-xs font-bold shadow hover:bg-amber-400 transition"
                  >
                    AI Deep Solve
                  </button>
                </div>

                {/* Structured Pre-calculated cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
                    <p className="font-bold text-amber-400 mb-1">📋 Given Parameters:</p>
                    {Object.entries(selectedSample.givenData).map(([k, v]) => (
                      <p key={k} className="text-slate-300">
                        <strong>{k}:</strong> {v}
                      </p>
                    ))}
                  </div>

                  <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
                    <p className="font-bold text-indigo-400 mb-1">🎯 Target to Find:</p>
                    <p className="text-slate-200">{selectedSample.toFind}</p>
                    <p className="font-bold text-emerald-400 mt-2 mb-1">📐 Governing Formula:</p>
                    <p className="font-mono text-[11px] text-emerald-300 bg-slate-900 p-1.5 rounded">
                      {selectedSample.standardFormula}
                    </p>
                  </div>
                </div>

                <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2 text-xs">
                  <p className="font-bold text-amber-300">🔢 Step-by-Step Arithmetic:</p>
                  <ol className="list-decimal list-inside space-y-1 text-slate-300">
                    {selectedSample.stepByStepCalculations.map((step, idx) => (
                      <li key={idx}>{step}</li>
                    ))}
                  </ol>
                </div>

                <div className="p-4 rounded-xl bg-gradient-to-r from-emerald-950/40 to-slate-950 border border-emerald-500/40 flex items-center justify-between">
                  <div>
                    <p className="text-[10px] uppercase font-bold text-emerald-400">Final Computed Answer:</p>
                    <p className="text-base font-extrabold text-white">{selectedSample.finalAnswer}</p>
                  </div>
                  <span className="text-xs px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 font-bold">
                    Unit: {selectedSample.unit}
                  </span>
                </div>

                <div className="bg-slate-950/70 p-3 rounded-xl border border-slate-800 text-xs">
                  <p className="font-bold text-indigo-300 mb-1">🔬 Real-Life Engineering Connection:</p>
                  <p className="text-slate-400">{selectedSample.realLifeContext}</p>
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center h-full min-h-[400px] text-center text-slate-500 space-y-3">
                <Calculator className="w-12 h-12 text-slate-700" />
                <div>
                  <h3 className="text-sm font-bold text-slate-300">No Numerical Active</h3>
                  <p className="text-xs text-slate-500 max-w-sm mt-1">
                    Enter a word problem on the left, upload a photo, or select a sample question from the bank to see full step-by-step arithmetic.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
