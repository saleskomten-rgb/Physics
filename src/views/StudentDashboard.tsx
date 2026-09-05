import React, { useState } from 'react';
import {
  Sparkles,
  Camera,
  Mic,
  Send,
  BookOpen,
  Calculator,
  FlaskConical,
  HelpCircle,
  TrendingUp,
  ArrowRight,
  Zap,
  Flame,
  Clock,
  CheckCircle2,
  AlertTriangle,
  ChevronRight,
  GraduationCap,
  Telescope,
  Compass,
} from 'lucide-react';
import { UserProfile, StudentLearningState } from '../types';

interface StudentDashboardProps {
  user: UserProfile;
  learningState: StudentLearningState;
  onNavigate: (view: string, extraData?: any) => void;
  onAskAI: (query: string, imageUrl?: string) => void;
}

export const StudentDashboard: React.FC<StudentDashboardProps> = ({
  user,
  learningState,
  onNavigate,
  onAskAI,
}) => {
  const [quickInput, setQuickInput] = useState('');
  const [isListening, setIsListening] = useState(false);

  const handleQuickSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!quickInput.trim()) return;
    onAskAI(quickInput);
    setQuickInput('');
  };

  const handleVoiceInput = () => {
    const SpeechRecognition =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert('Speech Recognition is not supported in this browser. Please type your query.');
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = user.preferredLanguage === 'Hindi' ? 'hi-IN' : 'en-IN';
    recognition.interimResults = false;

    recognition.onstart = () => setIsListening(true);
    recognition.onend = () => setIsListening(false);
    recognition.onerror = () => setIsListening(false);

    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      setQuickInput(transcript);
      onAskAI(transcript);
    };

    recognition.start();
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6 animate-in fade-in duration-300">
      {/* 1. Hero / Greeting Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-indigo-950/60 to-slate-900 border border-slate-800 p-6 sm:p-8 shadow-xl">
        <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/3 -mb-16 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight flex items-center gap-2">
                <span>Namaste, {user.name}</span>
                <span className="animate-bounce">👋</span>
              </h1>
              <p className="text-slate-400 text-xs sm:text-sm mt-1">
                Targeting <span className="text-amber-300 font-semibold">{user.examTarget || 'JEE/NEET'}</span> •{' '}
                <span className="text-slate-300">{user.classLevel}</span> • Teaching in{' '}
                <span className="text-indigo-300 font-semibold">{user.preferredLanguage}</span>
              </p>
            </div>

            {/* Streak & Mastery Pill */}
            <div className="flex items-center gap-2">
              <div className="px-3.5 py-1.5 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center gap-2 text-amber-400 shadow-sm">
                <Flame className="w-5 h-5 fill-amber-500 text-amber-500 animate-pulse" />
                <div>
                  <p className="text-[10px] uppercase font-bold text-amber-500/80">Streak</p>
                  <p className="text-xs font-extrabold leading-none">{learningState.learningStreakDays} Days 🔥</p>
                </div>
              </div>

              <div className="px-3.5 py-1.5 rounded-2xl bg-indigo-500/10 border border-indigo-500/30 flex items-center gap-2 text-indigo-300 shadow-sm">
                <Zap className="w-5 h-5 text-indigo-400" />
                <div>
                  <p className="text-[10px] uppercase font-bold text-indigo-400/80">Overall</p>
                  <p className="text-xs font-extrabold leading-none">{learningState.masteryEstimate}% Mastery</p>
                </div>
              </div>
            </div>
          </div>

          {/* Main Natural Language Prompt Card */}
          <div className="pt-2">
            <h2 className="text-base sm:text-lg font-bold text-slate-200 mb-2 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span>What do you want to learn today?</span>
            </h2>

            <form
              onSubmit={handleQuickSubmit}
              className="relative flex items-center bg-slate-950/80 border border-slate-700/80 hover:border-amber-500/50 focus-within:border-amber-500 rounded-2xl p-1.5 sm:p-2 shadow-2xl transition max-w-full"
            >
              <input
                type="text"
                value={quickInput}
                onChange={(e) => setQuickInput(e.target.value)}
                placeholder="Ask anything about Physics... e.g., 'Teach me electromagnetic induction from zero'"
                className="flex-1 min-w-0 bg-transparent px-2.5 sm:px-3 py-2 text-xs sm:text-sm text-slate-100 placeholder-slate-500 focus:outline-none"
              />

              <div className="flex items-center gap-1 sm:gap-1.5 shrink-0 pr-0.5 sm:pr-1">
                <button
                  type="button"
                  onClick={() => onNavigate('ai-tutor', { promptImage: true })}
                  className="p-1.5 sm:p-2 rounded-xl text-slate-400 hover:text-amber-300 hover:bg-slate-800 transition shrink-0"
                  title="Upload Question Image"
                >
                  <Camera className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={handleVoiceInput}
                  className={`p-1.5 sm:p-2 rounded-xl transition shrink-0 ${
                    isListening
                      ? 'bg-rose-500 text-white animate-ping'
                      : 'text-slate-400 hover:text-indigo-300 hover:bg-slate-800'
                  }`}
                  title="Voice Input"
                >
                  <Mic className="w-4 h-4" />
                </button>

                <button
                  type="submit"
                  disabled={!quickInput.trim()}
                  className="px-2.5 sm:px-3.5 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 font-bold text-xs flex items-center gap-1 sm:gap-1.5 shadow-md shadow-amber-500/20 disabled:opacity-50 disabled:cursor-not-allowed transition shrink-0 whitespace-nowrap"
                >
                  <span>Ask AI</span>
                  <Send className="w-3.5 h-3.5 shrink-0" />
                </button>
              </div>
            </form>
          </div>

          {/* Quick Action Chips */}
          <div className="flex flex-wrap items-center gap-2 pt-1">
            <span className="text-[11px] text-slate-400 font-semibold mr-1">Quick Actions:</span>
            {[
              { label: 'Learn Concept', icon: BookOpen, action: () => onNavigate('learn') },
              { label: 'Solve Numerical', icon: Calculator, action: () => onNavigate('numerical') },
              { label: 'Virtual Lab', icon: FlaskConical, action: () => onNavigate('virtual-lab') },
              { label: 'Take Quiz', icon: HelpCircle, action: () => onNavigate('quizzes') },
              { label: 'My Progress', icon: TrendingUp, action: () => onNavigate('progress') },
            ].map((chip, idx) => {
              const Icon = chip.icon;
              return (
                <button
                  key={idx}
                  onClick={chip.action}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800/80 hover:bg-slate-700/80 border border-slate-700 text-xs font-medium text-slate-200 hover:text-amber-300 transition shadow-sm"
                >
                  <Icon className="w-3.5 h-3.5 text-amber-400" />
                  <span>{chip.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* 2. Three Column Core Learning Dashboard */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Card A: Continue Learning */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 flex flex-col justify-between hover:border-slate-700 transition shadow-lg">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-[11px] uppercase font-bold text-amber-400 tracking-wider flex items-center gap-1.5">
                <Zap className="w-3.5 h-3.5" />
                Continue Learning
              </span>
              <span className="text-xs font-bold text-slate-300">72% Done</span>
            </div>
            <h3 className="font-bold text-base text-white">Electromagnetic Induction</h3>
            <p className="text-xs text-slate-400 mt-1 line-clamp-2">
              Next Topic: <strong className="text-amber-300">Faraday's Law & Induced EMF (e = -NdΦ/dt)</strong>
            </p>

            {/* Progress Bar */}
            <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden mt-3">
              <div className="bg-gradient-to-r from-amber-500 to-orange-500 h-full w-[72%] rounded-full" />
            </div>
          </div>

          <button
            onClick={() => onAskAI("Teach me Faraday's Law of Electromagnetic Induction with real-life examples")}
            className="mt-4 w-full py-2 px-3 rounded-xl bg-slate-800 hover:bg-amber-500 hover:text-slate-950 text-slate-200 text-xs font-bold transition flex items-center justify-center gap-1.5"
          >
            <span>Resume Chapter</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Card B: Recommended For You */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 flex flex-col justify-between hover:border-slate-700 transition shadow-lg">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-[11px] uppercase font-bold text-indigo-400 tracking-wider flex items-center gap-1.5">
                <GraduationCap className="w-3.5 h-3.5" />
                Recommended For You
              </span>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 font-semibold">
                High Exam Yield
              </span>
            </div>
            <h3 className="font-bold text-base text-white">⚡ Faraday's Law in 15 Minutes</h3>
            <p className="text-xs text-slate-400 mt-1">
              Master the core intuition behind bicycle dynamos, induction cooktops, and mega power turbines with Manju Mam.
            </p>
          </div>

          <button
            onClick={() => onAskAI("Teach me Faraday's Law from zero. Start with an everyday example.")}
            className="mt-4 w-full py-2 px-3 rounded-xl bg-indigo-600/30 hover:bg-indigo-600 border border-indigo-500/40 text-indigo-200 hover:text-white text-xs font-bold transition flex items-center justify-center gap-1.5"
          >
            <span>Start Lesson</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Card C: Weak Topics Diagnosis & Prescription */}
        <div className="bg-slate-900 border border-rose-900/30 rounded-2xl p-5 flex flex-col justify-between hover:border-rose-800/50 transition shadow-lg">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-[11px] uppercase font-bold text-rose-400 tracking-wider flex items-center gap-1.5">
                <AlertTriangle className="w-3.5 h-3.5" />
                Weak Topic Diagnosis
              </span>
              <span className="text-xs font-bold text-rose-400">62% Accuracy</span>
            </div>
            <h3 className="font-bold text-base text-white">Electric Potential & Work</h3>
            <p className="text-xs text-slate-400 mt-1">
              Recent quiz showed confusion between scalar potential V and vector field E.
            </p>
          </div>

          <button
            onClick={() =>
              onAskAI(
                "My Electric Potential concept is weak (62%). Please explain the physical connection between Work Done, Electric Field, and Potential Difference in simple Hinglish with an everyday analogy."
              )
            }
            className="mt-4 w-full py-2 px-3 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/30 text-rose-300 text-xs font-bold transition flex items-center justify-center gap-1.5"
          >
            <span>1-Click Recovery Path</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* 3. Today's Progress Stats & Metrics */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-lg">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-bold text-sm text-slate-200 flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-amber-400" />
            <span>Today's Learning Metrics</span>
          </h3>
          <button
            onClick={() => onNavigate('progress')}
            className="text-xs text-amber-400 hover:underline flex items-center gap-1"
          >
            <span>View Full Analytics</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="bg-slate-800/50 rounded-xl p-3 border border-slate-800">
            <div className="flex items-center gap-2 text-slate-400 text-xs mb-1">
              <Clock className="w-3.5 h-3.5 text-amber-400" />
              <span>Study Time</span>
            </div>
            <p className="text-xl font-extrabold text-white">{learningState.totalStudyMinutes} min</p>
            <p className="text-[10px] text-emerald-400 mt-0.5">↑ 45 min today</p>
          </div>

          <div className="bg-slate-800/50 rounded-xl p-3 border border-slate-800">
            <div className="flex items-center gap-2 text-slate-400 text-xs mb-1">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
              <span>Topics Mastered</span>
            </div>
            <p className="text-xl font-extrabold text-white">{learningState.completedTopics.length}</p>
            <p className="text-[10px] text-slate-400 mt-0.5">In Class 12 & 11</p>
          </div>

          <div className="bg-slate-800/50 rounded-xl p-3 border border-slate-800">
            <div className="flex items-center gap-2 text-slate-400 text-xs mb-1">
              <Calculator className="w-3.5 h-3.5 text-indigo-400" />
              <span>Numericals Solved</span>
            </div>
            <p className="text-xl font-extrabold text-white">48</p>
            <p className="text-[10px] text-indigo-300 mt-0.5">{learningState.quizPerformance.numericalAccuracy}% accuracy</p>
          </div>

          <div className="bg-slate-800/50 rounded-xl p-3 border border-slate-800">
            <div className="flex items-center gap-2 text-slate-400 text-xs mb-1">
              <HelpCircle className="w-3.5 h-3.5 text-purple-400" />
              <span>Quiz Average</span>
            </div>
            <p className="text-xl font-extrabold text-white">{learningState.quizPerformance.averageScore}%</p>
            <p className="text-[10px] text-purple-300 mt-0.5">14 quizzes taken</p>
          </div>
        </div>
      </div>

      {/* 4. Recent Questions & Interactive Virtual Lab Teaser */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Questions */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-lg">
          <h3 className="font-bold text-sm text-slate-200 mb-3 flex items-center gap-2">
            <Compass className="w-4 h-4 text-indigo-400" />
            <span>Recent Questions & Discussions</span>
          </h3>

          <div className="space-y-2.5">
            {[
              {
                q: 'Why does a car stop when brakes are applied? Explain with work-energy theorem.',
                time: '2 hours ago',
                topic: 'Laws of Motion',
              },
              {
                q: 'How does a bicycle dynamo generate voltage using changing magnetic flux?',
                time: '5 hours ago',
                topic: 'EMI',
              },
              {
                q: "What is the difference between scalar potential V and vector field E?",
                time: 'Yesterday',
                topic: 'Electrostatics',
              },
            ].map((item, idx) => (
              <div
                key={idx}
                onClick={() => onAskAI(item.q)}
                className="p-3 rounded-xl bg-slate-800/40 hover:bg-slate-800 border border-slate-800/80 cursor-pointer transition flex items-center justify-between group"
              >
                <div>
                  <p className="text-xs font-semibold text-slate-200 group-hover:text-amber-300 transition line-clamp-1">
                    "{item.q}"
                  </p>
                  <p className="text-[10px] text-slate-400 mt-0.5">
                    {item.topic} • {item.time}
                  </p>
                </div>
                <ArrowRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-amber-400 transition shrink-0 ml-2" />
              </div>
            ))}
          </div>
        </div>

        {/* Space & Research Highlight */}
        <div className="bg-gradient-to-br from-indigo-950/40 via-slate-900 to-amber-950/20 border border-slate-800 rounded-2xl p-5 shadow-lg flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 text-amber-400 text-xs font-bold uppercase tracking-wider mb-2">
              <Telescope className="w-4 h-4" />
              <span>From Classroom to Space</span>
            </div>
            <h3 className="font-bold text-base text-white">ISRO Aditya-L1: Solar Corona & Magnetic Reconnection</h3>
            <p className="text-xs text-slate-300 mt-2 leading-relaxed">
              Explore how Class 11 Gravitation (Lagrangian points) and Class 12 Electromagnetic Induction power India’s solar observatory stationed 1.5 million kilometers from Earth!
            </p>
          </div>

          <button
            onClick={() => onNavigate('research')}
            className="mt-4 w-full py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-bold text-xs shadow-md transition flex items-center justify-center gap-2"
          >
            <span>Explore Space & Research Frontiers</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
