export type UserRole = 'student' | 'teacher' | 'admin';

export type EducationLevel =
  | 'Class 9'
  | 'Class 10'
  | 'Class 11'
  | 'Class 12'
  | 'JEE Main'
  | 'JEE Advanced'
  | 'NEET'
  | 'CUET'
  | 'B.Sc.'
  | 'M.Sc.'
  | 'Research / Advanced';

export type LanguagePreference = 'Hinglish' | 'English' | 'Hindi';

export type TeachingLevel = 1 | 2 | 3 | 4 | 5;

export type TeachingStyle =
  | 'Basic'
  | 'Conceptual'
  | 'Exam-oriented'
  | 'Story/Analogy Based'
  | 'Numerical Focused'
  | 'Advanced'
  | 'Research';

export type IntentType =
  | 'concept_explanation'
  | 'teach_me_from_zero'
  | 'numerical_solve'
  | 'derivation'
  | 'image_question'
  | 'real_life_application'
  | 'confusion_clarification'
  | 'quiz_request'
  | 'exam_preparation'
  | 'advanced_explanation'
  | 'research_query';

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  mobile?: string;
  classLevel: EducationLevel;
  board?: string; // CBSE, ICSE, State Board, etc.
  examTarget?: string; // JEE 2026, NEET 2026, Boards, etc.
  preferredLanguage: LanguagePreference;
  learningLevel?: 'Beginner' | 'Intermediate' | 'Advanced';
  physicsExperience?: 'Fresh' | 'Need Revision' | 'Strong';
  avatar?: string;
  createdAt: string;
}

export interface ChatMessage {
  id: string;
  sender: 'student' | 'teacher' | 'ai' | 'system';
  text: string;
  timestamp: string;
  imageUrl?: string;
  intent?: IntentType;
  topic?: string;
  chapter?: string;
  level?: TeachingLevel;
  teachingStyle?: TeachingStyle;
  realLifeExample?: string;
  formula?: string;
  derivationSteps?: string[];
  followUpQuestions?: string[];
  visual?: {
    type: string;
    level: TeachingLevel;
    topic?: string;
    title?: string;
    caption?: string;
  };
  isTeacherApproved?: boolean;
  isTeacherCorrected?: boolean;
  teacherCorrectionNote?: string;
}

export interface StudentLearningState {
  currentTopic: string;
  currentChapter: string;
  masteryEstimate: number; // 0 - 100%
  completedTopics: string[];
  weakTopics: {
    topicId: string;
    topicName: string;
    chapterName: string;
    accuracy: number;
    recommendedPrerequisites: string[];
  }[];
  strongTopics: string[];
  recentMistakes: string[];
  preferredExplanationStyle: TeachingStyle;
  quizPerformance: {
    totalQuizzes: number;
    averageScore: number;
    numericalAccuracy: number;
    conceptualAccuracy: number;
  };
  totalStudyMinutes: number;
  learningStreakDays: number;
  lastActiveDate: string;
  recentActivity: {
    id: string;
    type: 'chat' | 'numerical' | 'quiz' | 'lab' | 'lesson';
    title: string;
    timestamp: string;
    score?: number;
  }[];
}

export interface TopicNode {
  id: string;
  title: string;
  chapterId: string;
  description: string;
  formula?: string;
  realLifeExample: string;
  prerequisites: string[];
  subtopics: string[];
  difficulty: 'Easy' | 'Medium' | 'Hard';
  x?: number;
  y?: number;
}

export interface Chapter {
  id: string;
  courseId: string;
  title: string;
  description: string;
  iconName: string;
  classLevel: EducationLevel[];
  topicsCount: number;
  masteryPercentage: number;
  nodes: TopicNode[];
}

export interface Course {
  id: string;
  title: string;
  code: string;
  description: string;
  classLevel: EducationLevel;
  totalChapters: number;
  enrolledStudentsCount: number;
  thumbnailGradient: string;
  chapters: Chapter[];
}

export interface TeacherContent {
  id: string;
  topicId: string;
  topicName: string;
  chapterName: string;
  title: string;
  authorName: string;
  status: 'Draft' | 'Teacher Review' | 'Approved' | 'Published';
  summary: string;
  intuition: string;
  realLifeApplications: string[];
  keyFormulas: {
    name: string;
    equation: string;
    variables: { symbol: string; description: string; unit: string }[];
  }[];
  commonMistakes: string[];
  examImportantPoints: string[];
  practiceNumericals: {
    question: string;
    given: string;
    toFind: string;
    formulaUsed: string;
    stepByStep: string;
    finalAnswer: string;
  }[];
  reviewNotes?: string;
  lastUpdated: string;
}

export interface NumericalProblem {
  id: string;
  title: string;
  topic: string;
  chapter: string;
  difficulty: 'Easy' | 'Medium' | 'Hard' | 'JEE Advanced';
  statement: string;
  imageUrl?: string;
  givenData: Record<string, string>;
  toFind: string;
  standardFormula: string;
  whyThisFormula: string;
  unitConversions: string[];
  substitution: string;
  stepByStepCalculations: string[];
  finalAnswer: string;
  unit: string;
  conceptBehindSolution: string;
  commonMistakesToAvoid: string[];
  realLifeContext?: string;
}

export interface DerivationItem {
  id: string;
  title: string;
  topic: string;
  chapter: string;
  concept: string;
  assumptions: string[];
  startingEquation: string;
  stepByStepDerivation: {
    stepNumber: number;
    explanation: string;
    equation: string;
  }[];
  finalEquation: string;
  physicalMeaning: string;
  conditionsAndLimitations: string[];
  examTips: string;
}

export interface QuizQuestion {
  id: string;
  topicId: string;
  topicName: string;
  type: 'mcq' | 'assertion_reason' | 'numerical' | 'conceptual';
  question: string;
  options: string[];
  correctOptionIndex: number;
  explanation: string;
  realLifeAnalogy?: string;
  formulaHint?: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
}

export interface Quiz {
  id: string;
  title: string;
  chapter: string;
  topic: string;
  classLevel: EducationLevel;
  durationMinutes: number;
  questions: QuizQuestion[];
}

export interface QuizAttempt {
  id: string;
  quizId: string;
  quizTitle: string;
  studentId: string;
  score: number;
  totalQuestions: number;
  accuracy: number;
  timeSpentSeconds: number;
  userAnswers: {
    questionId: string;
    selectedOption: number;
    isCorrect: boolean;
  }[];
  weakTopicsIdentified: string[];
  strongTopicsIdentified: string[];
  aiRecommendation: string;
  timestamp: string;
}

export interface VirtualLab {
  id: string;
  title: string;
  chapter: string;
  category: 'Electromagnetism' | 'Circuits' | 'Optics' | 'Mechanics' | 'Modern Physics' | 'Waves';
  description: string;
  learningObjective: string;
  realWorldApplication: string;
  formula: string;
}

export interface ResearchArticle {
  id: string;
  title: string;
  agency: 'ISRO' | 'CERN' | 'NASA' | 'LIGO' | 'Quantum Lab' | 'ITER';
  field: 'Space & Solar Physics' | 'Particle Physics' | 'Astrophysics' | 'Gravitation' | 'Quantum Tech' | 'Nuclear Fusion';
  summary: string;
  corePhysicsPrinciples: string[];
  curriculumConnection: string; // e.g. "Class 12 Electromagnetic Waves & Gravitation"
  distinctionFromTextbook: string; // Established vs Ongoing
  publishedDate: string;
  sourceUrl?: string;
}

export interface StudentTicket {
  id: string;
  studentName: string;
  studentClass: string;
  question: string;
  topic: string;
  aiResponse: string;
  status: 'Pending Review' | 'Reviewed' | 'Corrected & Published' | 'Flagged';
  teacherFeedback?: string;
  timestamp: string;
}
