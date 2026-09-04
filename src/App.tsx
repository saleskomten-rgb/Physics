import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Sidebar } from './components/Sidebar';
import { MobileNav } from './components/MobileNav';
import { AuthModal } from './components/AuthModal';

import { StudentDashboard } from './views/StudentDashboard';
import { AITutorView } from './views/AITutorView';
import { NumericalSolverView } from './views/NumericalSolverView';
import { VirtualLabView } from './views/VirtualLabView';
import { ConceptGraphView } from './views/ConceptGraphView';
import { DerivationAssistantView } from './views/DerivationAssistantView';
import { QuizView } from './views/QuizView';
import { LearnCoursesView } from './views/LearnCoursesView';
import { ResearchSpaceView } from './views/ResearchSpaceView';
import { StudentProgressView } from './views/StudentProgressView';
import { TeacherDashboardView } from './views/TeacherDashboardView';

import {
  DEFAULT_STUDENT_PROFILE,
  DEFAULT_TEACHER_PROFILE,
  INITIAL_LEARNING_STATE,
} from './data/physicsData';
import {
  UserProfile,
  ChatMessage,
  StudentLearningState,
  LanguagePreference,
  TeachingLevel,
  TeachingStyle,
} from './types';
import { X, Sparkles, BookOpen, Calculator, FlaskConical, HelpCircle, Telescope, UserCheck } from 'lucide-react';

export function App() {
  const [user, setUser] = useState<UserProfile>(DEFAULT_STUDENT_PROFILE);
  const [learningState, setLearningState] = useState<StudentLearningState>(INITIAL_LEARNING_STATE);
  const [activeView, setActiveView] = useState<string>('dashboard');
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Chat State
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [initialAiQuery, setInitialAiQuery] = useState<string | undefined>(undefined);
  const [initialImagePrompt, setInitialImagePrompt] = useState(false);

  const handleNavigate = (view: string, extraData?: any) => {
    setActiveView(view);
    setIsMobileMenuOpen(false);

    if (extraData?.promptImage) {
      setInitialImagePrompt(true);
    }
  };

  const handleAskAIFromAnywhere = (query: string, imageUrl?: string) => {
    setActiveView('ai-tutor');
    handleSendMessage(query, imageUrl);
  };

  const handleSendMessage = async (
    text: string,
    imageUrl?: string,
    options?: { level?: TeachingLevel; style?: TeachingStyle }
  ) => {
    const userMsg: ChatMessage = {
      id: `msg_${Date.now()}`,
      sender: 'student',
      text: text,
      imageUrl: imageUrl,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    const updatedMessages = [...messages, userMsg];
    setMessages(updatedMessages);
    setIsAiLoading(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: text,
          history: updatedMessages,
          imageUrl: imageUrl,
          level: options?.level || 2,
          teachingLevel: options?.level || 2,
          style: options?.style || 'Conceptual',
          teachingStyle: options?.style || 'Conceptual',
          studentProfile: user,
        }),
      });

      if (!res.ok) {
        throw new Error(`Server returned status ${res.status}`);
      }

      const data = await res.json();
      const responseText = data.text || data.content || data.derivation || data.solution || "Let's explore this Physics concept together!";
      
      const aiMsg: ChatMessage = {
        id: `ai_${Date.now()}`,
        sender: 'ai',
        text: responseText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        intent: data.intent,
        topic: data.topic,
        level: data.level || options?.level || 2,
        teachingStyle: data.teachingStyle || options?.style || 'Conceptual',
        visual: data.visual,
      };

      setMessages((prev) => [...prev, aiMsg]);
    } catch (err) {
      console.error('AI Tutor request failed:', err);
      // Helpful fallback response that explains the concept gracefully
      setMessages((prev) => [
        ...prev,
        {
          id: `ai_fallback_${Date.now()}`,
          sender: 'ai',
          text: `### 👩‍🏫 Physics Tutor\n\nI'm ready to help you with **"${text}"**! Let's break this down step-by-step with formulas, derivations, and real-life examples.\n\nPlease ask again or try selecting a topic below!`,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
    } finally {
      setIsAiLoading(false);
    }
  };

  const handleLanguageChange = (lang: LanguagePreference) => {
    setUser((prev) => ({ ...prev, preferredLanguage: lang }));
  };

  const handleSwitchRole = (role: 'student' | 'teacher' | 'admin') => {
    if (role === 'teacher') {
      setUser(DEFAULT_TEACHER_PROFILE);
      setActiveView('teacher-dashboard');
    } else {
      setUser(DEFAULT_STUDENT_PROFILE);
      setActiveView('dashboard');
    }
  };

  const handleLogin = (profile: UserProfile) => {
    setUser(profile);
    if (profile.role === 'teacher') {
      setActiveView('teacher-dashboard');
    } else {
      setActiveView('dashboard');
    }
  };

  const handleQuizCompleted = (score: number, total: number, topic: string) => {
    setLearningState((prev) => {
      const accuracy = Math.round((score / total) * 100);
      return {
        ...prev,
        totalStudyMinutes: prev.totalStudyMinutes + 15,
        quizPerformance: {
          ...prev.quizPerformance,
          averageScore: Math.round((prev.quizPerformance.averageScore + accuracy) / 2),
        },
      };
    });
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-amber-500 selection:text-slate-950">
      {/* Top Navbar */}
      <Navbar
        user={user}
        onOpenAuth={() => setIsAuthOpen(true)}
        onSwitchRole={handleSwitchRole}
        onLanguageChange={handleLanguageChange}
        currentStreak={learningState.learningStreakDays}
        activeView={activeView}
        onNavigate={handleNavigate}
      />

      {/* Main Workspace Layout */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Sidebar */}
        <Sidebar
          activeView={activeView}
          onNavigate={handleNavigate}
          userRole={user.role}
        />

        {/* Dynamic Main View Content Area */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 pb-20 lg:pb-8">
          {activeView === 'dashboard' && (
            <StudentDashboard
              user={user}
              learningState={learningState}
              onNavigate={handleNavigate}
              onAskAI={handleAskAIFromAnywhere}
            />
          )}

          {activeView === 'ai-tutor' && (
            <AITutorView
              user={user}
              messages={messages}
              onSendMessage={handleSendMessage}
              isLoading={isAiLoading}
              onClearHistory={() => setMessages([])}
              initialQuery={initialAiQuery}
              initialImagePrompt={initialImagePrompt}
            />
          )}

          {activeView === 'numerical' && <NumericalSolverView user={user} />}

          {activeView === 'virtual-lab' && <VirtualLabView />}

          {activeView === 'concept-graph' && (
            <ConceptGraphView
              onAskAI={handleAskAIFromAnywhere}
              onNavigate={handleNavigate}
            />
          )}

          {activeView === 'derivations' && (
            <DerivationAssistantView
              user={user}
              onAskAI={handleAskAIFromAnywhere}
            />
          )}

          {activeView === 'quizzes' && (
            <QuizView
              user={user}
              onAskAI={handleAskAIFromAnywhere}
              onQuizCompleted={handleQuizCompleted}
            />
          )}

          {activeView === 'learn' && (
            <LearnCoursesView
              user={user}
              onAskAI={handleAskAIFromAnywhere}
              onNavigate={handleNavigate}
            />
          )}

          {activeView === 'research' && (
            <ResearchSpaceView
              user={user}
              onAskAI={handleAskAIFromAnywhere}
            />
          )}

          {activeView === 'progress' && (
            <StudentProgressView
              user={user}
              learningState={learningState}
              onAskAI={handleAskAIFromAnywhere}
              onNavigate={handleNavigate}
            />
          )}

          {(activeView === 'teacher-dashboard' || activeView === 'teacher-courses' || activeView === 'teacher-questions' || activeView === 'teacher-quizzes') && (
            <TeacherDashboardView
              user={user}
              onAskAI={handleAskAIFromAnywhere}
            />
          )}
        </main>
      </div>

      {/* Mobile Bottom Navigation */}
      <MobileNav
        activeView={activeView}
        onNavigate={handleNavigate}
        onOpenMenu={() => setIsMobileMenuOpen(true)}
      />

      {/* Mobile Drawer */}
      {isMobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex justify-end">
          <div className="w-4/5 max-w-xs bg-slate-900 h-full p-5 flex flex-col justify-between border-l border-slate-800 shadow-2xl animate-in slide-in-from-right">
            <div className="space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-amber-400" />
                  <span className="font-bold text-sm text-white">Menu</span>
                </div>
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="p-1 rounded-lg text-slate-400 hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-1">
                {[
                  { id: 'dashboard', label: 'Dashboard' },
                  { id: 'ai-tutor', label: 'AI Tutor' },
                  { id: 'learn', label: 'Learn & Courses' },
                  { id: 'numerical', label: 'Numerical Solver' },
                  { id: 'derivations', label: 'Derivations' },
                  { id: 'virtual-lab', label: 'Virtual Lab' },
                  { id: 'concept-graph', label: 'Concept Graph' },
                  { id: 'quizzes', label: 'Quiz & Assessment' },
                  { id: 'research', label: 'Research & Space' },
                  { id: 'progress', label: 'My Progress' },
                  { id: 'teacher-dashboard', label: 'Teacher LMS' },
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => handleNavigate(item.id)}
                    className={`w-full text-left px-3 py-2 rounded-xl text-xs font-semibold ${
                      activeView === item.id
                        ? 'bg-amber-500 text-slate-950 font-bold'
                        : 'text-slate-300 hover:bg-slate-800'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-slate-800 space-y-2">
              <button
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  setIsAuthOpen(true);
                }}
                className="w-full py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold transition"
              >
                Switch Profile / Login
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Auth & Profile Modal */}
      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        onLogin={handleLogin}
      />
    </div>
  );
}
export default App;
