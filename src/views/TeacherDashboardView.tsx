import React, { useState } from 'react';
import {
  GraduationCap,
  Sparkles,
  BookOpen,
  HelpCircle,
  CheckCircle2,
  AlertCircle,
  Plus,
  Edit3,
  Trash2,
  Send,
  Sliders,
  TrendingUp,
  Clock,
  ShieldCheck,
  ChevronRight,
} from 'lucide-react';
import { COURSES_DATA, INITIAL_STUDENT_TICKETS, TEACHER_APPROVED_CONTENT } from '../data/physicsData';
import { UserProfile, Course, Chapter, TopicNode, StudentTicket } from '../types';

interface TeacherDashboardViewProps {
  user: UserProfile;
  onAskAI: (query: string) => void;
}

export const TeacherDashboardView: React.FC<TeacherDashboardViewProps> = ({
  user,
  onAskAI,
}) => {
  const [courses, setCourses] = useState<Course[]>(COURSES_DATA);
  const [tickets, setTickets] = useState<StudentTicket[]>(INITIAL_STUDENT_TICKETS);
  const [activeTab, setActiveTab] = useState<'doubts' | 'content' | 'ai_builder'>('doubts');

  // Selected Ticket for Review & Override
  const [selectedTicket, setSelectedTicket] = useState<StudentTicket>(tickets[0]);
  const [teacherFeedbackText, setTeacherFeedbackText] = useState(selectedTicket?.teacherFeedback || '');
  const [isPublishingDoubt, setIsPublishingDoubt] = useState(false);

  // New Content Creator States
  const [newTopicTitle, setNewTopicTitle] = useState('');
  const [newTopicDescription, setNewTopicDescription] = useState('');
  const [newTopicRealLife, setNewTopicRealLife] = useState('');
  const [newTopicFormula, setNewTopicFormula] = useState('');
  const [selectedChapterId, setSelectedChapterId] = useState(COURSES_DATA[0].chapters[0].id);

  const handleApproveTicket = () => {
    setIsPublishingDoubt(true);
    setTimeout(() => {
      setTickets(
        tickets.map((t) =>
          t.id === selectedTicket.id
            ? { ...t, status: 'Corrected & Published', teacherFeedback: teacherFeedbackText }
            : t
        )
      );
      setIsPublishingDoubt(false);
      alert('Teacher explanation successfully approved and published to the student knowledge base!');
    }, 400);
  };

  const handleCreateTopic = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTopicTitle.trim() || !newTopicDescription.trim()) return;

    const newTopic: TopicNode = {
      id: `node_${Date.now()}`,
      title: newTopicTitle,
      chapterId: selectedChapterId,
      description: newTopicDescription,
      formula: newTopicFormula || undefined,
      realLifeExample: newTopicRealLife || 'Applied across modern engineering and industry.',
      prerequisites: ['Basic Physics Vectors', 'Calculus fundamentals'],
      subtopics: ['Core Theory', 'Exam Problem Solving'],
      difficulty: 'Medium',
    };

    const updatedCourses = courses.map((c) => ({
      ...c,
      chapters: c.chapters.map((ch) =>
        ch.id === selectedChapterId
          ? { ...ch, nodes: [...ch.nodes, newTopic] }
          : ch
      ),
    }));

    setCourses(updatedCourses);
    setNewTopicTitle('');
    setNewTopicDescription('');
    setNewTopicRealLife('');
    setNewTopicFormula('');
    alert('Topic added and published with Teacher-Approved status!');
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6 animate-in fade-in">
      {/* Teacher Welcome Header */}
      <div className="p-6 bg-gradient-to-r from-emerald-950/80 via-slate-900 to-indigo-950/60 border border-slate-800 rounded-3xl shadow-xl flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-emerald-500 to-teal-600 flex items-center justify-center font-bold text-white shadow-lg shadow-emerald-500/20 text-xl">
            👩‍🏫
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl sm:text-2xl font-bold text-white">Teacher LMS: Welcome, Manju Mam</h1>
              <span className="text-[10px] uppercase font-bold px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                Authoritative Master
              </span>
            </div>
            <p className="text-xs text-slate-300 mt-0.5">
              Review AI pedagogical output, verify curriculum accuracy, and publish teacher-approved explanations.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold px-3 py-1.5 rounded-xl bg-slate-900/80 border border-slate-700 text-emerald-400 flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4" />
            <span>Teacher Override Active</span>
          </span>
        </div>
      </div>

      {/* LMS Metrics Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 shadow-lg">
          <div className="flex items-center gap-2 text-slate-400 text-xs mb-1">
            <GraduationCap className="w-4 h-4 text-emerald-400" />
            <span>Active Students</span>
          </div>
          <p className="text-2xl font-extrabold text-white">1,420</p>
          <p className="text-[10px] text-emerald-400 mt-1">Class 11, 12, JEE & NEET</p>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 shadow-lg">
          <div className="flex items-center gap-2 text-slate-400 text-xs mb-1">
            <HelpCircle className="w-4 h-4 text-amber-400" />
            <span>Pending Tickets</span>
          </div>
          <p className="text-2xl font-extrabold text-amber-400">
            {tickets.filter((t) => t.status === 'Pending Review').length}
          </p>
          <p className="text-[10px] text-slate-400 mt-1">Ready for Teacher Review</p>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 shadow-lg">
          <div className="flex items-center gap-2 text-slate-400 text-xs mb-1">
            <BookOpen className="w-4 h-4 text-indigo-400" />
            <span>Curriculum Topics</span>
          </div>
          <p className="text-2xl font-extrabold text-white">
            {courses.flatMap((c) => c.chapters).flatMap((ch) => ch.nodes).length}
          </p>
          <p className="text-[10px] text-indigo-300 mt-1">100% Teacher-Approved</p>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 shadow-lg">
          <div className="flex items-center gap-2 text-slate-400 text-xs mb-1">
            <Sparkles className="w-4 h-4 text-purple-400" />
            <span>AI Tutor Accuracy</span>
          </div>
          <p className="text-2xl font-extrabold text-white">99.4%</p>
          <p className="text-[10px] text-purple-300 mt-1">Pedagogical Guardrails</p>
        </div>
      </div>

      {/* Tabs Switcher */}
      <div className="flex items-center gap-2 border-b border-slate-800 pb-2">
        <button
          onClick={() => setActiveTab('doubts')}
          className={`px-4 py-2 rounded-2xl text-xs font-bold transition ${
            activeTab === 'doubts'
              ? 'bg-amber-500 text-slate-950 shadow'
              : 'bg-slate-900 text-slate-300 hover:bg-slate-800'
          }`}
        >
          Review Student Doubts & AI Override ({tickets.length})
        </button>

        <button
          onClick={() => setActiveTab('content')}
          className={`px-4 py-2 rounded-2xl text-xs font-bold transition ${
            activeTab === 'content'
              ? 'bg-amber-500 text-slate-950 shadow'
              : 'bg-slate-900 text-slate-300 hover:bg-slate-800'
          }`}
        >
          Create & Manage Curriculum Topics
        </button>
      </div>

      {/* TAB 1: Student Doubts & AI Override */}
      {activeTab === 'doubts' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Ticket List */}
          <div className="lg:col-span-5 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Student Doubts & AI Escalations:
            </h3>

            {tickets.map((t) => (
              <div
                key={t.id}
                onClick={() => {
                  setSelectedTicket(t);
                  setTeacherFeedbackText(t.teacherFeedback || '');
                }}
                className={`p-4 rounded-2xl border cursor-pointer transition space-y-1.5 ${
                  selectedTicket.id === t.id
                    ? 'bg-amber-500/10 border-amber-500/80 shadow'
                    : 'bg-slate-900/80 border-slate-800 hover:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between text-[10px] uppercase font-bold text-slate-400">
                  <span className="text-indigo-400">{t.topic}</span>
                  <span
                    className={`px-2 py-0.5 rounded-full font-bold ${
                      t.status === 'Corrected & Published'
                        ? 'bg-emerald-500/20 text-emerald-300'
                        : 'bg-amber-500/20 text-amber-300'
                    }`}
                  >
                    {t.status}
                  </span>
                </div>
                <h4 className="font-bold text-xs text-white line-clamp-2">"{t.question}"</h4>
                <p className="text-[10px] text-slate-400">
                  Student: {t.studentName} ({t.studentClass}) • {t.timestamp}
                </p>
              </div>
            ))}
          </div>

          {/* Doubt Verification & Teacher Edit */}
          <div className="lg:col-span-7">
            <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-5">
              <div className="border-b border-slate-800 pb-3">
                <span className="text-[10px] uppercase font-bold text-amber-400">
                  {selectedTicket.topic} • {selectedTicket.studentClass}
                </span>
                <h3 className="text-base font-bold text-white mt-0.5">
                  "{selectedTicket.question}"
                </h3>
                <p className="text-xs text-slate-400 mt-1">Asked by {selectedTicket.studentName}</p>
              </div>

              {/* AI Draft Response */}
              <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-2">
                <span className="text-[10px] uppercase font-bold text-purple-400 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" />
                  Initial AI Pedagogical Explanation:
                </span>
                <p className="text-xs text-slate-300 leading-relaxed bg-slate-900 p-3 rounded-xl border border-slate-800">
                  {selectedTicket.aiResponse}
                </p>
              </div>

              {/* Teacher Override Editor */}
              <div className="space-y-2">
                <label className="block text-xs font-bold text-emerald-400">
                  👩‍🏫 Manju Mam's Authoritative Approved Answer & Feedback:
                </label>
                <textarea
                  rows={4}
                  value={teacherFeedbackText}
                  onChange={(e) => setTeacherFeedbackText(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-700 focus:border-emerald-500 rounded-2xl p-3 text-xs text-white focus:outline-none transition"
                  placeholder="Add teacher tips, extra intuition, or corrections here..."
                />
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-slate-800">
                <button
                  onClick={() => onAskAI(`Explain this student doubt for a teacher review: ${selectedTicket.question}`)}
                  className="text-xs text-indigo-400 hover:text-indigo-300"
                >
                  Re-test with Gemini AI
                </button>

                <button
                  onClick={handleApproveTicket}
                  disabled={isPublishingDoubt}
                  className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-md transition flex items-center gap-2"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>{isPublishingDoubt ? 'Publishing...' : 'Approve & Push to Knowledge Base'}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: Curriculum Creator */}
      {activeTab === 'content' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Form */}
          <div className="lg:col-span-7 bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xl space-y-4">
            <h3 className="text-base font-bold text-white flex items-center gap-2 border-b border-slate-800 pb-3">
              <Plus className="w-4 h-4 text-emerald-400" />
              <span>Create New Teacher-Approved Topic</span>
            </h3>

            <form onSubmit={handleCreateTopic} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1">Target Chapter</label>
                <select
                  value={selectedChapterId}
                  onChange={(e) => setSelectedChapterId(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-xs text-white focus:outline-none focus:border-amber-500"
                >
                  {COURSES_DATA.flatMap((c) => c.chapters).map((ch) => (
                    <option key={ch.id} value={ch.id}>
                      {ch.title}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1">Topic Title</label>
                <input
                  type="text"
                  required
                  value={newTopicTitle}
                  onChange={(e) => setNewTopicTitle(e.target.value)}
                  placeholder="e.g. Eddy Currents and Magnetic Braking"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-xs text-white focus:outline-none focus:border-amber-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1">Core Concept Note</label>
                <textarea
                  rows={3}
                  required
                  value={newTopicDescription}
                  onChange={(e) => setNewTopicDescription(e.target.value)}
                  placeholder="Explain the physical concept step-by-step..."
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-xs text-white focus:outline-none focus:border-amber-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1">
                  Mandatory Real-Life Connection
                </label>
                <input
                  type="text"
                  value={newTopicRealLife}
                  onChange={(e) => setNewTopicRealLife(e.target.value)}
                  placeholder="e.g. Bullet train electromagnetic brakes and induction furnaces."
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-xs text-white focus:outline-none focus:border-amber-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1">Key Formula</label>
                <input
                  type="text"
                  value={newTopicFormula}
                  onChange={(e) => setNewTopicFormula(e.target.value)}
                  placeholder="e.g. e = -dΦ/dt"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-xs text-white focus:outline-none focus:border-amber-500 font-mono"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold text-xs shadow-lg transition"
              >
                Publish Topic as Teacher-Approved
              </button>
            </form>
          </div>

          {/* Current Curriculum Overview */}
          <div className="lg:col-span-5 bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-4">
            <h3 className="text-sm font-bold text-slate-200 border-b border-slate-800 pb-3">
              Published Curriculum Topics Summary
            </h3>
            <div className="space-y-2 max-h-[400px] overflow-y-auto pr-1">
              {courses.flatMap((c) => c.chapters).flatMap((ch) => ch.nodes).map((node) => (
                <div key={node.id} className="p-3 bg-slate-950 rounded-xl border border-slate-800/80 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-white">{node.title}</span>
                    <span className="text-[9px] px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-semibold">
                      Published
                    </span>
                  </div>
                  <p className="text-slate-400 text-[11px] mt-1 line-clamp-1">{node.realLifeExample}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
