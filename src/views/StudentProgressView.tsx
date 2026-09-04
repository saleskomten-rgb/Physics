import React from 'react';
import {
  TrendingUp,
  Flame,
  Clock,
  CheckCircle2,
  AlertTriangle,
  Calculator,
  HelpCircle,
  Sparkles,
  ArrowRight,
  BookOpen,
  Zap,
} from 'lucide-react';
import { StudentLearningState, UserProfile } from '../types';

interface StudentProgressViewProps {
  user: UserProfile;
  learningState: StudentLearningState;
  onAskAI: (query: string) => void;
  onNavigate: (view: string) => void;
}

export const StudentProgressView: React.FC<StudentProgressViewProps> = ({
  user,
  learningState,
  onAskAI,
  onNavigate,
}) => {
  const chaptersProgress = [
    { name: 'Electromagnetic Induction', mastery: 72, questionsSolved: 18, accuracy: 82, status: 'In Progress' },
    { name: 'Electric Charges & Fields', mastery: 88, questionsSolved: 24, accuracy: 89, status: 'Mastered' },
    { name: 'Electrostatic Potential & Capacitance', mastery: 62, questionsSolved: 14, accuracy: 62, status: 'Needs Revision' },
    { name: 'Current Electricity', mastery: 80, questionsSolved: 20, accuracy: 85, status: 'Mastered' },
    { name: 'Ray Optics & Optical Instruments', mastery: 65, questionsSolved: 12, accuracy: 68, status: 'In Progress' },
    { name: 'Dual Nature of Radiation & Matter', mastery: 45, questionsSolved: 6, accuracy: 50, status: 'Beginner' },
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-6 animate-in fade-in">
      {/* Header */}
      <div className="p-6 bg-slate-900 border border-slate-800 rounded-3xl shadow-xl flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-amber-500 to-orange-500 flex items-center justify-center font-bold text-slate-950 shadow-lg shadow-amber-500/20">
            <TrendingUp className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-white">Student Mastery & Learning Analytics</h1>
            <p className="text-xs text-slate-400">
              Personalized concept tracking, weakness diagnostics, and exam readiness roadmap for {user.name}.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="px-3.5 py-1.5 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center gap-2 text-amber-400 font-bold text-xs">
            <Flame className="w-4 h-4 fill-amber-500" />
            <span>{learningState.learningStreakDays} Day Streak 🔥</span>
          </div>
        </div>
      </div>

      {/* Top 4 KPI Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-lg">
          <div className="flex items-center gap-2 text-slate-400 text-xs mb-1">
            <Zap className="w-4 h-4 text-amber-400" />
            <span>Overall Mastery</span>
          </div>
          <p className="text-2xl font-extrabold text-white">{learningState.masteryEstimate}%</p>
          <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden mt-2">
            <div
              style={{ width: `${learningState.masteryEstimate}%` }}
              className="h-full bg-amber-500 rounded-full"
            />
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-lg">
          <div className="flex items-center gap-2 text-slate-400 text-xs mb-1">
            <Clock className="w-4 h-4 text-indigo-400" />
            <span>Total Study Time</span>
          </div>
          <p className="text-2xl font-extrabold text-white">{learningState.totalStudyMinutes} min</p>
          <p className="text-[10px] text-emerald-400 mt-1">Across 14 active sessions</p>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-lg">
          <div className="flex items-center gap-2 text-slate-400 text-xs mb-1">
            <Calculator className="w-4 h-4 text-emerald-400" />
            <span>Numerical Accuracy</span>
          </div>
          <p className="text-2xl font-extrabold text-white">
            {learningState.quizPerformance.numericalAccuracy}%
          </p>
          <p className="text-[10px] text-slate-400 mt-1">48 Problems computed</p>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-lg">
          <div className="flex items-center gap-2 text-slate-400 text-xs mb-1">
            <HelpCircle className="w-4 h-4 text-purple-400" />
            <span>Conceptual Quiz Avg</span>
          </div>
          <p className="text-2xl font-extrabold text-white">
            {learningState.quizPerformance.averageScore}%
          </p>
          <p className="text-[10px] text-slate-400 mt-1">High retention on derivations</p>
        </div>
      </div>

      {/* Weak Topics Diagnostics & Prescriptions */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-4">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <h2 className="text-base font-bold text-white flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-rose-400" />
            <span>Weak Topics Diagnosis & 1-Click Recovery Roadmaps</span>
          </h2>
          <span className="text-xs text-slate-400">AI Diagnostic Engine</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {learningState.weakTopics.map((topic, idx) => (
            <div
              key={idx}
              className="bg-slate-950 p-5 rounded-2xl border border-rose-900/40 hover:border-rose-700/60 transition space-y-3"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-rose-300">{topic.topicName}</span>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-rose-500/20 text-rose-300 font-bold">
                  {topic.accuracy}% Accuracy
                </span>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                Chapter: {topic.chapterName} • Recommended: {topic.recommendedPrerequisites.slice(0, 2).join(', ')}
              </p>
              <button
                onClick={() =>
                  onAskAI(
                    `My diagnostic shows weakness in ${topic.topicName} (${topic.accuracy}%). Please teach me this topic from zero in simple Hinglish with an everyday analogy and 2 easy numericals.`
                  )
                }
                className="w-full py-2 px-3 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/30 text-rose-300 text-xs font-bold transition flex items-center justify-center gap-2"
              >
                <span>Launch 1-Click AI Remedy</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Chapter Breakdown Table */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-4">
        <h2 className="text-base font-bold text-white flex items-center gap-2 border-b border-slate-800 pb-3">
          <BookOpen className="w-5 h-5 text-amber-400" />
          <span>Chapter-by-Chapter Curriculum Progress</span>
        </h2>

        <div className="space-y-3">
          {chaptersProgress.map((ch, idx) => (
            <div
              key={idx}
              className="p-4 rounded-2xl bg-slate-950 border border-slate-800/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3"
            >
              <div className="space-y-1">
                <h3 className="text-xs sm:text-sm font-bold text-white">{ch.name}</h3>
                <p className="text-[11px] text-slate-400">
                  {ch.questionsSolved} questions solved • {ch.accuracy}% accuracy
                </p>
              </div>

              <div className="flex items-center gap-4 w-full sm:w-auto justify-between sm:justify-end">
                <div className="w-24 sm:w-32 bg-slate-800 h-2 rounded-full overflow-hidden">
                  <div
                    style={{ width: `${ch.mastery}%` }}
                    className={`h-full rounded-full ${
                      ch.mastery >= 75
                        ? 'bg-emerald-500'
                        : ch.mastery >= 60
                        ? 'bg-amber-500'
                        : 'bg-rose-500'
                    }`}
                  />
                </div>
                <span className="text-xs font-bold text-slate-200 w-10 text-right font-mono">
                  {ch.mastery}%
                </span>
                <button
                  onClick={() => onAskAI(`Teach me key exam concepts and numericals from ${ch.name}.`)}
                  className="px-3 py-1 rounded-xl bg-slate-800 hover:bg-amber-500 hover:text-slate-950 text-slate-300 text-xs font-semibold transition"
                >
                  Practice
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
