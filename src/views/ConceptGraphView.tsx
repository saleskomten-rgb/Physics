import React, { useState } from 'react';
import {
  GitFork,
  Sparkles,
  ArrowRight,
  BookOpen,
  Zap,
  CheckCircle2,
  Lock,
  ChevronRight,
  Info,
  Layers,
} from 'lucide-react';
import { COURSES_DATA } from '../data/physicsData';
import { TopicNode, Chapter } from '../types';

interface ConceptGraphViewProps {
  onAskAI: (query: string) => void;
  onNavigate: (view: string) => void;
}

export const ConceptGraphView: React.FC<ConceptGraphViewProps> = ({ onAskAI, onNavigate }) => {
  // Extract all topic nodes
  const allNodes: (TopicNode & { chapterTitle: string })[] = COURSES_DATA.flatMap((course) =>
    course.chapters.flatMap((chap) =>
      chap.nodes.map((node) => ({
        ...node,
        chapterTitle: chap.title,
      }))
    )
  );

  const [selectedNode, setSelectedNode] = useState<(TopicNode & { chapterTitle: string })>(
    allNodes[1] || allNodes[0]
  );
  const [selectedChapterFilter, setSelectedChapterFilter] = useState<string>('All');

  const chaptersList = ['All', ...Array.from(new Set(allNodes.map((n) => n.chapterTitle)))];

  const filteredNodes =
    selectedChapterFilter === 'All'
      ? allNodes
      : allNodes.filter((n) => n.chapterTitle === selectedChapterFilter);

  return (
    <div className="max-w-6xl mx-auto space-y-6 animate-in fade-in">
      {/* Header */}
      <div className="p-6 bg-slate-900 border border-slate-800 rounded-3xl shadow-xl flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-indigo-500 via-purple-500 to-amber-500 flex items-center justify-center font-bold text-white shadow-lg shadow-indigo-500/20">
            <GitFork className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-white">Interactive Physics Concept Graph</h1>
            <p className="text-xs text-slate-400">
              Visual knowledge tree linking foundational prerequisites to advanced derivations and space applications.
            </p>
          </div>
        </div>

        {/* Chapter Filter */}
        <div className="flex flex-wrap items-center gap-1.5 bg-slate-950 p-1.5 rounded-2xl border border-slate-800 text-xs">
          {chaptersList.map((chap) => (
            <button
              key={chap}
              onClick={() => setSelectedChapterFilter(chap)}
              className={`px-3 py-1.5 rounded-xl font-bold transition text-xs ${
                selectedChapterFilter === chap
                  ? 'bg-amber-500 text-slate-950 shadow'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {chap}
            </button>
          ))}
        </div>
      </div>

      {/* Main Concept Graph & Node Inspection Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Interactive Tree Cards */}
        <div className="lg:col-span-7 space-y-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-2">
                <Layers className="w-4 h-4 text-amber-400" />
                <span>Concept Nodes ({filteredNodes.length})</span>
              </span>
              <span className="text-[10px] text-slate-500">Click any node to explore dependencies</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[520px] overflow-y-auto pr-1">
              {filteredNodes.map((node) => {
                const isSelected = selectedNode.id === node.id;
                return (
                  <div
                    key={node.id}
                    onClick={() => setSelectedNode(node)}
                    className={`p-4 rounded-2xl border cursor-pointer transition-all space-y-2 ${
                      isSelected
                        ? 'bg-gradient-to-br from-amber-500/20 via-indigo-950/40 to-slate-900 border-amber-500/80 shadow-lg shadow-amber-500/10'
                        : 'bg-slate-950/60 border-slate-800 hover:border-slate-700 hover:bg-slate-800/40'
                    }`}
                  >
                    <div className="flex items-center justify-between text-[10px] uppercase font-bold text-slate-400">
                      <span className="text-amber-400 truncate max-w-[140px]">{node.chapterTitle}</span>
                      <span
                        className={`px-2 py-0.5 rounded-full ${
                          node.difficulty === 'Easy'
                            ? 'bg-emerald-500/20 text-emerald-300'
                            : node.difficulty === 'Medium'
                            ? 'bg-amber-500/20 text-amber-300'
                            : 'bg-purple-500/20 text-purple-300'
                        }`}
                      >
                        {node.difficulty}
                      </span>
                    </div>

                    <h3 className="font-bold text-xs text-white line-clamp-1">{node.title}</h3>
                    <p className="text-[11px] text-slate-400 line-clamp-2">{node.description}</p>

                    <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between text-[10px] text-slate-400">
                      <span>{node.prerequisites.length} Prerequisites</span>
                      <span className="text-amber-400 font-bold">Inspect →</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Deep Dive Inspector */}
        <div className="lg:col-span-5">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xl space-y-5">
            <div className="border-b border-slate-800 pb-3">
              <div className="flex items-center justify-between text-[10px] uppercase font-bold text-amber-400 mb-1">
                <span>{selectedNode.chapterTitle}</span>
                <span className="text-purple-400">{selectedNode.difficulty} Level</span>
              </div>
              <h2 className="text-lg font-bold text-white">{selectedNode.title}</h2>
              <p className="text-xs text-slate-300 mt-2 leading-relaxed">{selectedNode.description}</p>
            </div>

            {/* Formula Block */}
            {selectedNode.formula && (
              <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-1">
                <span className="text-[10px] uppercase font-bold text-amber-400">Governing Equation:</span>
                <p className="font-mono text-xs text-emerald-300 font-bold">{selectedNode.formula}</p>
              </div>
            )}

            {/* Prerequisites Roadmap */}
            <div className="space-y-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                <Zap className="w-3.5 h-3.5 text-amber-400" />
                <span>Foundational Prerequisites:</span>
              </h3>
              <div className="space-y-1.5">
                {selectedNode.prerequisites.map((prereq, idx) => (
                  <div
                    key={idx}
                    className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-300 flex items-center justify-between"
                  >
                    <span>{prereq}</span>
                    <button
                      onClick={() => onAskAI(`Revise the prerequisite concept: ${prereq} for understanding ${selectedNode.title}`)}
                      className="text-[10px] text-amber-400 hover:text-amber-300 font-bold"
                    >
                      Revise
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Real Life Application */}
            <div className="bg-indigo-950/30 border border-indigo-900/40 p-4 rounded-2xl space-y-1.5">
              <span className="text-[10px] uppercase font-bold text-indigo-300 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                Real-World Engineering Application:
              </span>
              <p className="text-xs text-slate-300 leading-relaxed">{selectedNode.realLifeExample}</p>
            </div>

            {/* Ask AI Action */}
            <button
              onClick={() => onAskAI(`Teach me ${selectedNode.title} with full conceptual intuition, derivations, and numericals.`)}
              className="w-full py-3 rounded-2xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 font-bold text-xs shadow-lg transition flex items-center justify-center gap-2"
            >
              <Sparkles className="w-4 h-4" />
              <span>Teach Me {selectedNode.title} with AI</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
