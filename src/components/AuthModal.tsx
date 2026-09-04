import React, { useState } from 'react';
import { X, User, GraduationCap, Sparkles, Mail, Lock, Phone, BookCheck, Shield } from 'lucide-react';
import { UserProfile, EducationLevel, LanguagePreference } from '../types';
import { DEFAULT_STUDENT_PROFILE, DEFAULT_TEACHER_PROFILE } from '../data/physicsData';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLogin: (profile: UserProfile) => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose, onLogin }) => {
  const [tab, setTab] = useState<'student_login' | 'teacher_login' | 'student_register' | 'teacher_register'>('student_login');

  // Form states
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [mobile, setMobile] = useState('');
  const [password, setPassword] = useState('');
  const [classLevel, setClassLevel] = useState<EducationLevel>('Class 12');
  const [board, setBoard] = useState('CBSE');
  const [examTarget, setExamTarget] = useState('JEE Main & Advanced 2026');
  const [preferredLanguage, setPreferredLanguage] = useState<LanguagePreference>('Hinglish');

  if (!isOpen) return null;

  const handleQuickStudentLogin = () => {
    onLogin(DEFAULT_STUDENT_PROFILE);
    onClose();
  };

  const handleQuickTeacherLogin = () => {
    onLogin(DEFAULT_TEACHER_PROFILE);
    onClose();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const isTeacher = tab === 'teacher_login' || tab === 'teacher_register';
    const profile: UserProfile = {
      id: `user_${Date.now()}`,
      name: name.trim() || (isTeacher ? 'Manju Mam' : 'Student'),
      email: email.trim() || `${name.toLowerCase().replace(/\s+/g, '') || 'user'}@physicsbymanju.edu`,
      role: isTeacher ? 'teacher' : 'student',
      mobile: mobile.trim() || undefined,
      classLevel: isTeacher ? 'Class 12' : classLevel,
      board: board,
      examTarget: examTarget,
      preferredLanguage: preferredLanguage,
      learningLevel: 'Intermediate',
      createdAt: new Date().toISOString(),
    };
    onLogin(profile);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-in fade-in">
      <div className="bg-slate-900 border border-slate-700 w-full max-w-lg rounded-2xl shadow-2xl overflow-hidden text-slate-100 relative">
        {/* Header */}
        <div className="p-6 bg-gradient-to-r from-amber-500/10 via-indigo-950/50 to-slate-900 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-amber-400" />
            </div>
            <div>
              <h3 className="font-bold text-lg text-white">Physics by Manju Mam</h3>
              <p className="text-xs text-slate-400">From Classroom to Space</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab switcher */}
        <div className="grid grid-cols-2 bg-slate-800/60 p-1 border-b border-slate-800 text-xs font-semibold text-center">
          <button
            onClick={() => setTab(tab.includes('register') ? 'student_register' : 'student_login')}
            className={`py-2 rounded-lg flex items-center justify-center gap-2 transition ${
              tab.startsWith('student')
                ? 'bg-amber-500 text-slate-950 shadow-md font-bold'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <User className="w-4 h-4" />
            <span>Student Portal</span>
          </button>
          <button
            onClick={() => setTab(tab.includes('register') ? 'teacher_register' : 'teacher_login')}
            className={`py-2 rounded-lg flex items-center justify-center gap-2 transition ${
              tab.startsWith('teacher')
                ? 'bg-amber-500 text-slate-950 shadow-md font-bold'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <GraduationCap className="w-4 h-4" />
            <span>Teacher Portal</span>
          </button>
        </div>

        {/* Quick Demo Logins Banner */}
        <div className="p-4 bg-indigo-950/40 border-b border-indigo-900/40 flex flex-col sm:flex-row items-center justify-between gap-2">
          <div className="text-xs text-indigo-200">
            <span className="font-bold text-amber-400">⚡ 1-Click Access:</span> Test the platform instantly:
          </div>
          <div className="flex gap-2">
            <button
              onClick={handleQuickStudentLogin}
              className="px-2.5 py-1 rounded-md bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold transition shadow"
            >
              Demo Student
            </button>
            <button
              onClick={handleQuickTeacherLogin}
              className="px-2.5 py-1 rounded-md bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition shadow"
            >
              Teacher (Manju Mam)
            </button>
          </div>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[65vh] overflow-y-auto">
          <div className="flex items-center justify-between text-xs mb-1">
            <span className="font-bold text-slate-200">
              {tab === 'student_login' && 'Student Login'}
              {tab === 'teacher_login' && 'Teacher LMS Login'}
              {tab === 'student_register' && 'Create Student Account'}
              {tab === 'teacher_register' && 'Create Teacher Account'}
            </span>
            <button
              type="button"
              onClick={() => {
                if (tab === 'student_login') setTab('student_register');
                else if (tab === 'student_register') setTab('student_login');
                else if (tab === 'teacher_login') setTab('teacher_register');
                else setTab('teacher_login');
              }}
              className="text-amber-400 hover:underline text-xs"
            >
              {tab.includes('login') ? 'Need an account? Register' : 'Already registered? Login'}
            </button>
          </div>

          {tab.includes('register') && (
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">Full Name</label>
              <div className="relative">
                <User className="w-4 h-4 absolute left-3 top-3 text-slate-500" />
                <input
                  type="text"
                  required
                  placeholder="e.g. Rahul Sharma"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl pl-9 pr-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-500"
                />
              </div>
            </div>
          )}

          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1">Email Address</label>
            <div className="relative">
              <Mail className="w-4 h-4 absolute left-3 top-3 text-slate-500" />
              <input
                type="email"
                required
                placeholder="student@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-slate-800 border border-slate-700 rounded-xl pl-9 pr-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-500"
              />
            </div>
          </div>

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
                  <label className="block text-xs font-medium text-slate-300 mb-1">Teaching Language</label>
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

          <button
            type="submit"
            className="w-full py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 font-bold text-xs shadow-lg shadow-amber-500/20 transition mt-2"
          >
            {tab.includes('login') ? 'Enter Platform' : 'Complete Registration & Start Learning'}
          </button>
        </form>

        {/* Footer */}
        <div className="px-6 py-3 bg-slate-950/60 border-t border-slate-800/80 text-[11px] text-center text-slate-400">
          Physics by Manju Mam • Learn Physics. Understand the Concept. Master the Application.
        </div>
      </div>
    </div>
  );
};
