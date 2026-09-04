import React, { useState } from 'react';
import {
  BookOpen,
  Sparkles,
  CheckCircle2,
  Lock,
  ArrowRight,
  GraduationCap,
  Calculator,
  FileCode2,
  FlaskConical,
  HelpCircle,
  Clock,
  ChevronRight,
  Zap,
} from 'lucide-react';
import { COURSES_DATA } from '../data/physicsData';
import { Course, Chapter, TopicNode, UserProfile } from '../types';

interface LearnCoursesViewProps {
  user: UserProfile;
  onAskAI: (query: string) => void;
  onNavigate: (view: string, extraData?: any) => void;
}

export const LearnCoursesView: React.FC<LearnCoursesViewProps> = ({
  user,
  onAskAI,
  onNavigate,
}) => {
  const [selectedCourse, setSelectedCourse] = useState<Course>(COURSES_DATA[0]);
  const [selectedChapter, setSelectedChapter] = useState<Chapter>(COURSES_DATA[0].chapters[0]);
  const [selectedTopic, setSelectedTopic] = useState<TopicNode>(COURSES_DATA[0].chapters[0].nodes[0]);

  return (
    <div className="max-w-6xl mx-auto space-y-6 animate-in fade-in">
      {/* Header */}
      <div className="p-6 bg-slate-900 border border-slate-800 rounded-3xl shadow-xl flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-amber-500 to-orange-500 flex items-center justify-center font-bold text-slate-950 shadow-lg shadow-amber-500/20">
            <BookOpen className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-white">Comprehensive Physics Curriculum</h1>
            <p className="text-xs text-slate-400">
              Structured chapter notes, real-life examples, formulas, derivations, and Teacher-Approved lessons.
            </p>
          </div>
        </div>

        {/* Course Filter */}
        <div className="flex items-center gap-2">
          {COURSES_DATA.map((course) => (
            <button
              key={course.id}
              onClick={() => {
                setSelectedCourse(course);
                setSelectedChapter(course.chapters[0]);
                setSelectedTopic(course.chapters[0].nodes[0]);
              }}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition ${
                selectedCourse.id === course.id
                  ? 'bg-amber-500 text-slate-950 shadow'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              {course.title}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Side: Chapter & Topic Outline */}
        <div className="lg:col-span-4 space-y-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-5 shadow-xl space-y-3">
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Chapters in {selectedCourse.title}:
            </h2>

            {selectedCourse.chapters.map((ch, chIdx) => (
              <div key={ch.id} className="space-y-2">
                <button
                  onClick={() => {
                    setSelectedChapter(ch);
                    setSelectedTopic(ch.nodes[0]);
                  }}
                  className={`w-full text-left p-3 rounded-2xl border transition flex items-center justify-between ${
                    selectedChapter.id === ch.id
                      ? 'bg-amber-500/10 border-amber-500/60 text-amber-300 font-bold'
                      : 'bg-slate-950/60 border-slate-800 hover:border-slate-700 text-slate-300'
                  }`}
                >
                  <div>
                    <p className="text-[10px] text-slate-400 uppercase">Chapter {chIdx + 1}</p>
                    <p className="text-xs font-bold leading-tight">{ch.title}</p>
                  </div>
                  <ChevronRight className="w-4 h-4 text-slate-500 shrink-0" />
                </button>

                {/* Sub-topics */}
                {selectedChapter.id === ch.id && (
                  <div className="pl-4 space-y-1.5 border-l-2 border-amber-500/30 ml-2">
                    {ch.nodes.map((node) => (
                      <button
                        key={node.id}
                        onClick={() => setSelectedTopic(node)}
                        className={`w-full text-left px-3 py-2 rounded-xl text-xs flex items-center justify-between transition ${
                          selectedTopic.id === node.id
                            ? 'bg-amber-500 text-slate-950 font-bold shadow'
                            : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
                        }`}
                      >
                        <span className="line-clamp-1">{node.title}</span>
                        <span className="text-[10px] opacity-75">{node.difficulty}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Right Side: Topic Detailed Viewer */}
        <div className="lg:col-span-8 space-y-6">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xl space-y-6">
            {/* Topic Title & Tags */}
            <div className="border-b border-slate-800 pb-4 flex flex-wrap items-center justify-between gap-3">
              <div>
                <span className="text-[10px] uppercase font-bold text-amber-400">
                  {selectedChapter.title}
                </span>
                <h2 className="text-xl font-bold text-white mt-0.5">{selectedTopic.title}</h2>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs px-2.5 py-1 rounded-xl bg-slate-950 border border-slate-800 text-slate-300">
                  {selectedTopic.difficulty} Level
                </span>
                <span className="text-xs px-2.5 py-1 rounded-xl bg-emerald-500/10 text-emerald-300 border border-emerald-500/20 font-semibold">
                  Teacher-Approved
                </span>
              </div>
            </div>

            {/* Topic Content */}
            <div className="space-y-4 text-slate-300 text-xs sm:text-sm leading-relaxed">
              <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800">
                <p className="font-bold text-amber-300 text-xs mb-1">📖 Core Concept Note:</p>
                <p>{selectedTopic.description}</p>
              </div>

              {/* Real Life Application Callout */}
              <div className="bg-gradient-to-br from-indigo-950/40 via-slate-950 to-amber-950/20 p-5 rounded-2xl border border-slate-800 space-y-2">
                <p className="font-bold text-amber-400 text-xs uppercase tracking-wider flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4" />
                  <span>Mandatory Real-Life Connection:</span>
                </p>
                <p className="text-slate-300">{selectedTopic.realLifeExample}</p>
              </div>

              {/* Key Formula */}
              {selectedTopic.formula && (
                <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-2">
                  <p className="font-bold text-emerald-400 text-xs uppercase tracking-wider">
                    📐 Governing Mathematical Equation:
                  </p>
                  <p className="font-mono text-xs text-amber-300 bg-slate-900 p-2.5 rounded-xl border border-slate-800">
                    {selectedTopic.formula}
                  </p>
                </div>
              )}

              {/* Prerequisites & Subtopics */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-2">
                  <p className="text-[10px] font-bold text-indigo-400 uppercase">Prerequisites</p>
                  <ul className="list-disc list-inside space-y-1 text-xs text-slate-400">
                    {selectedTopic.prerequisites.map((p, i) => (
                      <li key={i}>{p}</li>
                    ))}
                  </ul>
                </div>

                <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-2">
                  <p className="text-[10px] font-bold text-amber-400 uppercase">Key Subtopics</p>
                  <ul className="list-disc list-inside space-y-1 text-xs text-slate-400">
                    {selectedTopic.subtopics.map((s, i) => (
                      <li key={i}>{s}</li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Quick Actions for this topic */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                <button
                  onClick={() => onAskAI(`Teach me ${selectedTopic.title} from zero in Hinglish with real life examples and numericals.`)}
                  className="p-3 rounded-2xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs flex items-center justify-center gap-2 shadow-md transition"
                >
                  <GraduationCap className="w-4 h-4" />
                  <span>Teach Me with AI</span>
                </button>

                <button
                  onClick={() => onNavigate('virtual-lab')}
                  className="p-3 rounded-2xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs border border-slate-700 flex items-center justify-center gap-2 transition"
                >
                  <FlaskConical className="w-4 h-4 text-amber-400" />
                  <span>Experiment in Lab</span>
                </button>

                <button
                  onClick={() => onNavigate('quizzes')}
                  className="p-3 rounded-2xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs border border-slate-700 flex items-center justify-center gap-2 transition"
                >
                  <HelpCircle className="w-4 h-4 text-indigo-400" />
                  <span>Take Topic Quiz</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
