import React, { useState } from 'react';
import {
  Telescope,
  Sparkles,
  Rocket,
  Atom,
  ArrowRight,
  Zap,
  Globe,
  Radio,
  ExternalLink,
  BookOpen,
} from 'lucide-react';
import { RESEARCH_ARTICLES } from '../data/physicsData';
import { ResearchArticle, UserProfile } from '../types';

interface ResearchSpaceViewProps {
  user: UserProfile;
  onAskAI: (query: string) => void;
}

export const ResearchSpaceView: React.FC<ResearchSpaceViewProps> = ({ user, onAskAI }) => {
  const [selectedArticle, setSelectedArticle] = useState<ResearchArticle>(RESEARCH_ARTICLES[0]);

  return (
    <div className="max-w-6xl mx-auto space-y-6 animate-in fade-in">
      {/* Hero Header */}
      <div className="relative overflow-hidden p-6 sm:p-8 bg-gradient-to-br from-indigo-950 via-slate-900 to-purple-950 border border-slate-800 rounded-3xl shadow-2xl">
        <div className="absolute top-0 right-0 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-indigo-500 via-purple-500 to-amber-400 flex items-center justify-center font-bold text-white shadow-xl shadow-indigo-500/20">
              <Telescope className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
                  From Classroom to Space
                </h1>
                <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30">
                  Frontier Physics
                </span>
              </div>
              <p className="text-xs text-slate-300 mt-1">
                Connecting textbook Class 11/12 Physics concepts to ISRO, CERN, NASA, LIGO, and Quantum Tech.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold px-3 py-1 rounded-full bg-slate-900/80 border border-slate-700 text-slate-300">
              🇮🇳 ISRO • 🇪🇺 CERN • 🇺🇸 LIGO / NASA
            </span>
          </div>
        </div>
      </div>

      {/* Grid of Frontier Projects */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Side Topic Selector */}
        <div className="lg:col-span-5 space-y-3">
          <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400">
            Active Global Physics Frontiers:
          </h2>

          {RESEARCH_ARTICLES.map((art) => {
            const isSelected = selectedArticle.id === art.id;
            return (
              <div
                key={art.id}
                onClick={() => setSelectedArticle(art)}
                className={`p-4 rounded-2xl border cursor-pointer transition-all space-y-2 ${
                  isSelected
                    ? 'bg-gradient-to-r from-indigo-950/80 to-slate-900 border-amber-500/80 shadow-lg shadow-amber-500/10'
                    : 'bg-slate-900/70 border-slate-800 hover:border-slate-700 hover:bg-slate-800/40'
                }`}
              >
                <div className="flex items-center justify-between text-[10px] uppercase font-bold text-slate-400">
                  <span className="text-amber-400 font-bold">{art.agency}</span>
                  <span className="text-indigo-300">{art.field}</span>
                </div>
                <h3 className="font-bold text-sm text-white">{art.title}</h3>
                <p className="text-xs text-slate-400 line-clamp-2">{art.summary}</p>
                <div className="pt-1 flex items-center justify-between text-[10px] text-slate-500 border-t border-slate-800/60">
                  <span>{art.curriculumConnection}</span>
                  <span className="text-amber-400 font-bold">Explore →</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Right Side Topic Deep Dive */}
        <div className="lg:col-span-7">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xl space-y-6">
            <div className="border-b border-slate-800 pb-4">
              <div className="flex items-center justify-between text-[10px] uppercase font-bold text-amber-400 mb-1">
                <span>{selectedArticle.agency} • {selectedArticle.field}</span>
                <span>Space & Modern Physics</span>
              </div>
              <h2 className="text-xl font-extrabold text-white">{selectedArticle.title}</h2>
              <p className="text-xs text-slate-300 mt-2 leading-relaxed">{selectedArticle.summary}</p>
            </div>

            {/* Bridge: Curriculum Connection & Core Principles */}
            <div className="space-y-4">
              {/* Textbook Curriculum Connection */}
              <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-2">
                <span className="text-[10px] uppercase font-bold text-indigo-400 flex items-center gap-1.5">
                  <BookOpen className="w-3.5 h-3.5" />
                  What You Study in School Curriculum:
                </span>
                <p className="text-xs font-bold text-white">{selectedArticle.curriculumConnection}</p>
                <ul className="list-disc list-inside text-xs text-slate-400 space-y-1 pt-1">
                  {selectedArticle.corePhysicsPrinciples.map((p, i) => (
                    <li key={i}>{p}</li>
                  ))}
                </ul>
              </div>

              {/* Frontier Reality vs Textbook */}
              <div className="bg-gradient-to-br from-amber-500/10 to-indigo-950/40 p-4 rounded-2xl border border-amber-500/30 space-y-2">
                <span className="text-[10px] uppercase font-bold text-amber-400 flex items-center gap-1.5">
                  <Rocket className="w-3.5 h-3.5" />
                  Frontier Reality vs. High School Textbook:
                </span>
                <p className="text-xs text-slate-200 leading-relaxed">
                  {selectedArticle.distinctionFromTextbook}
                </p>
              </div>
            </div>

            {/* Ask AI to Bridge the Gap */}
            <button
              onClick={() =>
                onAskAI(
                  `Explain the connection between Class 11/12 Physics and ${selectedArticle.title} (${selectedArticle.agency}) in detail with physical intuition.`
                )
              }
              className="w-full py-3 rounded-2xl bg-gradient-to-r from-indigo-600 via-purple-600 to-amber-500 hover:opacity-90 text-white font-bold text-xs shadow-lg transition flex items-center justify-center gap-2"
            >
              <Zap className="w-4 h-4" />
              <span>Ask Manju Mam to Explain {selectedArticle.title}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
