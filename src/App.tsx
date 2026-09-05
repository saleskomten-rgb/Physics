import React, { useState, useEffect, useRef } from 'react';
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

import { INITIAL_LEARNING_STATE } from './data/physicsData';
import {
  UserProfile,
  ChatMessage,
  StudentLearningState,
  LanguagePreference,
  TeachingLevel,
  TeachingStyle,
} from './types';
import { X, Sparkles, AlertCircle } from 'lucide-react';

export function App() {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [isAuthChecking, setIsAuthChecking] = useState(true);
  const [roleRestrictedNotice, setRoleRestrictedNotice] = useState<string | null>(null);

  const [learningState, setLearningState] = useState<StudentLearningState>(INITIAL_LEARNING_STATE);
  const [activeView, setActiveView] = useState<string>('dashboard');
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isAdminLoginRevealed, setIsAdminLoginRevealed] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Discreet 3-click logo detection for Admin login UI discovery
  const logoClicksRef = useRef<number[]>([]);
  const handleLogoTripleClick = () => {
    const now = Date.now();
    const recent = [...logoClicksRef.current.filter((t) => now - t < 1500), now];
    logoClicksRef.current = recent;
    if (recent.length >= 3) {
      logoClicksRef.current = [];
      setIsAdminLoginRevealed(true);
      setIsAuthOpen(true);
    }
  };

  // Chat State
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [initialAiQuery, setInitialAiQuery] = useState<string | undefined>(undefined);
  const [initialImagePrompt, setInitialImagePrompt] = useState(false);

  // 1. Session Verification on Load
  useEffect(() => {
    const token = localStorage.getItem('physics_auth_token');
    if (!token) {
      setUser(null);
      setIsAuthChecking(false);
      setIsAuthOpen(true);
      return;
    }

    fetch('/api/auth/me', {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => {
        if (!res.ok) throw new Error('Session invalid or expired');
        return res.json();
      })
      .then((data) => {
        setUser(data.user);
        if (data.user.role === 'teacher' || data.user.role === 'admin') {
          setActiveView('teacher-dashboard');
        }
      })
      .catch(() => {
        localStorage.removeItem('physics_auth_token');
        setUser(null);
        setIsAuthOpen(true);
      })
      .finally(() => {
        setIsAuthChecking(false);
      });
  }, []);

  // Strict URL & Direct Navigation parameter verification
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const viewParam = params.get('view') || window.location.hash.replace('#', '');
    if (viewParam === 'admin' || viewParam === 'admin-dashboard') {
      if (!user || user.role !== 'admin') {
        setRoleRestrictedNotice('Access Denied: Administrator area requires authorized Admin credentials.');
        setActiveView('dashboard');
        return;
      }
      setActiveView('teacher-dashboard');
    }
  }, [user]);

  // 2. Protected Navigation with Role Security
  const handleNavigate = (view: string, extraData?: any) => {
    if (!user) {
      setIsAuthOpen(true);
      return;
    }

    // Role-based access enforcement: Student accounts cannot access Teacher/Admin areas
    if (
      (view.startsWith('teacher') || view === 'admin' || view === 'admin-dashboard') &&
      user.role !== 'teacher' &&
      user.role !== 'admin'
    ) {
      setRoleRestrictedNotice(
        'Access Restricted: Teacher LMS requires an authorized Teacher or Admin account. Your current verified account role is Student.'
      );
      setIsMobileMenuOpen(false);
      return;
    }

    if ((view === 'admin' || view === 'admin-dashboard') && user.role !== 'admin') {
      setRoleRestrictedNotice(
        'Access Restricted: Administrator area requires authorized Admin credentials.'
      );
      setIsMobileMenuOpen(false);
      return;
    }

    setRoleRestrictedNotice(null);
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
    if (!user) {
      setIsAuthOpen(true);
      return;
    }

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
      const token = localStorage.getItem('physics_auth_token');
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify({
          message: text,
          history: updatedMessages,
          imageUrl: imageUrl,
          level: options?.level || 2,
          teachingLevel: options?.level || 2,
          style: options?.style || 'Conceptual',
          teachingStyle: options?.style || 'Conceptual',
          studentProfile: user,
          preferredLanguage: user.preferredLanguage,
          language: user.preferredLanguage,
        }),
      });

      if (!res.ok) {
        throw new Error(`Server returned status ${res.status}`);
      }

      const data = await res.json();
      const responseText =
        data.text ||
        data.content ||
        data.derivation ||
        data.solution ||
        (user.preferredLanguage === 'Hindi'
          ? 'आइए मिलकर इस भौतिकी अवधारणा को समझते हैं!'
          : "Let's explore this Physics concept together!");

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
      setMessages((prev) => [
        ...prev,
        {
          id: `ai_fallback_${Date.now()}`,
          sender: 'ai',
          text:
            user.preferredLanguage === 'Hindi'
              ? `### 👩‍🏫 भौतिकी शिक्षिका — मंजू मैम\n\nनमस्ते विद्यार्थी! मैं **"${text}"** को समझाने के लिए तैयार हूँ। चलिए इसे संकल्पनाओं, सूत्रों और वास्तविक जीवन के उदाहरणों के साथ चरणबद्ध रूप से समझते हैं।`
              : `### 👩‍🏫 Physics Tutor\n\nI'm ready to help you with **"${text}"**! Let's break this down step-by-step with formulas, derivations, and real-life examples.\n\nPlease ask again or try selecting a topic below!`,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
    } finally {
      setIsAiLoading(false);
    }
  };

  const handleLanguageChange = (lang: LanguagePreference) => {
    if (!user) return;
    setUser((prev) => (prev ? { ...prev, preferredLanguage: lang } : null));
    const token = localStorage.getItem('physics_auth_token');
    if (token) {
      fetch('/api/auth/language', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ preferredLanguage: lang }),
      }).catch(() => {});
    }
  };

  // 3. Role Security Enforcement
  const handleSwitchRole = (targetRole: 'student' | 'teacher' | 'admin') => {
    if (!user) {
      setIsAuthOpen(true);
      return;
    }

    // Role switching UI does not itself grant permissions.
    // Enforce against user's actual authenticated role:
    if (targetRole === 'admin') {
      if (user.role !== 'admin') {
        setRoleRestrictedNotice(
          `Access Restricted: Only authenticated Admin accounts can enter Admin mode. You are signed in with role: ${user.role}.`
        );
        return;
      }
      setRoleRestrictedNotice(null);
      setActiveView('teacher-dashboard');
      return;
    }

    if (targetRole === 'teacher') {
      if (user.role !== 'teacher' && user.role !== 'admin') {
        setRoleRestrictedNotice(
          'Access Restricted: Teacher LMS requires an authorized Teacher account. Your current account role is Student.'
        );
        return;
      }
      setRoleRestrictedNotice(null);
      setActiveView('teacher-dashboard');
      return;
    }

    if (targetRole === 'student') {
      // Teachers and Admins can switch perspective to Student View
      setRoleRestrictedNotice(null);
      setActiveView('dashboard');
    }
  };

  // 4. Login & Session Setup
  const handleLogin = (profile: UserProfile, token: string) => {
    setUser(profile);
    setRoleRestrictedNotice(null);
    setIsAuthOpen(false);
    setIsAdminLoginRevealed(false);
    if (profile.role === 'teacher' || profile.role === 'admin') {
      setActiveView('teacher-dashboard');
    } else {
      setActiveView('dashboard');
    }
  };

  // 5. Logout & Session Invalidation
  const handleLogout = async () => {
    const token = localStorage.getItem('physics_auth_token');
    if (token) {
      try {
        await fetch('/api/auth/logout', {
          method: 'POST',
          headers: { Authorization: `Bearer ${token}` },
        });
      } catch (e) {
        // ignore
      }
    }
    localStorage.removeItem('physics_auth_token');
    setUser(null);
    setRoleRestrictedNotice(null);
    setIsAdminLoginRevealed(false);
    setActiveView('dashboard');
    setIsAuthOpen(true);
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

  // Loading Session State
  if (isAuthChecking) {
    return (
      <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-4 text-slate-200">
        <Sparkles className="w-8 h-8 text-amber-400 animate-pulse mb-3" />
        <p className="text-sm font-semibold tracking-wide">Physics by Manju Mam</p>
        <p className="text-xs text-slate-400 mt-1">Verifying secure authentication...</p>
      </div>
    );
  }

  // Protected Access: If not authenticated, require authentication before accessing application
  if (!user) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-amber-500 selection:text-slate-950">
        <header className="bg-slate-900 border-b border-slate-800 px-4 py-3 flex items-center justify-between">
          <div
            onClick={handleLogoTripleClick}
            className="flex items-center gap-2.5 cursor-pointer select-none group"
            title="Physics by Manju Mam"
          >
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-amber-500 to-indigo-600 flex items-center justify-center shadow group-hover:scale-105 transition-transform">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <div>
              <span className="font-bold text-sm sm:text-base text-white">Physics by Manju Mam</span>
              <span className="hidden sm:inline-block ml-2 text-[10px] uppercase font-semibold px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-300 border border-amber-500/20">
                Classroom to Space
              </span>
            </div>
          </div>
          <button
            onClick={() => setIsAuthOpen(true)}
            className="px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 text-xs font-bold transition shadow"
          >
            Sign In / Register
          </button>
        </header>

        <div className="flex-1 flex flex-col items-center justify-center p-6 text-center max-w-lg mx-auto">
          <div
            onClick={handleLogoTripleClick}
            className="w-16 h-16 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center mx-auto mb-4 shadow-xl shadow-amber-500/10 cursor-pointer hover:scale-105 transition-transform"
            title="Physics by Manju Mam"
          >
            <Sparkles className="w-8 h-8 text-amber-400" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mb-2">
            Physics by Manju Mam
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 leading-relaxed mb-6">
            Welcome to the AI Physics learning platform. Please sign in with your Mobile number or Email address to access the curriculum, AI Tutor, numerical solver, and virtual lab.
          </p>
          <button
            onClick={() => setIsAuthOpen(true)}
            className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 font-bold text-xs shadow-lg shadow-amber-500/20 transition flex items-center gap-2"
          >
            <Sparkles className="w-4 h-4" />
            <span>Sign In to Continue</span>
          </button>
        </div>

        <AuthModal
          isOpen={isAuthOpen}
          onClose={() => {}}
          onLogin={handleLogin}
          isDismissible={false}
          isAdminRevealed={isAdminLoginRevealed}
          onAdminRevealedChange={setIsAdminLoginRevealed}
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-amber-500 selection:text-slate-950">
      {/* Top Navbar */}
      <Navbar
        user={user}
        onOpenAuth={() => setIsAuthOpen(true)}
        onLogout={handleLogout}
        onSwitchRole={handleSwitchRole}
        onLanguageChange={handleLanguageChange}
        currentStreak={learningState.learningStreakDays}
        activeView={activeView}
        onNavigate={handleNavigate}
        onRevealAdminLogin={() => {
          setIsAdminLoginRevealed(true);
          setIsAuthOpen(true);
        }}
      />

      {/* Role Restriction Banner */}
      {roleRestrictedNotice && (
        <div className="bg-rose-950/90 border-b border-rose-800/80 px-4 py-2.5 flex items-center justify-between text-xs text-rose-200">
          <div className="flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
            <span>{roleRestrictedNotice}</span>
          </div>
          <button
            onClick={() => setRoleRestrictedNotice(null)}
            className="p-1 rounded text-rose-400 hover:text-white"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Main Workspace Layout */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Sidebar */}
        <Sidebar
          activeView={activeView}
          onNavigate={handleNavigate}
          userRole={user.role}
        />

        {/* Dynamic Main View Content Area (Issue D layout fix: avoid accidental double scrollbar) */}
        <main
          className={`flex-1 ${
            activeView === 'ai-tutor'
              ? 'overflow-hidden flex flex-col p-2 sm:p-4 pb-20 lg:pb-4'
              : 'overflow-y-auto p-3 sm:p-6 lg:p-8 pb-20 lg:pb-8'
          }`}
        >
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

          {(activeView === 'teacher-dashboard' ||
            activeView === 'teacher-courses' ||
            activeView === 'teacher-questions' ||
            activeView === 'teacher-quizzes') && (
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
                  ...(user.role === 'teacher' || user.role === 'admin'
                    ? [{ id: 'teacher-dashboard', label: 'Teacher LMS' }]
                    : []),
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
                  handleLogout();
                }}
                className="w-full py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-rose-400 text-xs font-bold transition"
              >
                Log Out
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
        isDismissible={user !== null}
        isAdminRevealed={isAdminLoginRevealed}
        onAdminRevealedChange={setIsAdminLoginRevealed}
      />
    </div>
  );
}

export default App;
