import React, { useState, useEffect } from 'react';
import {
  HelpCircle,
  Clock,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  ArrowRight,
  RotateCcw,
  Sparkles,
  Award,
  Zap,
  TrendingUp,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { SAMPLE_QUIZZES } from '../data/physicsData';
import { Quiz, QuizQuestion, UserProfile } from '../types';

interface QuizViewProps {
  user: UserProfile;
  onAskAI: (query: string) => void;
  onQuizCompleted?: (score: number, total: number, topic: string) => void;
}

export const QuizView: React.FC<QuizViewProps> = ({ user, onAskAI, onQuizCompleted }) => {
  const [activeQuiz, setActiveQuiz] = useState<Quiz>(SAMPLE_QUIZZES[0]);
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<{ [key: string]: number }>({});
  const [showExplanation, setShowExplanation] = useState(false);
  const [isQuizSubmitted, setIsQuizSubmitted] = useState(false);
  const [timeLeft, setTimeLeft] = useState(600); // 10 minutes
  const [isTimerRunning, setIsTimerRunning] = useState(true);

  const [customTopic, setCustomTopic] = useState('');
  const [isGeneratingQuiz, setIsGeneratingQuiz] = useState(false);

  const currentQuestion = activeQuiz.questions[currentQuestionIdx];

  // Timer Countdown
  useEffect(() => {
    if (!isTimerRunning || isQuizSubmitted) return;
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          handleSubmitQuiz();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [isTimerRunning, isQuizSubmitted]);

  const handleSelectOption = (optionIndex: number) => {
    if (isQuizSubmitted) return;
    setSelectedAnswers({
      ...selectedAnswers,
      [currentQuestion.id]: optionIndex,
    });
    setShowExplanation(true);
  };

  const handleNext = () => {
    setShowExplanation(false);
    if (currentQuestionIdx < activeQuiz.questions.length - 1) {
      setCurrentQuestionIdx(currentQuestionIdx + 1);
    } else {
      handleSubmitQuiz();
    }
  };

  const handleSubmitQuiz = () => {
    setIsQuizSubmitted(true);
    setIsTimerRunning(false);

    // Calculate score
    let score = 0;
    activeQuiz.questions.forEach((q) => {
      if (selectedAnswers[q.id] === q.correctOptionIndex) {
        score += 1;
      }
    });

    if (score / activeQuiz.questions.length >= 0.7) {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
      });
    }

    if (onQuizCompleted) {
      onQuizCompleted(score, activeQuiz.questions.length, activeQuiz.title);
    }
  };

  const handleRestart = (quiz: Quiz) => {
    setActiveQuiz(quiz);
    setCurrentQuestionIdx(0);
    setSelectedAnswers({});
    setShowExplanation(false);
    setIsQuizSubmitted(false);
    setTimeLeft(quiz.durationMinutes * 60);
    setIsTimerRunning(true);
  };

  const handleGenerateAIQuiz = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!customTopic.trim()) return;

    setIsGeneratingQuiz(true);
    try {
      const res = await fetch('/api/quiz/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          topic: customTopic,
          difficulty: 'Intermediate',
          count: 4,
          studentProfile: user,
        }),
      });
      const data = await res.json();
      const generated = data.quiz || (data.questions ? data : null);
      if (generated) {
        handleRestart(generated);
      }
    } catch (err) {
      console.error(err);
      alert('Could not generate custom quiz. Please try again.');
    } finally {
      setIsGeneratingQuiz(false);
    }
  };

  // Score Calculation
  const totalQuestions = activeQuiz.questions.length;
  const correctCount = activeQuiz.questions.filter(
    (q) => selectedAnswers[q.id] === q.correctOptionIndex
  ).length;
  const scorePercent = Math.round((correctCount / totalQuestions) * 100);

  const formatTimer = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-in fade-in">
      {/* Header */}
      <div className="p-6 bg-slate-900 border border-slate-800 rounded-3xl shadow-xl flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-amber-500 to-orange-500 flex items-center justify-center font-bold text-slate-950 shadow-lg shadow-amber-500/20">
            <HelpCircle className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-white">Quiz & Assessment Engine</h1>
            <p className="text-xs text-slate-400">
              MCQs, Assertion-Reasons & Numericals with instant step-by-step physical reasoning.
            </p>
          </div>
        </div>

        {/* Timer Box */}
        <div className="flex items-center gap-2 bg-slate-950 px-4 py-2 rounded-2xl border border-slate-800 text-xs font-bold text-amber-400">
          <Clock className="w-4 h-4" />
          <span className="font-mono text-sm">{formatTimer(timeLeft)}</span>
        </div>
      </div>

      {/* Quiz Library Selector & AI Generator */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Curated Selectors */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 flex items-center justify-between">
          <div>
            <p className="text-[10px] uppercase font-bold text-amber-400">Curated Chapter Tests</p>
            <p className="text-xs font-bold text-white mt-0.5">{activeQuiz.title}</p>
          </div>
          <div className="flex gap-1.5">
            {SAMPLE_QUIZZES.map((q) => (
              <button
                key={q.id}
                onClick={() => handleRestart(q)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition ${
                  activeQuiz.id === q.id
                    ? 'bg-amber-500 text-slate-950'
                    : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                }`}
              >
                {q.chapter.split(' ')[0]}
              </button>
            ))}
          </div>
        </div>

        {/* AI Custom Quiz Prompt */}
        <form
          onSubmit={handleGenerateAIQuiz}
          className="bg-slate-900 border border-slate-800 rounded-2xl p-3 flex items-center gap-2"
        >
          <input
            type="text"
            value={customTopic}
            onChange={(e) => setCustomTopic(e.target.value)}
            placeholder="Generate test for any topic, e.g., 'Capacitors'..."
            className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-3 py-1.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-500"
          />
          <button
            type="submit"
            disabled={isGeneratingQuiz || !customTopic.trim()}
            className="px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold shrink-0 transition disabled:opacity-50"
          >
            {isGeneratingQuiz ? 'Building...' : 'AI Generate'}
          </button>
        </form>
      </div>

      {/* Main Question Card OR Results Card */}
      {!isQuizSubmitted ? (
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xl space-y-6">
          {/* Progress Header */}
          <div className="flex items-center justify-between text-xs text-slate-400 border-b border-slate-800 pb-3">
            <span className="font-bold text-amber-400">
              Question {currentQuestionIdx + 1} of {totalQuestions}
            </span>
            <span className="px-2.5 py-0.5 rounded-full bg-slate-800 text-slate-300 font-semibold">
              {currentQuestion.type} • {currentQuestion.difficulty}
            </span>
          </div>

          {/* Question Text */}
          <div className="space-y-3">
            <h2 className="text-base sm:text-lg font-bold text-white leading-snug">
              {currentQuestion.question}
            </h2>
          </div>

          {/* Options Grid */}
          <div className="space-y-3">
            {currentQuestion.options.map((opt, idx) => {
              const isSelected = selectedAnswers[currentQuestion.id] === idx;
              const isCorrect = idx === currentQuestion.correctOptionIndex;
              const hasAnswered = selectedAnswers[currentQuestion.id] !== undefined;

              let btnStyle = 'bg-slate-950/80 border-slate-800 hover:border-slate-700 text-slate-200';
              if (hasAnswered) {
                if (isCorrect) {
                  btnStyle = 'bg-emerald-950/60 border-emerald-500 text-emerald-200 font-bold';
                } else if (isSelected) {
                  btnStyle = 'bg-rose-950/60 border-rose-500 text-rose-200 font-bold';
                }
              }

              return (
                <button
                  key={idx}
                  onClick={() => handleSelectOption(idx)}
                  className={`w-full p-4 rounded-2xl border text-left text-xs sm:text-sm transition flex items-center justify-between ${btnStyle}`}
                >
                  <div className="flex items-center gap-3">
                    <span className="w-6 h-6 rounded-full bg-slate-800 text-slate-300 flex items-center justify-center text-xs font-bold shrink-0">
                      {String.fromCharCode(65 + idx)}
                    </span>
                    <span>{opt}</span>
                  </div>

                  {hasAnswered && isCorrect && <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />}
                  {hasAnswered && isSelected && !isCorrect && <XCircle className="w-5 h-5 text-rose-400 shrink-0" />}
                </button>
              );
            })}
          </div>

          {/* Real-time Explanation Drawer */}
          {showExplanation && (
            <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800 space-y-2 animate-in fade-in">
              <h3 className="text-xs font-bold text-amber-400 uppercase tracking-wider flex items-center gap-1.5">
                <Sparkles className="w-4 h-4" />
                <span>Step-by-Step Physical Reason:</span>
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                {currentQuestion.explanation}
              </p>
              {currentQuestion.realLifeAnalogy && (
                <p className="text-xs text-emerald-400 pt-1">
                  💡 <strong>Real-Life Context:</strong> {currentQuestion.realLifeAnalogy}
                </p>
              )}
            </div>
          )}

          {/* Nav Controls */}
          <div className="flex items-center justify-between pt-4 border-t border-slate-800">
            <button
              onClick={() => onAskAI(`Explain this quiz question in detail: "${currentQuestion.question}"`)}
              className="text-xs text-indigo-400 hover:text-indigo-300 flex items-center gap-1"
            >
              <Zap className="w-3.5 h-3.5" />
              <span>Ask AI Tutor About This Question</span>
            </button>

            <button
              onClick={handleNext}
              disabled={selectedAnswers[currentQuestion.id] === undefined}
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 font-bold text-xs shadow-md shadow-amber-500/20 disabled:opacity-40 disabled:cursor-not-allowed transition flex items-center gap-2"
            >
              <span>{currentQuestionIdx === totalQuestions - 1 ? 'Submit Test' : 'Next Question'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      ) : (
        /* Results & Diagnosis Scorecard */
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xl space-y-6 text-center animate-in zoom-in-95">
          <div className="w-20 h-20 rounded-3xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center mx-auto text-amber-400 shadow-xl">
            <Award className="w-10 h-10" />
          </div>

          <div>
            <span className="text-xs uppercase font-bold text-amber-400 tracking-wider">Test Completed</span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
              Score: {correctCount} / {totalQuestions} ({scorePercent}%)
            </h2>
            <p className="text-xs text-slate-400 mt-1">
              {scorePercent >= 75
                ? 'Outstanding Mastery! Your conceptual clarity is exam-ready.'
                : 'Good effort! Let us review the weak concepts with Manju Mam.'}
            </p>
          </div>

          {/* Breakdown Pills */}
          <div className="grid grid-cols-3 gap-3 max-w-lg mx-auto text-xs">
            <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
              <p className="text-slate-400">Correct</p>
              <p className="text-lg font-bold text-emerald-400">{correctCount}</p>
            </div>
            <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
              <p className="text-slate-400">Incorrect</p>
              <p className="text-lg font-bold text-rose-400">{totalQuestions - correctCount}</p>
            </div>
            <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
              <p className="text-slate-400">Accuracy</p>
              <p className="text-lg font-bold text-amber-400">{scorePercent}%</p>
            </div>
          </div>

          {/* 1-Click Recovery Recommendation */}
          <div className="p-5 rounded-2xl bg-indigo-950/40 border border-indigo-500/40 max-w-xl mx-auto text-left space-y-3">
            <h3 className="text-xs font-bold text-indigo-300 uppercase tracking-wider flex items-center gap-1.5">
              <TrendingUp className="w-4 h-4 text-amber-400" />
              <span>Personalized Recovery Recommendation:</span>
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              Based on your answers in <strong>{activeQuiz.title}</strong>, we recommend revising the physical difference between rate of flux change and total flux.
            </p>
            <button
              onClick={() =>
                onAskAI(
                  `I just completed the ${activeQuiz.title} test and scored ${scorePercent}%. Please teach me the core concepts where students make mistakes in this chapter.`
                )
              }
              className="w-full py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold shadow transition flex items-center justify-center gap-2"
            >
              <span>1-Click AI Tutoring on Weak Points</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="pt-2">
            <button
              onClick={() => handleRestart(activeQuiz)}
              className="px-5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold border border-slate-700 transition flex items-center gap-2 mx-auto"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Retake Test</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
