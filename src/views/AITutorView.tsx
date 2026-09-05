import React, { useState, useRef, useEffect } from 'react';
import {
  Send,
  Camera,
  Mic,
  Volume2,
  VolumeX,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  BookOpen,
  Calculator,
  FileCode2,
  GraduationCap,
  Lightbulb,
  CheckCircle2,
  HelpCircle,
  Zap,
  Image as ImageIcon,
  X,
  Sliders,
  ChevronDown,
  Layers,
  RefreshCw,
  Compass,
} from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { UserProfile, ChatMessage, TeachingLevel, TeachingStyle } from '../types';
import { PhysicsVisualCard, PhysicsDiagramType } from '../components/PhysicsVisualCard';

interface AITutorViewProps {
  user: UserProfile;
  messages: ChatMessage[];
  onSendMessage: (
    text: string,
    imageUrl?: string,
    options?: { level?: TeachingLevel; style?: TeachingStyle }
  ) => void;
  isLoading: boolean;
  onClearHistory: () => void;
  initialQuery?: string;
  initialImagePrompt?: boolean;
}

// Helper to extract text recursively from ReactMarkdown children for equation detection
function getMarkdownNodeText(children: any): string {
  if (typeof children === 'string') return children;
  if (Array.isArray(children)) {
    return children
      .map((c) =>
        typeof c === 'string'
          ? c
          : c?.props?.children
          ? getMarkdownNodeText(c.props.children)
          : ''
      )
      .join('');
  }
  return '';
}

// Helper to determine if a rendered paragraph is an equation block that should have dedicated visual separation
function isEquationBlock(children: any): boolean {
  const t = getMarkdownNodeText(children).trim();
  return (
    (t.startsWith('$$') && (t.endsWith('$$') || t.endsWith('$$.') || t.endsWith('$$,'))) ||
    (t.startsWith('\\[') && (t.endsWith('\\]') || t.endsWith('\\].') || t.endsWith('\\],'))) ||
    /^\[equations?\][.,]?$/i.test(t) ||
    t.startsWith('\\boxed')
  );
}

// Helper to clean technical artifacts and format logical steps into visually separated blocks
function cleanResponseText(text: string): string {
  if (!text) return '';
  let res = text
    .replace(/\[?svgPhysics[^\]\n]*\]?/gi, '')
    .replace(/\[?PPT Concept[^\]\n]*\]?/gi, '')
    .replace(/\[?diagramCode[^\]\n]*\]?/gi, '')
    .replace(/\[?renderDiagram[^\]\n]*\]?/gi, '')
    .replace(/```svg[\s\S]*?```/gi, '');

  res = res.replace(/\r\n/g, '\n');

  // Ensure major section headings (###, ##, #) have blank line separation
  res = res.replace(/([^\n])\n(#{1,4}\s+[^\n]+)/g, '$1\n\n$2');
  res = res.replace(/(#{1,4}\s+[^\n]+)\n([^\n#])/g, '$1\n\n$2');

  // Separate numbered step titles (e.g. "1. Deriving the Equations of Motion") from following text
  // so subsequent lines do not get swallowed into an unformatted continuous block
  res = res.replace(/^(\d+\.\s+[^\n]+)\n([^\n\d])/gm, '$1\n\n$2');

  // Separate display equations and placeholders from preceding text/labels on the same line
  res = res.replace(/([^\n])\s*(\$\$[\s\S]*?\$\$)/g, '$1\n\n$2');
  res = res.replace(/([^\n])\s*(\\\[[\s\S]*?\\\])/g, '$1\n\n$2');
  res = res.replace(/([^\n])\s*(\[(?:equation|equations)\])/gi, '$1\n\n$2');

  // Separate equations and placeholders from subsequent text/clauses on the same line
  res = res.replace(/(\$\$[\s\S]*?\$\$)([.,]?)\s+([A-Za-z\u0900-\u097F][^\n]*)/g, '$1$2\n\n$3');
  res = res.replace(/(\\\[[\s\S]*?\\\])([.,]?)\s+([A-Za-z\u0900-\u097F][^\n]*)/g, '$1$2\n\n$3');
  res = res.replace(/(\[(?:equation|equations)\])([.,]?)\s+([A-Za-z\u0900-\u097F][^\n]*)/gi, '$1$2\n\n$3');

  // Normalize excessive consecutive newlines down to clean double newlines
  res = res.replace(/\n{3,}/g, '\n\n');

  return res.trim();
}

// Helper to detect if a message should render a Physics Visual Diagram
function detectPhysicsVisualType(text: string, intent?: string): PhysicsDiagramType | null {
  const lower = text.toLowerCase();
  if (
    lower.includes('electromagnetic induction') ||
    lower.includes('faraday') ||
    lower.includes('lenz') ||
    lower.includes('magnetic flux') ||
    lower.includes('induced emf') ||
    lower.includes('dynamo') ||
    lower.includes('विद्युत चुंबकीय') ||
    lower.includes('प्रेरण') ||
    lower.includes('फ्लक्स') ||
    (lower.includes('magnet') && lower.includes('coil'))
  ) {
    return 'emi';
  }
  if (
    lower.includes('projectile') ||
    lower.includes('trajectory') ||
    lower.includes('launch angle') ||
    lower.includes('horizontal range') ||
    lower.includes('maximum height') ||
    lower.includes('parabolic') ||
    lower.includes('प्रक्षेप्य')
  ) {
    return 'projectile';
  }
  if (
    lower.includes('glass slab') ||
    lower.includes('lateral shift') ||
    lower.includes('lateral displacement') ||
    (lower.includes('refraction') && lower.includes('slab'))
  ) {
    return 'refraction_slab';
  }
  if (
    lower.includes('convex lens') ||
    lower.includes('lens') ||
    lower.includes('optics') ||
    lower.includes('focal length') ||
    lower.includes('optical center') ||
    lower.includes('principal axis')
  ) {
    return 'optics_lens';
  }
  if (
    lower.includes('inclined plane') ||
    lower.includes('incline') ||
    lower.includes('wedge') ||
    (lower.includes('friction') && lower.includes('slope')) ||
    (lower.includes('block') && lower.includes('incline'))
  ) {
    return 'inclined_plane';
  }
  if (
    lower.includes('satellite') ||
    lower.includes('orbital velocity') ||
    lower.includes('orbit') ||
    lower.includes('escape velocity') ||
    (lower.includes('gravity') && lower.includes('space')) ||
    lower.includes('kepler')
  ) {
    return 'satellite';
  }
  if (
    lower.includes('standing wave') ||
    lower.includes('stationary wave') ||
    lower.includes('node') ||
    lower.includes('antinode') ||
    lower.includes('harmonic') ||
    (lower.includes('wave') && lower.includes('string'))
  ) {
    return 'standing_waves';
  }
  if (
    lower.includes('rc circuit') ||
    lower.includes('capacitor charging') ||
    lower.includes('charging capacitor') ||
    lower.includes('time constant') ||
    lower.includes('tau = rc')
  ) {
    return 'rc_circuit';
  }
  if (
    lower.includes('carnot') ||
    lower.includes('heat engine') ||
    lower.includes('p-v diagram') ||
    lower.includes('isothermal expansion') ||
    lower.includes('adiabatic')
  ) {
    return 'carnot_engine';
  }
  if (
    lower.includes('circular motion') ||
    lower.includes('centripetal') ||
    lower.includes('banking of road')
  ) {
    return 'circular_motion';
  }
  if (
    lower.includes('newton') ||
    lower.includes('brake') ||
    lower.includes('friction') ||
    lower.includes('stopping distance') ||
    lower.includes('free body') ||
    lower.includes('work-energy')
  ) {
    return 'newton';
  }
  return null;
}

export const AITutorView: React.FC<AITutorViewProps> = ({
  user,
  messages,
  onSendMessage,
  isLoading,
  onClearHistory,
  initialQuery,
  initialImagePrompt,
}) => {
  const [inputText, setInputText] = useState('');
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [teachingLevel, setTeachingLevel] = useState<TeachingLevel>(2);
  const [teachingStyle, setTeachingStyle] = useState<TeachingStyle>('Conceptual');
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isPausedSpeech, setIsPausedSpeech] = useState(false);
  const [showStyleControls, setShowStyleControls] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  useEffect(() => {
    if (initialQuery) {
      onSendMessage(initialQuery, undefined, { level: teachingLevel, style: teachingStyle });
    }
    if (initialImagePrompt) {
      fileInputRef.current?.click();
    }
  }, []);

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim() && !selectedImage) return;

    onSendMessage(inputText.trim(), selectedImage || undefined, {
      level: teachingLevel,
      style: teachingStyle,
    });
    setInputText('');
    setSelectedImage(null);
  };

  // Image Upload Handler
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setSelectedImage(event.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  // Web Speech API - Voice Input
  const handleVoiceInput = () => {
    const SpeechRecognition =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert('Speech recognition is not supported in this browser. Please type your query.');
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
      setInputText(transcript);
    };

    recognition.start();
  };

  // Web Speech API - Text-to-Speech
  const speakText = (text: string) => {
    if (!('speechSynthesis' in window)) return;

    window.speechSynthesis.cancel();
    const cleanText = text
      .replace(/[#*_`$]/g, '')
      .replace(/\\mathcal\{E\}/g, 'EMF')
      .replace(/\\Phi/g, 'Flux')
      .replace(/\\frac\{([^}]+)\}\{([^}]+)\}/g, '$1 over $2');

    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.lang = user.preferredLanguage === 'Hindi' ? 'hi-IN' : 'en-IN';
    utterance.rate = 1.0;
    utterance.pitch = 1.05;

    utterance.onstart = () => {
      setIsSpeaking(true);
      setIsPausedSpeech(false);
    };
    utterance.onend = () => {
      setIsSpeaking(false);
      setIsPausedSpeech(false);
    };
    utterance.onerror = () => {
      setIsSpeaking(false);
      setIsPausedSpeech(false);
    };

    window.speechSynthesis.speak(utterance);
  };

  const pauseSpeaking = () => {
    if (window.speechSynthesis.speaking) {
      if (isPausedSpeech) {
        window.speechSynthesis.resume();
        setIsPausedSpeech(false);
      } else {
        window.speechSynthesis.pause();
        setIsPausedSpeech(true);
      }
    }
  };

  const stopSpeaking = () => {
    window.speechSynthesis.cancel();
    setIsSpeaking(false);
    setIsPausedSpeech(false);
  };

  const handleContextualAction = (actionText: string) => {
    onSendMessage(actionText, undefined, { level: teachingLevel, style: teachingStyle });
  };

  return (
    <div className="w-full max-w-6xl mx-auto flex flex-col h-[calc(100vh-7.5rem)] min-h-[620px] bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl overflow-hidden animate-in fade-in">
      {/* 1. Header with Controls & Level Selector */}
      <div className="p-3.5 sm:p-4 bg-slate-950/90 border-b border-slate-800 flex flex-wrap items-center justify-between gap-3 shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-amber-500 to-orange-500 flex items-center justify-center text-slate-950 font-bold shadow-md shadow-amber-500/20 shrink-0">
            <GraduationCap className="w-5 h-5 text-slate-950" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="font-extrabold text-sm sm:text-base text-white">AI Physics Tutor</h2>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-semibold">
                Classroom Active
              </span>
            </div>
            <p className="text-[11px] text-slate-400">
              {user.classLevel} • {user.examTarget || 'JEE/NEET'} • {user.preferredLanguage}
            </p>
          </div>
        </div>

        {/* Level and Style Selector */}
        <div className="flex items-center gap-2">
          {/* Level Switcher (1 to 5) */}
          <div className="flex items-center bg-slate-900 border border-slate-800 rounded-xl p-1 text-xs">
            <span className="text-[10px] text-slate-400 font-bold px-2 hidden sm:inline">Level:</span>
            {[
              { lvl: 1, label: '1 - Intuitive' },
              { lvl: 2, label: '2 - Concept' },
              { lvl: 3, label: '3 - Math' },
              { lvl: 4, label: '4 - Exam' },
              { lvl: 5, label: '5 - Space' },
            ].map((item) => (
              <button
                key={item.lvl}
                onClick={() => setTeachingLevel(item.lvl as TeachingLevel)}
                className={`px-2 py-1 rounded-lg text-[11px] font-bold transition ${
                  teachingLevel === item.lvl
                    ? 'bg-amber-500 text-slate-950 shadow-sm'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
                title={`Level ${item.label}`}
              >
                {item.lvl}
              </button>
            ))}
          </div>

          {/* Style Controls Toggle */}
          <button
            onClick={() => setShowStyleControls(!showStyleControls)}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-amber-400 text-xs font-semibold"
          >
            <Sliders className="w-3.5 h-3.5" />
            <span className="hidden md:inline">{teachingStyle}</span>
            <ChevronDown className="w-3 h-3" />
          </button>

          {/* Speech Playback Controls */}
          {isSpeaking && (
            <div className="flex items-center gap-1 bg-amber-500/10 border border-amber-500/30 px-2 py-1 rounded-xl text-amber-400 text-xs animate-pulse">
              <Volume2 className="w-3.5 h-3.5" />
              <button onClick={pauseSpeaking} className="p-1 hover:text-white" title="Pause">
                {isPausedSpeech ? <Play className="w-3 h-3" /> : <Pause className="w-3 h-3" />}
              </button>
              <button onClick={stopSpeaking} className="p-1 hover:text-rose-400" title="Stop">
                <VolumeX className="w-3 h-3" />
              </button>
            </div>
          )}

          {/* Reset Chat */}
          <button
            onClick={onClearHistory}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-200 hover:bg-slate-800 transition"
            title="Clear Chat History"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Style Controls Drawer */}
      {showStyleControls && (
        <div className="bg-slate-950 px-4 py-2.5 border-b border-slate-800 flex flex-wrap items-center gap-2 text-xs shrink-0">
          <span className="text-slate-400 font-semibold mr-1">Teaching Persona Style:</span>
          {(
            [
              'Conceptual',
              'Story/Analogy Based',
              'Exam-oriented',
              'Numerical Focused',
              'Basic',
              'Advanced',
              'Research',
            ] as TeachingStyle[]
          ).map((st) => (
            <button
              key={st}
              onClick={() => {
                setTeachingStyle(st);
                setShowStyleControls(false);
              }}
              className={`px-2.5 py-1 rounded-lg font-medium transition ${
                teachingStyle === st
                  ? 'bg-amber-500/20 border border-amber-500/40 text-amber-300 font-bold'
                  : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-slate-200'
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      )}

      {/* 2. Messages Classroom Learning Canvas (Spacious & Readable) */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 space-y-6">
        {messages.length === 0 ? (
          <div className="flex flex-col items-center justify-center min-h-[420px] text-center max-w-2xl mx-auto space-y-5 text-slate-400 py-6">
            <div className="w-16 h-16 rounded-3xl bg-gradient-to-tr from-amber-500/20 via-indigo-500/10 to-transparent border border-amber-500/30 flex items-center justify-center shadow-lg">
              <Sparkles className="w-8 h-8 text-amber-400 animate-pulse" />
            </div>
            <div>
              <h3 className="text-xl font-extrabold text-slate-100">Namaste Student 👋</h3>
              <p className="text-xs sm:text-sm text-slate-400 mt-1.5 leading-relaxed max-w-lg mx-auto">
                Welcome to your interactive Physics classroom. Ask any concept from zero, request a real-life analogy, solve a numerical with step-by-step arithmetic, or upload a question diagram.
              </p>
            </div>

            {/* Suggested Starter Prompts */}
            <div className="w-full space-y-2.5 pt-2">
              <p className="text-[11px] uppercase font-bold text-amber-400 tracking-wider text-left">
                Recommended explorations:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {[
                  {
                    text: 'Ma\'am mujhe electromagnetic induction bilkul basic se samjhao.',
                    tag: 'Teach Me Mode',
                    color: 'text-amber-400',
                  },
                  {
                    text: 'Newton\'s laws real life example ke saath samjhao.',
                    tag: 'Real-Life Physics',
                    color: 'text-indigo-400',
                  },
                  {
                    text: 'Projectile motion ka diagram ke saath explanation do.',
                    tag: 'Visual Diagram',
                    color: 'text-emerald-400',
                  },
                  {
                    text: 'Faraday\'s law ka ek numerical solve karo with step-by-step calculation.',
                    tag: 'Numerical Solver',
                    color: 'text-purple-400',
                  },
                ].map((item, idx) => (
                  <button
                    key={idx}
                    onClick={() => onSendMessage(item.text, undefined, { level: teachingLevel, style: teachingStyle })}
                    className="w-full text-left p-3.5 rounded-2xl bg-slate-950/70 hover:bg-slate-800 border border-slate-800/80 hover:border-amber-500/40 text-xs text-slate-200 transition group flex flex-col justify-between gap-2 shadow-sm"
                  >
                    <span className="font-medium text-slate-100 group-hover:text-amber-300 transition-colors">
                      "{item.text}"
                    </span>
                    <span className={`text-[10px] font-bold ${item.color} uppercase self-end`}>
                      {item.tag} →
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        ) : (
          messages.map((msg) => {
            const visualType = msg.visual?.type || (msg.sender !== 'student' ? detectPhysicsVisualType(msg.text, msg.intent) : null);

            return (
              <div
                key={msg.id}
                className={`flex gap-3.5 ${msg.sender === 'student' ? 'justify-end' : 'justify-start'}`}
              >
                {msg.sender !== 'student' && (
                  <div className="w-9 h-9 rounded-2xl bg-gradient-to-tr from-amber-500 to-orange-500 flex items-center justify-center font-bold text-slate-950 text-sm shrink-0 shadow-md mt-1">
                    👩‍🏫
                  </div>
                )}

                {/* Lesson Card Container - Spacious, High-Contrast & Readable */}
                <div
                  className={`w-full ${
                    msg.sender === 'student'
                      ? 'max-w-xl bg-amber-500 text-slate-950 font-medium rounded-2xl p-4 sm:p-5 shadow-lg ml-8'
                      : 'max-w-full sm:max-w-[92%] bg-slate-950/95 border border-slate-800 rounded-3xl p-5 sm:p-7 text-slate-100 shadow-xl'
                  }`}
                >
                  {/* Uploaded image preview in student message */}
                  {msg.imageUrl && (
                    <div className="mb-4 rounded-2xl overflow-hidden border border-slate-700 max-w-md shadow-md">
                      <img src={msg.imageUrl} alt="Uploaded problem" className="w-full object-cover max-h-72" />
                    </div>
                  )}

                  {/* Header Badge for AI Teacher Lesson */}
                  {msg.sender !== 'student' && (
                    <div className="flex items-center justify-between border-b border-slate-800/80 pb-3 mb-4">
                      <div className="flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                        <span className="font-extrabold text-xs sm:text-sm text-amber-300 uppercase tracking-wider">
                          Physics Lesson & Conceptual Breakdown
                        </span>
                      </div>
                      <span className="text-[10px] text-amber-300 font-bold bg-amber-500/10 border border-amber-500/20 px-2.5 py-0.5 rounded-full">
                        {msg.teachingStyle || teachingStyle} • Level {msg.level || teachingLevel}
                      </span>
                    </div>
                  )}

                  {/* Markdown Text Area with Enhanced Typography & Math Styling */}
                  <div className="prose prose-invert prose-base max-w-none space-y-3.5 leading-relaxed text-slate-200 text-sm sm:text-base break-words">
                    <ReactMarkdown
                      components={{
                        h1: ({ node, ...props }) => (
                          <h1 className="text-lg sm:text-xl font-extrabold text-white mt-6 mb-3 pb-2 border-b border-slate-800 tracking-tight" {...props} />
                        ),
                        h2: ({ node, ...props }) => (
                          <h2 className="text-base sm:text-lg font-bold text-amber-300 mt-6 mb-3 pb-1 border-b border-slate-800/80" {...props} />
                        ),
                        h3: ({ node, ...props }) => (
                          <h3 className="text-sm sm:text-base font-bold text-amber-300 mt-5 mb-2.5 flex items-center gap-1.5" {...props} />
                        ),
                        h4: ({ node, ...props }) => (
                          <h4 className="text-xs sm:text-sm font-semibold text-amber-200/90 mt-4 mb-2" {...props} />
                        ),
                        p: ({ node, children, ...props }) => {
                          if (isEquationBlock(children)) {
                            return (
                              <div className="my-3.5 px-4 py-3 bg-slate-900/90 border border-slate-800/90 rounded-xl font-mono text-amber-300 text-xs sm:text-sm overflow-x-auto shadow-inner tracking-wide flex items-center justify-center text-center">
                                {children}
                              </div>
                            );
                          }
                          return (
                            <p className="leading-relaxed text-slate-300 my-2.5" {...props}>
                              {children}
                            </p>
                          );
                        },
                        strong: ({ node, ...props }) => (
                          <strong className="text-amber-200 font-bold" {...props} />
                        ),
                        code: ({ node, ...props }) => (
                          <code className="bg-slate-900 text-amber-300 px-2 py-0.5 rounded-md font-mono text-xs sm:text-sm border border-slate-800 inline-block my-0.5" {...props} />
                        ),
                        ul: ({ node, ...props }) => (
                          <ul className="list-disc list-inside space-y-1.5 my-2.5 pl-2 text-slate-300" {...props} />
                        ),
                        ol: ({ node, ...props }) => (
                          <ol className="list-decimal list-inside space-y-2.5 my-3 pl-1 font-semibold text-slate-100 text-sm sm:text-base" {...props} />
                        ),
                        li: ({ node, ...props }) => (
                          <li className="leading-relaxed text-slate-200 py-1 font-normal" {...props} />
                        ),
                        hr: ({ node, ...props }) => (
                          <hr className="my-6 border-slate-800/80" {...props} />
                        ),
                        blockquote: ({ node, ...props }) => (
                          <blockquote className="border-l-4 border-amber-500 pl-4 py-2 my-3.5 bg-amber-500/5 rounded-r-xl text-slate-300 italic text-xs sm:text-sm" {...props} />
                        ),
                      }}
                    >
                      {cleanResponseText(msg.text)}
                    </ReactMarkdown>
                  </div>

                  {/* Integrated Physics Visual / Diagram */}
                  {visualType && (
                    <PhysicsVisualCard
                      type={visualType as any}
                      level={msg.level || (msg.visual?.level as any) || teachingLevel}
                      title={msg.visual?.title}
                      caption={msg.visual?.caption}
                      topic={msg.topic || 'Physics Visual'}
                      className="mt-5"
                    />
                  )}

                  {/* Message Footer: Audio Playback & Timestamp */}
                  {msg.sender !== 'student' && (
                    <div className="mt-5 pt-3 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-400">
                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => speakText(msg.text)}
                          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 hover:text-amber-300 transition"
                          title="Listen to Explanation"
                        >
                          <Volume2 className="w-4 h-4 text-amber-400" />
                          <span className="font-semibold text-xs">Speak Lesson</span>
                        </button>
                      </div>

                      <span className="text-[11px] text-slate-500">{msg.timestamp}</span>
                    </div>
                  )}
                </div>

                {msg.sender === 'student' && (
                  <div className="w-9 h-9 rounded-2xl bg-slate-800 border border-slate-700 flex items-center justify-center font-bold text-amber-400 text-xs shrink-0 mt-1">
                    {user.name.charAt(0)}
                  </div>
                )}
              </div>
            );
          })
        )}

        {/* Professional Teaching-State Loading Indicator */}
        {isLoading && (
          <div className="flex gap-3.5 justify-start items-center">
            <div className="w-9 h-9 rounded-2xl bg-gradient-to-tr from-amber-500 to-orange-500 flex items-center justify-center text-slate-950 font-bold text-sm shrink-0 animate-spin">
              ⚡
            </div>
            <div className="bg-slate-950/95 border border-slate-800 rounded-2xl px-5 py-3.5 text-xs sm:text-sm text-amber-300 flex items-center gap-3 shadow-xl">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-400 animate-ping shrink-0" />
              <span className="font-medium">Thinking through the Physics & preparing your explanation...</span>
            </div>
          </div>
        )}

        <div ref={chatEndRef} />
      </div>

      {/* 3. Responsive Contextual Action Chips Bar (No Horizontal Scroll Glitch) */}
      <div className="px-4 py-2.5 bg-slate-950/90 border-t border-slate-800/80 flex flex-wrap items-center gap-2 text-xs shrink-0">
        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider shrink-0 mr-1 hidden sm:inline">
          Follow-up:
        </span>
        {[
          { label: 'Explain Simpler', icon: HelpCircle },
          { label: 'Teach Me from Zero', icon: GraduationCap },
          { label: 'Real-Life Example', icon: Sparkles },
          { label: 'Solve Numerical', icon: Calculator },
          { label: 'Show Derivation', icon: FileCode2 },
          { label: 'Test Me', icon: CheckCircle2 },
          { label: 'Go Deeper (Level 5)', icon: Zap },
        ].map((pill, idx) => {
          const Icon = pill.icon;
          return (
            <button
              key={idx}
              onClick={() => handleContextualAction(pill.label)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-xs text-slate-300 hover:text-amber-300 transition shadow-sm font-medium"
            >
              <Icon className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              <span>{pill.label}</span>
            </button>
          );
        })}
      </div>

      {/* 4. Input Area with Image Preview and Controls */}
      <div className="p-3.5 sm:p-4 bg-slate-950 border-t border-slate-800 shrink-0">
        {selectedImage && (
          <div className="mb-2.5 relative inline-block">
            <img
              src={selectedImage}
              alt="Preview"
              className="w-20 h-20 object-cover rounded-xl border border-amber-500/50 shadow-md"
            />
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute -top-1.5 -right-1.5 bg-rose-600 text-white rounded-full p-0.5 shadow hover:bg-rose-500"
            >
              <X className="w-3 h-3" />
            </button>
          </div>
        )}

        <form onSubmit={handleFormSubmit} className="flex items-center gap-2">
          {/* Hidden Image Input */}
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleImageUpload}
            accept="image/*"
            className="hidden"
          />

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className={`p-2.5 rounded-2xl border transition ${
              selectedImage
                ? 'bg-amber-500/20 border-amber-500 text-amber-400'
                : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-amber-300 hover:bg-slate-800'
            }`}
            title="Upload Question Image"
          >
            <Camera className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={handleVoiceInput}
            className={`p-2.5 rounded-2xl border transition ${
              isListening
                ? 'bg-rose-500 text-white border-rose-500 animate-ping'
                : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-indigo-300 hover:bg-slate-800'
            }`}
            title="Voice Input (Speech Recognition)"
          >
            <Mic className="w-4 h-4" />
          </button>

          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder={
              user.preferredLanguage === 'Hindi'
                ? "भौतिकी के बारे में कुछ भी पूछें... जैसे 'फैराडे का नियम क्या है?'"
                : user.preferredLanguage === 'English'
                ? "Ask anything about Physics... e.g., 'Explain Faraday's Law'"
                : "Ask anything about Physics... e.g., 'Samajh nahi aaya' or 'Iska formula kya hai?'"
            }
            className="flex-1 bg-slate-900 border border-slate-800 hover:border-slate-700 focus:border-amber-500 rounded-2xl px-4 py-3 text-xs sm:text-sm text-slate-100 placeholder-slate-500 focus:outline-none transition shadow-inner"
          />

          <button
            type="submit"
            disabled={(!inputText.trim() && !selectedImage) || isLoading}
            className="p-3 rounded-2xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 font-bold shadow-lg shadow-amber-500/20 disabled:opacity-40 disabled:cursor-not-allowed transition shrink-0"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
};
