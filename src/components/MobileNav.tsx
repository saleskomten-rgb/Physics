import React from 'react';
import {
  LayoutDashboard,
  GraduationCap,
  BookOpen,
  HelpCircle,
  Menu,
} from 'lucide-react';

interface MobileNavProps {
  activeView: string;
  onNavigate: (view: string) => void;
  onOpenMenu: () => void;
}

export const MobileNav: React.FC<MobileNavProps> = ({
  activeView,
  onNavigate,
  onOpenMenu,
}) => {
  return (
    <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-slate-900/95 backdrop-blur border-t border-slate-800 px-2 py-1.5 flex items-center justify-around text-slate-400">
      <button
        id="mobile-nav-dashboard"
        onClick={() => onNavigate('dashboard')}
        className={`flex flex-col items-center gap-1 py-1 px-3 rounded-lg text-[10px] font-medium transition ${
          activeView === 'dashboard' ? 'text-amber-400 font-bold' : 'hover:text-slate-200'
        }`}
      >
        <LayoutDashboard className="w-4 h-4" />
        <span>Home</span>
      </button>

      <button
        id="mobile-nav-ai-tutor"
        onClick={() => onNavigate('ai-tutor')}
        className={`flex flex-col items-center gap-1 py-1 px-3 rounded-lg text-[10px] font-medium transition ${
          activeView === 'ai-tutor' ? 'text-amber-400 font-bold' : 'hover:text-slate-200'
        }`}
      >
        <GraduationCap className="w-4 h-4" />
        <span>AI Tutor</span>
      </button>

      <button
        id="mobile-nav-learn"
        onClick={() => onNavigate('learn')}
        className={`flex flex-col items-center gap-1 py-1 px-3 rounded-lg text-[10px] font-medium transition ${
          activeView === 'learn' ? 'text-amber-400 font-bold' : 'hover:text-slate-200'
        }`}
      >
        <BookOpen className="w-4 h-4" />
        <span>Learn</span>
      </button>

      <button
        id="mobile-nav-quizzes"
        onClick={() => onNavigate('quizzes')}
        className={`flex flex-col items-center gap-1 py-1 px-3 rounded-lg text-[10px] font-medium transition ${
          activeView === 'quizzes' ? 'text-amber-400 font-bold' : 'hover:text-slate-200'
        }`}
      >
        <HelpCircle className="w-4 h-4" />
        <span>Quiz</span>
      </button>

      <button
        id="mobile-nav-menu"
        onClick={onOpenMenu}
        className="flex flex-col items-center gap-1 py-1 px-3 rounded-lg text-[10px] font-medium hover:text-slate-200"
      >
        <Menu className="w-4 h-4" />
        <span>More</span>
      </button>
    </div>
  );
};
