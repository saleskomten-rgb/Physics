import React, { useState, useRef, useEffect } from 'react';
import { X, User, GraduationCap, Sparkles, Mail, Lock, Phone, AlertCircle, Shield, Loader2, BookOpen } from 'lucide-react';
import { UserProfile, EducationLevel, LanguagePreference } from '../types';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLogin: (profile: UserProfile, token: string) => void;
  isDismissible?: boolean;
  isAdminRevealed?: boolean;
  initialTab?: 'student_login' | 'teacher_login' | 'admin_login' | 'student_register' | 'teacher_register';
  onAdminRevealedChange?: (revealed: boolean) => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
  onLogin,
  isDismissible = true,
  isAdminRevealed = false,
  initialTab,
  onAdminRevealedChange,
}) => {
  const [adminRevealed, setAdminRevealed] = useState(isAdminRevealed);
  const [tab, setTab] = useState<
    'student_login' | 'teacher_login' | 'admin_login' | 'student_register' | 'teacher_register'
  >(initialTab || (isAdminRevealed ? 'admin_login' : 'student_login'));

  // Sync when prop updates
  useEffect(() => {
    if (isAdminRevealed) {
      setAdminRevealed(true);
      setTab('admin_login');
    }
  }, [isAdminRevealed]);

  useEffect(() => {
    if (initialTab) {
      setTab(initialTab);
    }
  }, [initialTab]);

  // Form states
  const [name, setName] = useState('');
  const [identifier, setIdentifier] = useState('');
  const [email, setEmail] = useState('');
  const [mobile, setMobile] = useState('');
  const [password, setPassword] = useState('');
  const [classLevel, setClassLevel] = useState<EducationLevel>('Class 12');
  const [board, setBoard] = useState('CBSE');
  const [examTarget, setExamTarget] = useState('JEE Main & Advanced 2026');
  const [teacherSpecialization, setTeacherSpecialization] = useState('Senior Physics Faculty (JEE / NEET)');
  const [preferredLanguage, setPreferredLanguage] = useState<LanguagePreference>('Hinglish');

  // UI status
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Discreet 3-click logo detection on the modal logo
  const modalLogoClicksRef = useRef<number[]>([]);
  const handleModalLogoClick = () => {
    const now = Date.now();
    const recent = [...modalLogoClicksRef.current.filter((t) => now - t < 1500), now];
    modalLogoClicksRef.current = recent;
    if (recent.length >= 3) {
      modalLogoClicksRef.current = [];
      setAdminRevealed(true);
      setTab('admin_login');
      setErrorMessage(null);
      onAdminRevealedChange?.(true);
    }
  };

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setErrorMessage(null);

    try {
      if (tab.includes('login')) {
        const roleHint = tab === 'teacher_login' ? 'teacher' : tab === 'admin_login' ? 'admin' : 'student';
        const res = await fetch('/api/auth/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            identifier: identifier.trim(),
            password,
            roleHint,
          }),
        });
        const data = await res.json();
        if (!res.ok) {
          throw new Error(data.error || 'Authentication failed. Please verify credentials.');
        }
        localStorage.setItem('physics_auth_token', data.token);
        onLogin(data.user, data.token);
        onClose();
      } else {
        // Registration (Student or Teacher only; public Admin registration is strictly prohibited)
        const isTeacherReg = tab === 'teacher_register';
        const res = await fetch('/api/auth/register', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: name.trim(),
            email: email.trim(),
            mobile: mobile.trim(),
            password,
            role: isTeacherReg ? 'teacher' : 'student',
            classLevel: isTeacherReg ? 'Class 12' : classLevel,
            board: isTeacherReg ? 'CBSE' : board,
            examTarget: isTeacherReg ? teacherSpecialization : examTarget,
            preferredLanguage,
          }),
        });
        const data = await res.json();
        if (!res.ok) {
          throw new Error(data.error || 'Registration failed. Please check your details.');
        }
        localStorage.setItem('physics_auth_token', data.token);
        onLogin(data.user, data.token);
        onClose();
      }
    } catch (err: any) {
      setErrorMessage(err.message || 'Authentication error.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/85 backdrop-blur-md animate-in fade-in"
      onClick={() => {
        if (isDismissible) onClose();
      }}
    >
      <div
        className="bg-slate-900 border border-slate-700 w-full max-w-lg rounded-2xl shadow-2xl overflow-hidden text-slate-100 relative"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header with brand logo (supports 3-click reveal) */}
        <div className="p-5 sm:p-6 bg-gradient-to-r from-amber-500/10 via-indigo-950/50 to-slate-900 border-b border-slate-800 flex items-center justify-between">
          <div
            onClick={handleModalLogoClick}
            className="flex items-center gap-3 cursor-pointer select-none group"
            title="Physics by Manju Mam"
          >
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
              <Sparkles className="w-5 h-5 text-amber-400" />
            </div>
            <div>
              <h3 className="font-bold text-base sm:text-lg text-white">Physics by Manju Mam</h3>
              <p className="text-xs text-slate-400">Classroom to Space Authentication</p>
            </div>
          </div>
          {isDismissible && (
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition"
              title="Close"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Tab switcher: shows Student & Teacher by default; Admin only when revealed */}
        <div
          className={`grid ${
            adminRevealed ? 'grid-cols-3' : 'grid-cols-2'
          } bg-slate-800/60 p-1 border-b border-slate-800 text-xs font-semibold text-center`}
        >
          <button
            type="button"
            onClick={() => {
              setTab(tab.includes('register') ? 'student_register' : 'student_login');
              setErrorMessage(null);
            }}
            className={`py-2 rounded-lg flex items-center justify-center gap-1.5 transition ${
              tab.startsWith('student')
                ? 'bg-amber-500 text-slate-950 shadow-md font-bold'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <User className="w-3.5 h-3.5" />
            <span>Student</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setTab(tab.includes('register') ? 'teacher_register' : 'teacher_login');
              setErrorMessage(null);
            }}
            className={`py-2 rounded-lg flex items-center justify-center gap-1.5 transition ${
              tab.startsWith('teacher')
                ? 'bg-amber-500 text-slate-950 shadow-md font-bold'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <GraduationCap className="w-3.5 h-3.5" />
            <span>Teacher</span>
          </button>
          {adminRevealed && (
            <button
              type="button"
              onClick={() => {
                setTab('admin_login');
                setErrorMessage(null);
              }}
              className={`py-2 rounded-lg flex items-center justify-center gap-1.5 transition ${
                tab === 'admin_login'
                  ? 'bg-purple-600 text-white shadow-md font-bold'
                  : 'text-purple-300/70 hover:text-purple-200 hover:bg-slate-800'
              }`}
            >
              <Shield className="w-3.5 h-3.5 text-purple-300" />
              <span>Admin</span>
            </button>
          )}
        </div>

        {/* Error notification banner */}
        {errorMessage && (
          <div className="mx-6 mt-4 p-3 rounded-xl bg-rose-950/80 border border-rose-800 text-rose-200 text-xs flex items-center gap-2 animate-in fade-in">
            <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
            <span>{errorMessage}</span>
          </div>
        )}

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[60vh] overflow-y-auto">
          <div className="flex items-center justify-between text-xs mb-1">
            <span className="font-bold text-slate-200">
              {tab === 'student_login' && 'Student Login (Mobile or Email)'}
              {tab === 'teacher_login' && 'Teacher LMS Login (Mobile or Email)'}
              {tab === 'admin_login' && 'Administrator Secure Sign-In'}
              {tab === 'student_register' && 'Register New Student Account'}
              {tab === 'teacher_register' && 'Register Teacher Account'}
            </span>
            {tab !== 'admin_login' && (
              <button
                type="button"
                onClick={() => {
                  setErrorMessage(null);
                  if (tab === 'student_login') setTab('student_register');
                  else if (tab === 'student_register') setTab('student_login');
                  else if (tab === 'teacher_login') setTab('teacher_register');
                  else setTab('teacher_login');
                }}
                className="text-amber-400 hover:underline text-xs font-semibold"
              >
                {tab.includes('login') ? 'Create account' : 'Existing account? Login'}
              </button>
            )}
          </div>

          {tab === 'admin_login' && (
            <p className="text-[11px] text-slate-400">
              Enter your authorized Administrator credentials to access platform controls.
            </p>
          )}

          {tab.includes('register') ? (
            <>
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Full Name</label>
                <div className="relative">
                  <User className="w-4 h-4 absolute left-3 top-3 text-slate-500" />
                  <input
                    type="text"
                    required
                    placeholder={tab === 'teacher_register' ? 'e.g. Dr. Ramesh Gupta' : 'e.g. Rahul Sharma'}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl pl-9 pr-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">Mobile Number</label>
                  <div className="relative">
                    <Phone className="w-4 h-4 absolute left-3 top-3 text-slate-500" />
                    <input
                      type="tel"
                      required
                      placeholder="+91 9876543210"
                      value={mobile}
                      onChange={(e) => setMobile(e.target.value)}
                      className="w-full bg-slate-800 border border-slate-700 rounded-xl pl-9 pr-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">Email Address</label>
                  <div className="relative">
                    <Mail className="w-4 h-4 absolute left-3 top-3 text-slate-500" />
                    <input
                      type="email"
                      required
                      placeholder={tab === 'teacher_register' ? 'teacher@example.com' : 'student@example.com'}
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-slate-800 border border-slate-700 rounded-xl pl-9 pr-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-500"
                    />
                  </div>
                </div>
              </div>
            </>
          ) : (
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">
                Mobile Number or Email Address
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 absolute left-3 top-3 text-slate-500" />
                <input
                  type="text"
                  required
                  placeholder={
                    tab === 'admin_login'
                      ? 'e.g. admin@physicsbymanju.edu or Mobile'
                      : 'e.g. +91 9876543210 or email'
                  }
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl pl-9 pr-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-500"
                />
              </div>
            </div>
          )}

          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1">Password</label>
            <div className="relative">
              <Lock className="w-4 h-4 absolute left-3 top-3 text-slate-500" />
              <input
                type="password"
                required
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-slate-800 border border-slate-700 rounded-xl pl-9 pr-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-500"
              />
            </div>
          </div>

          {/* Student Registration specifics */}
          {tab === 'student_register' && (
            <>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">Class / Target</label>
                  <select
                    value={classLevel}
                    onChange={(e) => setClassLevel(e.target.value as EducationLevel)}
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-500"
                  >
                    <option value="Class 9">Class 9</option>
                    <option value="Class 10">Class 10</option>
                    <option value="Class 11">Class 11</option>
                    <option value="Class 12">Class 12</option>
                    <option value="JEE Main">JEE Main</option>
                    <option value="JEE Advanced">JEE Advanced</option>
                    <option value="NEET">NEET</option>
                    <option value="CUET">CUET</option>
                    <option value="B.Sc.">B.Sc. Physics</option>
                    <option value="M.Sc.">M.Sc. Physics</option>
                    <option value="Research / Advanced">Research / Space</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">Board</label>
                  <select
                    value={board}
                    onChange={(e) => setBoard(e.target.value)}
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-500"
                  >
                    <option value="CBSE">CBSE</option>
                    <option value="ICSE / ISC">ICSE / ISC</option>
                    <option value="State Board">State Board</option>
                    <option value="IB / Cambridge">IB / Cambridge</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">Exam Goal</label>
                  <input
                    type="text"
                    placeholder="e.g. JEE 2026 / Boards"
                    value={examTarget}
                    onChange={(e) => setExamTarget(e.target.value)}
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">Language</label>
                  <select
                    value={preferredLanguage}
                    onChange={(e) => setPreferredLanguage(e.target.value as LanguagePreference)}
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-500"
                  >
                    <option value="Hinglish">Hinglish (Hindi + English)</option>
                    <option value="English">English</option>
                    <option value="Hindi">Hindi (हिंदी)</option>
                  </select>
                </div>
              </div>
            </>
          )}

          {/* Teacher Registration specifics */}
          {tab === 'teacher_register' && (
            <>
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Teaching Specialization</label>
                <div className="relative">
                  <BookOpen className="w-4 h-4 absolute left-3 top-3 text-slate-500" />
                  <input
                    type="text"
                    required
                    placeholder="e.g. Senior Physics Faculty (JEE / NEET / Boards)"
                    value={teacherSpecialization}
                    onChange={(e) => setTeacherSpecialization(e.target.value)}
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl pl-9 pr-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Preferred Teaching Language</label>
                <select
                  value={preferredLanguage}
                  onChange={(e) => setPreferredLanguage(e.target.value as LanguagePreference)}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-500"
                >
                  <option value="Hinglish">Hinglish (Hindi + English)</option>
                  <option value="English">English</option>
                  <option value="Hindi">Hindi (हिंदी)</option>
                </select>
              </div>
            </>
          )}

          <button
            type="submit"
            disabled={isLoading}
            className={`w-full py-2.5 rounded-xl text-xs font-bold shadow-lg transition mt-2 flex items-center justify-center gap-2 disabled:opacity-60 ${
              tab === 'admin_login'
                ? 'bg-purple-600 hover:bg-purple-500 text-white shadow-purple-900/30'
                : 'bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 shadow-amber-500/20'
            }`}
          >
            {isLoading && <Loader2 className="w-4 h-4 animate-spin" />}
            <span>
              {tab === 'admin_login'
                ? 'Sign In as Administrator'
                : tab.includes('login')
                ? 'Sign In & Access Platform'
                : 'Complete Registration & Continue'}
            </span>
          </button>
        </form>

        {/* Clean Footer without demo credentials or bypass buttons */}
        <div className="px-6 py-3 bg-slate-950/80 border-t border-slate-800/80 text-[11px] text-center text-slate-400">
          Physics by Manju Mam • Learn Physics. Understand the Concept. Master the Application.
        </div>
      </div>
    </div>
  );
};
