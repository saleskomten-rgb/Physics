import React from 'react';
import {
  Sparkles,
  Flame,
  Globe,
  User,
  GraduationCap,
  BookOpen,
  LogOut,
  ChevronDown,
  Shield,
} from 'lucide-react';
import { UserProfile, LanguagePreference } from '../types';

interface NavbarProps {
  user: UserProfile;
  onOpenAuth: () => void;
  onLogout?: () => void;
  onSwitchRole: (role: 'student' | 'teacher' | 'admin') => void;
  onLanguageChange: (lang: LanguagePreference) => void;
  currentStreak: number;
  activeView: string;
  onNavigate: (view: string) => void;
  onRevealAdminLogin?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  user,
  onOpenAuth,
  onLogout,
  onSwitchRole,
  onLanguageChange,
  currentStreak,
  activeView,
  onNavigate,
  onRevealAdminLogin,
}) => {
  const [showProfileMenu, setShowProfileMenu] = React.useState(false);
  const [showLangMenu, setShowLangMenu] = React.useState(false);
  const logoClicksRef = React.useRef<number[]>([]);

  const handleBrandLogoClick = () => {
    const now = Date.now();
    const recent = [...logoClicksRef.current.filter((t) => now - t < 1500), now];
    logoClicksRef.current = recent;
    if (recent.length >= 3) {
      logoClicksRef.current = [];
      if (onRevealAdminLogin) {
        onRevealAdminLogin();
        return;
      }
    }
    onNavigate('dashboard');
  };

  return (
    <header className="sticky top-0 z-40 bg-slate-900/95 backdrop-blur border-b border-slate-800 text-slate-100">
      <div className="max-w-7xl mx-auto px-2.5 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-1.5 sm:gap-4 overflow-hidden">
        {/* Brand Logo & Tagline (Supports 3-click Admin discovery) */}
        <div
          id="brand-logo"
          onClick={handleBrandLogoClick}
          className="flex items-center gap-2 sm:gap-3 cursor-pointer select-none group min-w-0 shrink"
          title="Physics by Manju Mam"
        >
          <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl bg-gradient-to-tr from-amber-500 via-orange-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-amber-500/20 group-hover:scale-105 transition-transform shrink-0">
            <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-1.5 sm:gap-2">
              <span className="font-bold text-xs sm:text-base md:text-lg tracking-tight bg-gradient-to-r from-white via-amber-100 to-amber-400 bg-clip-text text-transparent truncate max-w-[125px] xs:max-w-[160px] sm:max-w-none">
                Physics by Manju Mam
              </span>
              <span className="hidden sm:inline-block text-[10px] uppercase font-semibold px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-300 border border-amber-500/20 shrink-0">
                Classroom to Space
              </span>
            </div>
            <p className="hidden md:block text-[11px] text-slate-400 font-medium truncate">
              Learn Physics. Understand the Concept. Master the Application.
            </p>
          </div>
        </div>

        {/* Center/Right Nav Controls */}
        <div className="flex items-center gap-1 sm:gap-3 shrink-0">
          {/* Quick AI Tutor Button */}
          <button
            id="nav-quick-ai-tutor"
            onClick={() => onNavigate('ai-tutor')}
            className={`hidden md:flex items-center gap-2 px-3 py-1.5 text-xs font-semibold rounded-lg transition-all shrink-0 ${
              activeView === 'ai-tutor'
                ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/25'
                : 'bg-slate-800 hover:bg-slate-700 text-amber-300 border border-amber-500/30'
            }`}
          >
            <GraduationCap className="w-4 h-4" />
            <span>AI Tutor</span>
          </button>

          {/* Learning Streak */}
          {user.role === 'student' && (
            <div
              id="streak-badge"
              className="flex items-center gap-1 px-1.5 sm:px-2.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-[10px] sm:text-xs font-bold shrink-0"
              title="Daily Learning Streak"
            >
              <Flame className="w-3.5 h-3.5 text-amber-500 fill-amber-500 animate-pulse shrink-0" />
              <span className="whitespace-nowrap">{currentStreak}d</span>
            </div>
          )}

          {/* Language Selector Dropdown */}
          <div className="relative shrink-0">
            <button
              id="lang-selector-btn"
              onClick={() => setShowLangMenu(!showLangMenu)}
              className="flex items-center gap-1 px-1.5 sm:px-2.5 py-1 sm:py-1.5 text-[10px] sm:text-xs font-medium rounded-lg bg-slate-800/80 hover:bg-slate-800 text-slate-300 border border-slate-700 shrink-0"
            >
              <Globe className="w-3 h-3 text-indigo-400 shrink-0" />
              <span className="max-w-[44px] sm:max-w-none truncate">{user.preferredLanguage}</span>
              <ChevronDown className="w-2.5 h-2.5 text-slate-400 shrink-0" />
            </button>

            {showLangMenu && (
              <div className="absolute right-0 mt-2 w-36 bg-slate-800 border border-slate-700 rounded-xl shadow-xl py-1 z-50 animate-in fade-in zoom-in-95">
                {(['Hinglish', 'English', 'Hindi'] as LanguagePreference[]).map((lang) => (
                  <button
                    key={lang}
                    onClick={() => {
                      onLanguageChange(lang);
                      setShowLangMenu(false);
                    }}
                    className={`w-full text-left px-3 py-1.5 text-xs flex items-center justify-between ${
                      user.preferredLanguage === lang
                        ? 'bg-amber-500/20 text-amber-300 font-semibold'
                        : 'text-slate-300 hover:bg-slate-700/50'
                    }`}
                  >
                    <span>{lang}</span>
                    {user.preferredLanguage === lang && <span className="text-amber-400">✓</span>}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Role Badge & Switcher */}
          <div className="relative shrink-0">
            <button
              id="profile-menu-btn"
              onClick={() => setShowProfileMenu(!showProfileMenu)}
              className="flex items-center gap-1.5 px-1.5 sm:px-2.5 py-1 sm:py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 text-xs transition shrink-0"
            >
              <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 flex items-center justify-center font-bold text-white text-[10px] sm:text-[11px] shrink-0">
                {user.role === 'teacher' ? '👩‍🏫' : user.role === 'admin' ? '🛡️' : user.name.charAt(0)}
              </div>
              <div className="hidden md:block text-left">
                <p className="font-semibold text-[11px] leading-tight truncate max-w-[100px]">
                  {user.name}
                </p>
                <p className="text-[9px] text-amber-400 uppercase tracking-wider font-bold">
                  {user.role}
                </p>
              </div>
              <ChevronDown className="w-2.5 h-2.5 text-slate-400 shrink-0" />
            </button>

            {showProfileMenu && (
              <div className="absolute right-0 mt-2 w-56 bg-slate-800 border border-slate-700 rounded-xl shadow-2xl py-2 z-50">
                <div className="px-3 py-2 border-b border-slate-700/60">
                  <p className="text-xs font-bold text-slate-100">{user.name}</p>
                  <p className="text-[10px] text-slate-400">{user.email}</p>
                  <p className="text-[10px] text-amber-400 font-semibold mt-0.5">
                    {user.classLevel} • {user.board || 'CBSE'} • {user.examTarget || 'JEE/NEET'}
                  </p>
                  <div className="mt-1 flex items-center gap-1">
                    <span className="text-[9px] uppercase font-bold px-1.5 py-0.5 rounded bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                      Role: {user.role}
                    </span>
                  </div>
                </div>

                {(user.role === 'teacher' || user.role === 'admin') && (
                  <>
                    <div className="px-2 py-1.5 text-[10px] uppercase font-bold text-slate-400 tracking-wider">
                      Switch View Perspective
                    </div>

                    <button
                      onClick={() => {
                        onSwitchRole('student');
                        setShowProfileMenu(false);
                        onNavigate('dashboard');
                      }}
                      className="w-full text-left px-3 py-1.5 text-xs flex items-center gap-2 text-slate-300 hover:bg-slate-700/60"
                    >
                      <User className="w-3.5 h-3.5 text-indigo-400" />
                      <span>Student View</span>
                    </button>

                    <button
                      onClick={() => {
                        onSwitchRole('teacher');
                        setShowProfileMenu(false);
                      }}
                      className="w-full text-left px-3 py-1.5 text-xs flex items-center gap-2 text-slate-300 hover:bg-slate-700/60"
                    >
                      <GraduationCap className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Teacher LMS View</span>
                    </button>

                    {user.role === 'admin' && (
                      <button
                        onClick={() => {
                          onSwitchRole('admin');
                          setShowProfileMenu(false);
                        }}
                        className="w-full text-left px-3 py-1.5 text-xs flex items-center gap-2 text-slate-300 hover:bg-slate-700/60"
                      >
                        <Shield className="w-3.5 h-3.5 text-purple-400" />
                        <span>Admin Dashboard</span>
                      </button>
                    )}
                  </>
                )}

                <div className="border-t border-slate-700/60 mt-1 pt-1">
                  <button
                    onClick={() => {
                      setShowProfileMenu(false);
                      if (onLogout) {
                        onLogout();
                      } else {
                        onOpenAuth();
                      }
                    }}
                    className="w-full text-left px-3 py-1.5 text-xs text-rose-400 hover:bg-slate-700/60 flex items-center gap-2 font-medium"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>Log Out</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
