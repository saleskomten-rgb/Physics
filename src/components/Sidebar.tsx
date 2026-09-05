import React from 'react';
import {
  LayoutDashboard,
  GraduationCap,
  BookOpen,
  Calculator,
  FileCode2,
  FlaskConical,
  GitFork,
  HelpCircle,
  Telescope,
  TrendingUp,
  UserCheck,
  ShieldAlert,
} from 'lucide-react';
import { UserRole } from '../types';

interface SidebarProps {
  activeView: string;
  onNavigate: (view: string) => void;
  userRole: UserRole;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeView,
  onNavigate,
  userRole,
}) => {
  const studentNavItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'ai-tutor', label: 'AI Tutor', icon: GraduationCap, badge: 'Live AI' },
    { id: 'learn', label: 'Learn & Courses', icon: BookOpen },
    { id: 'numerical', label: 'Numerical Solver', icon: Calculator },
    { id: 'derivations', label: 'Derivations', icon: FileCode2 },
    { id: 'virtual-lab', label: 'Virtual Lab', icon: FlaskConical, badge: 'Interactive' },
    { id: 'concept-graph', label: 'Concept Graph', icon: GitFork },
    { id: 'quizzes', label: 'Quiz & Assessment', icon: HelpCircle },
    { id: 'research', label: 'Research & Space', icon: Telescope },
    { id: 'progress', label: 'My Progress', icon: TrendingUp },
  ];

  const teacherNavItems = [
    { id: 'teacher-dashboard', label: 'Teacher LMS Overview', icon: UserCheck },
    { id: 'teacher-courses', label: 'Manage Courses & Notes', icon: BookOpen },
    { id: 'teacher-questions', label: 'Review Student Doubts', icon: HelpCircle, badge: 'Tickets' },
    { id: 'teacher-quizzes', label: 'Quiz Bank & Builder', icon: GraduationCap },
    { id: 'ai-tutor', label: 'AI Tutor (Test Mode)', icon: FlaskConical },
  ];

  const adminNavItems = [
    { id: 'teacher-dashboard', label: 'Admin Overview & LMS', icon: UserCheck },
    { id: 'teacher-courses', label: 'Manage Courses & Notes', icon: BookOpen },
    { id: 'teacher-questions', label: 'Review Student Doubts', icon: HelpCircle, badge: 'Tickets' },
    { id: 'teacher-quizzes', label: 'Quiz Bank & Builder', icon: GraduationCap },
    { id: 'ai-tutor', label: 'AI Tutor (Test Mode)', icon: FlaskConical },
  ];

  const items = userRole === 'admin' ? adminNavItems : userRole === 'teacher' ? teacherNavItems : studentNavItems;

  return (
    <aside className="hidden lg:flex flex-col w-64 bg-slate-900 border-r border-slate-800 text-slate-300 p-4 shrink-0 min-h-[calc(100vh-4rem)]">
      <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 px-3 mb-2 flex items-center justify-between">
        <span>
          {userRole === 'admin'
            ? '🛡️ Admin Workspace'
            : userRole === 'teacher'
            ? '👩‍🏫 Teacher Workspace'
            : '🚀 Learning Hub'}
        </span>
        {userRole === 'admin' ? (
          <span className="text-[9px] px-1.5 py-0.5 bg-purple-500/20 text-purple-300 border border-purple-500/30 rounded font-semibold">
            Super Admin
          </span>
        ) : userRole === 'teacher' ? (
          <span className="text-[9px] px-1.5 py-0.5 bg-emerald-500/20 text-emerald-300 rounded font-semibold">
            LMS Active
          </span>
        ) : null}
      </div>

      <nav className="space-y-1 flex-1">
        {items.map((item) => {
          const Icon = item.icon;
          const isActive = activeView === item.id;
          return (
            <button
              key={item.id}
              id={`sidebar-nav-${item.id}`}
              onClick={() => onNavigate(item.id)}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-semibold transition-all group ${
                isActive
                  ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20 font-bold'
                  : 'hover:bg-slate-800 text-slate-300 hover:text-white'
              }`}
            >
              <div className="flex items-center gap-3">
                <Icon
                  className={`w-4 h-4 transition-transform group-hover:scale-110 ${
                    isActive ? 'text-slate-950' : 'text-amber-400'
                  }`}
                />
                <span>{item.label}</span>
              </div>
              {item.badge && (
                <span
                  className={`text-[9px] px-1.5 py-0.5 rounded-full font-bold uppercase ${
                    isActive
                      ? 'bg-slate-950 text-amber-300'
                      : 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/30'
                  }`}
                >
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* View switch shortcut for authorized educators and admins */}
      <div className="pt-4 border-t border-slate-800/80 mt-2">
        {userRole === 'teacher' || userRole === 'admin' ? (
          <button
            onClick={() => onNavigate(activeView === 'dashboard' ? 'teacher-dashboard' : 'dashboard')}
            className="w-full flex items-center gap-2 px-3 py-2 rounded-lg bg-slate-800/60 hover:bg-slate-800 text-slate-400 hover:text-slate-200 text-xs border border-slate-800 transition"
          >
            <LayoutDashboard className="w-3.5 h-3.5 text-amber-400" />
            <span>
              {activeView === 'dashboard'
                ? userRole === 'admin'
                  ? 'Return to Admin LMS'
                  : 'Return to Teacher LMS'
                : 'Preview as Student'}
            </span>
          </button>
        ) : null}

        <div className="mt-3 p-3 rounded-xl bg-gradient-to-br from-indigo-950/40 via-slate-900 to-amber-950/20 border border-slate-800 text-center">
          <p className="text-[11px] font-bold text-amber-300">Physics by Manju Mam</p>
          <p className="text-[10px] text-slate-400 mt-0.5">From Classroom to Space</p>
        </div>
      </div>
    </aside>
  );
};
