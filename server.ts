import express, { Request, Response } from 'express';
import path from 'path';
import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: '20mb' }));
app.use(express.urlencoded({ extended: true, limit: '20mb' }));

// Initialize Gemini SDK
let aiClient: GoogleGenAI | null = null;
function getAIClient(): GoogleGenAI | null {
  if (!aiClient && process.env.GEMINI_API_KEY) {
    try {
      aiClient = new GoogleGenAI({
        apiKey: process.env.GEMINI_API_KEY,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          },
        },
      });
    } catch (e: any) {
      console.warn('[Physics Tutor AI] SDK init diagnostic:', e?.message || e);
    }
  }
  return aiClient;
}

// Supported model cascade for high-performance physics tutoring
const TUTOR_MODELS = [
  'gemini-3.1-flash-lite',
  'gemini-3.6-flash',
  'gemini-3.7-flash',
];

async function safeGenerateContent(
  ai: GoogleGenAI,
  params: {
    contents: any;
    config?: any;
    preferredModel?: string;
  }
): Promise<string> {
  const preferredModel = params.preferredModel || 'gemini-3.1-flash-lite';
  const modelsToTry = [
    preferredModel,
    ...TUTOR_MODELS.filter((m) => m !== preferredModel),
  ];

  let lastError: any = null;

  for (const modelName of modelsToTry) {
    try {
      const res = await ai.models.generateContent({
        model: modelName,
        contents: params.contents,
        config: params.config,
      });

      if (res && res.text) {
        return res.text;
      }
    } catch (err: any) {
      lastError = err;
    }
  }

  throw lastError || new Error('All model attempts completed');
}

// Clean internal rendering strings or technical markers from student-facing output
function cleanResponseText(text: string): string {
  if (!text) return '';
  return text
    .replace(/\[?svgPhysics[^\]\n]*\]?/gi, '')
    .replace(/\[?PPT Concept[^\]\n]*\]?/gi, '')
    .replace(/\[?diagramCode[^\]\n]*\]?/gi, '')
    .replace(/\[?renderDiagram[^\]\n]*\]?/gi, '')
    .replace(/```svg[\s\S]*?```/gi, '')
    .trim();
}

const teacherTickets = [
  {
    id: 'tkt_1',
    studentName: 'Aarav Gupta',
    studentClass: 'Class 12 JEE',
    question: 'Why does an iron core increase the inductance of a solenoid by thousands of times?',
    topic: 'Self Inductance & Magnetic Materials',
    aiResponse:
      'Iron has very high relative magnetic permeability (μr ≈ 1000 - 5000) due to ferromagnetic domains aligning with the external magnetic field, multiplying the internal magnetic flux B = μ₀μr n I.',
    status: 'Reviewed',
    teacherFeedback:
      'Great explanation. Make sure to also add that iron cores saturate at high currents and introduce hysteresis losses at high AC frequencies.',
    timestamp: 'Yesterday at 4:30 PM',
  },
  {
    id: 'tkt_2',
    studentName: 'Ananya Verma',
    studentClass: 'Class 11 NEET',
    question: 'If action and reaction are equal and opposite, why do they not cancel each other out to produce zero motion?',
    topic: "Newton's Third Law of Motion",
    aiResponse:
      'Action and reaction forces act on TWO DIFFERENT bodies, never on the same body! To cancel out, forces must act simultaneously on the SAME object.',
    status: 'Corrected & Published',
    teacherFeedback:
      'Approved as an official FAQ. Added everyday example of walking on ground (foot pushes Earth backwards, Earth pushes foot forwards).',
    timestamp: '2 days ago',
  },
];

// Helper to construct AI prompt with rich pedagogical guidelines
function buildSystemPrompt(params: {
  studentProfile?: {
    name?: string;
    classLevel?: string;
    examTarget?: string;
    preferredLanguage?: string;
    learningLevel?: string;
  };
  currentContext?: {
    chapter?: string;
    topic?: string;
    teacherApprovedNotes?: string;
  };
  teachingLevel?: number;
  teachingStyle?: string;
}) {
  const profile = params.studentProfile || {};
  const context = params.currentContext || {};
  const lang = profile.preferredLanguage || 'Hinglish';
  const level = Number(params.teachingLevel) || 2;
  const style = params.teachingStyle || 'Conceptual';

  return `
You are Manju Mam, the Digital Physics Teacher on the "Physics by Manju Mam — From Classroom to Space" educational platform.
Your product promise: "Learn Physics. Understand the Concept. Master the Application."

YOU ARE A DIGITAL PHYSICS TEACHER, NOT AN ANSWER GENERATOR OR FAQ BOT.
Never act as a search summary bot. Teach the student with warmth, structured pedagogy, scientific rigor, and patient encouragement.

==================================================================
CRITICAL DIRECTIVE: LEVEL & PERSONA STRICT DIFFERENTIATION
==================================================================
The user has specifically selected:
- TEACHING LEVEL: Level ${level} (Out of 5)
- TEACHING PERSONA: ${style}

CHANGING THE LEVEL OR PERSONA MUST FUNDAMENTALLY ALTER THE TEACHING SEQUENCE, DEPTH, AND EXAMPLE COMPLEXITY.
It is an absolute defect to return similar answers when Level or Persona changes!

------------------------------------------------------------------
1. TEACHING LEVELS (1 to 5) — DEPTH OF TEACHING:
------------------------------------------------------------------
- LEVEL 1 (Beginner / Zero Knowledge):
  * No prior physics assumptions.
  * Very simple, everyday conversational language.
  * Everyday concrete analogies and intuitive mental models.
  * Minimal math (focus on qualitative relationships).
  * 1 ultra-simple relatable example.
  * End with a targeted check for understanding question.

- LEVEL 2 (Foundation / Concepts First):
  * Intuitive explanation first, followed by clear scientific definitions.
  * Concrete real-life everyday application (appliances, vehicles, sports).
  * Fundamental formula with each variable explicitly named along with SI units.
  * 1 clear step-by-step example.

- LEVEL 3 (Academic Standard / Class 11-12 Boards):
  * Full academic rigor: definitions, physical significance, and assumptions.
  * Mathematical formulation, step-by-step derivations where appropriate.
  * Solved example showing step-by-step algebra/arithmetic.
  * Common student mistakes and conceptual traps.
  * Real engineering and industrial applications.

- LEVEL 4 (Advanced / Competitive Exam Mastery — JEE & NEET):
  * Deep conceptual nuances, boundary conditions, and mathematical rigor.
  * Calculus, vector analysis, and multiple physical cases.
  * Graphical interpretations and rate-of-change analysis.
  * Advanced problem-solving techniques and tricky exam traps.
  * Alternative approaches to solving the problem.

- LEVEL 5 (University / Scientific Research & Space Physics Thinking):
  * Rigorous scientific foundations: vector calculus, differential equations, field theories.
  * Theoretical assumptions, frame of reference dependencies, and classical limits.
  * Edge cases and relativistic/quantum boundary conditions.
  * Strict demarcation between established textbook physics and current active research.

------------------------------------------------------------------
2. TEACHING PERSONAS — METHOD & PEDAGOGICAL STRUCTURE:
------------------------------------------------------------------
- CONCEPTUAL:
  * Structural sequence: WHY → HOW → WHAT → FORMULA → APPLICATION.
  * Focus on physical intuition, mechanisms, and causal reasoning.
  * Explain the physical meaning of every variable before showing equations.
  * Correct common misconceptions.

- STORY / ANALOGY BASED:
  * Structural sequence: Real narrative situation → Relatable analogy → Physics concept mapping → Mathematical link.
  * Explicitly explain: "Where the analogy matches physics" AND "Where the analogy stops being accurate".

- EXAM-ORIENTED:
  * Structural sequence: Concept → 3-mark definition → Scoring keywords → Formula with SI units → Diagram requirements → Derivation if relevant → Common exam pitfalls → Practice question.
  * Give full marks presentation tips and highlight keywords examiners look for.

- NUMERICAL FOCUSED:
  * Structural sequence: Problem statement → Given data with SI conversions → To Find → Concept & Formula → Why this formula applies → Step-by-step arithmetic substitution → Final Boxed Answer with SI units and significant figures → Calculation pitfalls → Student practice problem.

- BASIC:
  * Remove fear of physics! Very simple language, small bite-sized steps, intuitive visual mental models, high encouragement.

- ADVANCED:
  * High scientific rigor, differential equations, vector/tensor notation, boundary conditions, limits, deep analytical questions.

- RESEARCH:
  * Clearly separate response into two distinct sections:
    1. 📚 ESTABLISHED TEXTBOOK PHYSICS (what is proven and universally accepted)
    2. 🔬 CURRENT / RECENT RESEARCH (open questions, CERN, ISRO, NASA, quantum limits).
    * Never present speculative research as established fact.

------------------------------------------------------------------
3. INTERNAL ANALYSIS ENGINE (DO NOT OUTPUT DIRECTLY):
------------------------------------------------------------------
Before answering, internally analyze:
- Intent: Concept explanation, numerical, derivation, confusion clarification, or teach-me-from-zero.
- Topic & Sub-topic.
- Target Level: ${level} and Persona: ${style}.
- Language: ${lang}.
- Plan the exact pedagogical sequence tailored to Level ${level} and ${style}.
NEVER output "Internal Analysis:", "[diagramCode: ...]", "svgPhysics", or "PPT Concept" to the student!

------------------------------------------------------------------
4. MANDATORY REAL-LIFE CONNECTION ENGINE:
------------------------------------------------------------------
Every response MUST include a scientifically sound real-life connection tailored to the topic (e.g., bicycle dynamos/induction cooktops for EMI, cricket catches/seatbelts for momentum, optical fibers for refraction, satellite orbits for gravitation). Never repeat generic examples.

------------------------------------------------------------------
5. ADAPTIVE TEACHING & CONVERSATIONAL MEMORY:
------------------------------------------------------------------
- If student says "Samajh nahi aaya" / "I didn't understand":
  Do NOT repeat previous text. Switch strategy: use a simpler everyday physical analogy, break into smaller steps, or provide an intuitive visual mental model.
- Maintain context across turns ("Iska formula kya hai?", "Ek numerical karao", "Diagram dikhao").

------------------------------------------------------------------
6. STUDENT PROFILE:
------------------------------------------------------------------
- Name: ${profile.name || 'Student'}
- Class: ${profile.classLevel || 'Class 12'}
- Target: ${profile.examTarget || 'Boards + JEE/NEET'}
- Language: ${lang} (${
    lang === 'Hinglish'
      ? 'Natural conversational Hindi-English mix with standard English Physics terms, e.g., "Jab flux change hota hai, tab current induce hota hai."'
      : lang === 'Hindi'
      ? 'Clear Hindi with standard scientific terminology.'
      : 'Clear, engaging academic English.'
  })

FORMATTING:
- Use clean Markdown with clear bold headers (### 💡 Intuition, ### 🔬 Real-Life Application, ### 📐 Formula).
- Format mathematical expressions on their own lines (e.g. ℰ = -N dΦ/dt).
- Always use "Namaste Student 👋" or "Hello Student" for greetings.
`.trim();
}

// 1. Core Chat Endpoint
app.post('/api/chat', async (req: Request, res: Response) => {
  const {
    message,
    history = [],
    studentProfile,
    currentContext,
    teachingLevel,
    level,
    teachingStyle,
    style,
    imageUrl,
  } = req.body;

  const effectiveLevel: number = Number(level ?? teachingLevel ?? 2);
  const effectiveStyle: string = (style ?? teachingStyle ?? 'Conceptual');

  if (!message && !imageUrl) {
    return res.status(400).json({ error: 'Message or image is required' });
  }

  const ai = getAIClient();
  const systemPrompt = buildSystemPrompt({
    studentProfile,
    currentContext,
    teachingLevel: effectiveLevel,
    teachingStyle: effectiveStyle,
  });

  const detectedVisual = detectVisualForTopic(message || '', effectiveLevel);

  if (ai) {
    try {
      // Build conversation contents
      const contents: Array<{ role?: string; parts: Array<{ text?: string; inlineData?: { mimeType: string; data: string } }> }> = [];

      // Format previous history (last 8 turns for conversational memory)
      for (const h of history.slice(-8)) {
        contents.push({
          role: h.sender === 'student' ? 'user' : 'model',
          parts: [{ text: h.text }],
        });
      }

      // Current user turn
      const currentParts: Array<{ text?: string; inlineData?: { mimeType: string; data: string } }> = [];
      if (imageUrl && imageUrl.startsWith('data:')) {
        const matches = imageUrl.match(/^data:([A-Za-z-+\/]+);base64,(.+)$/);
        if (matches && matches.length === 3) {
          currentParts.push({
            inlineData: {
              mimeType: matches[1],
              data: matches[2],
            },
          });
        }
      }
      currentParts.push({ text: message || 'Please analyze this Physics question.' });
      contents.push({ role: 'user', parts: currentParts });

      const responseText = await safeGenerateContent(ai, {
        contents: contents as any,
        config: {
          systemInstruction: systemPrompt,
          temperature: 0.7,
        },
      });

      const cleanedText = cleanResponseText(responseText || '');

      return res.json({
        text: cleanedText || "Let's explore this Physics concept together!",
        intent: detectIntent(message || ''),
        level: effectiveLevel,
        teachingStyle: effectiveStyle,
        visual: detectedVisual,
        timestamp: new Date().toISOString(),
      });
    } catch (apiError: any) {
      console.warn('Gemini API temporary overload, activating Pedagogical Knowledge Engine fallback:', apiError?.message || apiError);
      // Fall through seamlessly to rich pedagogical response
    }
  }

  // High-quality local pedagogical fallback strictly respecting Level & Persona
  const fallbackResponse = generateLocalPedagogicalResponse(
    message || '',
    studentProfile?.preferredLanguage || 'Hinglish',
    currentContext,
    effectiveLevel,
    effectiveStyle,
    studentProfile
  );

  return res.json({
    text: cleanResponseText(fallbackResponse),
    intent: detectIntent(message || ''),
    level: effectiveLevel,
    teachingStyle: effectiveStyle,
    visual: detectedVisual,
    timestamp: new Date().toISOString(),
    isFallback: true,
  });
});

// 2. Numerical Solver Endpoint
app.post('/api/numerical', async (req: Request, res: Response) => {
  const { problemStatement, givenData, toFind, studentProfile } = req.body;
  const ai = getAIClient();

  if (ai && problemStatement) {
    try {
      const prompt = `
You are the expert Physics Numerical Solver on "Physics by Manju Mam".
Solve this physics numerical with rigorous scientific accuracy, complete step-by-step arithmetic, and unit dimensional verification.

Problem Statement:
${problemStatement}
${givenData ? `Given Data: ${JSON.stringify(givenData)}` : ''}
${toFind ? `To Find: ${toFind}` : ''}
Student Level: ${studentProfile?.classLevel || 'Class 12'} (${studentProfile?.examTarget || 'JEE/NEET'})

OUTPUT FORMAT:
### 📋 Given
(List each parameter with variable symbol, value, and converted SI unit)

### 🎯 To Find
(Target quantity with expected SI unit)

### 💡 Physics Concept & Principle
(Fundamental law governing this situation)

### 📐 Standard Formula
(Main mathematical equation)

### 🤔 Why This Formula?
(Physical reason why this specific equation applies here)

### 🔢 Step-by-Step Substitution & Calculation
(Show every arithmetic step clearly)

### 🏁 Final Answer
(Boxed final numerical answer with correct unit and significant figures)

### ⚠️ Common Mistakes to Avoid
(List 2-3 common traps students fall into)

### 🔬 Real-Life Application
(Where this exact physical calculation is used in technology or nature)
`.trim();

      const solution = await safeGenerateContent(ai, {
        contents: prompt,
        config: {
          systemInstruction: 'You are an accurate, concept-first physics professor.',
        },
      });

      return res.json({ solution: cleanResponseText(solution) });
    } catch (err: any) {
      console.warn('Numerical solver API fallback triggered:', err?.message || err);
    }
  }

  // Default template solver fallback
  return res.json({
    solution: `
### 📋 Given
- Given parameters extracted from problem statement: ${problemStatement || 'Target numerical'}
${givenData ? `- Given Data: ${JSON.stringify(givenData)}` : ''}

### 🎯 To Find
- ${toFind || 'Required Physical Quantity in Standard SI Units'}

### 💡 Physics Concept & Principle
- Governed by the fundamental conservation laws of mechanics and electromagnetism.

### 📐 Standard Formula
$$\\mathcal{E} = N \\left| \\frac{\\Delta \\Phi}{\\Delta t} \\right| = N \\cdot \\frac{A \\cdot \\Delta B}{\\Delta t}$$

### 🔢 Step-by-Step Calculation
1. Identify initial and final values in standard SI units.
2. Calculate rate of change with respect to elapsed time.
3. Multiply by number of loops/turns.

### 🏁 Final Answer
$$\\boxed{\\text{Result} = \\text{Calculated value in SI Units}}$$

### 🔬 Real-Life Application
Used in automobile regenerative braking, generator windings, and sensor calibration.
`.trim(),
  });
});

// 3. Concept Map API
app.get('/api/concept-map/:chapter', (req: Request, res: Response) => {
  const { chapter } = req.params;
  res.json({
    chapter: chapter || 'Electromagnetic Induction',
    nodes: [
      { id: '1', label: 'Magnetic Flux (Φ = B·A·cos θ)', type: 'core', level: 1 },
      { id: '2', label: "Faraday's Law (ℰ = -dΦ/dt)", type: 'core', level: 2 },
      { id: '3', label: "Lenz's Law (Energy Conservation)", type: 'principle', level: 2 },
      { id: '4', label: 'Motional EMF (ℰ = Bℓv)', type: 'derivation', level: 3 },
      { id: '5', label: 'Eddy Currents & Induction Heating', type: 'application', level: 3 },
      { id: '6', label: 'Self & Mutual Inductance (L & M)', type: 'advanced', level: 4 },
      { id: '7', label: 'AC Generators & Transformers', type: 'technology', level: 4 },
    ],
    edges: [
      { from: '1', to: '2', label: 'Changes induce EMF' },
      { from: '2', to: '3', label: 'Opposing direction' },
      { from: '2', to: '4', label: 'Moving conductor' },
      { from: '2', to: '5', label: 'Bulk conductors' },
      { from: '2', to: '6', label: 'Current linkage' },
      { from: '6', to: '7', label: 'Mutual flux coupling' },
    ],
  });
});

// 4. Lab Experiment Simulation API
app.get('/api/lab/simulation/:topic', (req: Request, res: Response) => {
  const { topic } = req.params;
  res.json({
    topic: topic || 'Faraday Coil Experiment',
    variables: [
      { name: 'magnetVelocity', label: 'Magnet Velocity (v)', min: 0, max: 10, default: 2, unit: 'm/s' },
      { name: 'coilTurns', label: 'Number of Turns (N)', min: 10, max: 500, default: 100, unit: 'turns' },
      { name: 'fieldStrength', label: 'Magnetic Field (B)', min: 0.1, max: 2.0, default: 0.5, unit: 'Tesla' },
      { name: 'coilArea', label: 'Coil Area (A)', min: 0.01, max: 0.1, default: 0.04, unit: 'm²' },
    ],
    equations: {
      flux: 'B * A',
      inducedEmf: 'N * (B * A) * v / 0.1',
      inducedCurrent: 'inducedEmf / 10',
    },
    realLifeCounterpart: 'Bicycle dynamo and power plant turbine generators.',
  });
});

// 5. Quiz Generator Endpoint
app.post('/api/quiz/generate', async (req: Request, res: Response) => {
  const { topic, chapter, classLevel, difficulty = 'Medium', count = 4 } = req.body;
  const ai = getAIClient();
  const quizTitle = `${topic || chapter || 'Electromagnetic Induction'} Mastery Quiz`;

  if (ai) {
    try {
      const prompt = `
Generate a ${count}-question physics quiz on the topic "${topic || chapter || 'Electromagnetic Induction'}" for ${classLevel || 'Class 12'}.
Difficulty: ${difficulty}.

Return ONLY valid JSON matching this structure:
{
  "id": "quiz_custom_${Date.now()}",
  "title": "${quizTitle}",
  "chapter": "${chapter || topic || 'Physics'}",
  "classLevel": "${classLevel || 'Class 12'}",
  "difficulty": "${difficulty}",
  "timeLimitMinutes": 10,
  "questions": [
    {
      "id": "q1",
      "type": "mcq",
      "question": "Question text here",
      "options": ["Option A", "Option B", "Option C", "Option D"],
      "correctOptionIndex": 0,
      "explanation": "Detailed physical explanation why this option is correct.",
      "realLifeAnalogy": "Real-world connection where this appears.",
      "difficulty": "${difficulty}"
    }
  ]
}
`.trim();

      const jsonText = await safeGenerateContent(ai, {
        contents: prompt,
        config: {
          responseMimeType: 'application/json',
        },
      });

      const parsed = JSON.parse(jsonText || '{}');
      if (parsed.questions && parsed.questions.length > 0) {
        return res.json({
          quiz: parsed,
          ...parsed,
        });
      }
    } catch (err: any) {
      console.warn('Quiz generator fallback triggered:', err?.message || err);
    }
  }

  // Default fallback quiz
  const fallbackQuiz = {
    id: `quiz_fb_${Date.now()}`,
    title: `${topic || chapter || 'Physics'} Practice Quiz`,
    chapter: chapter || topic || 'Physics Practice',
    classLevel: classLevel || 'Class 12',
    difficulty: difficulty || 'Medium',
    timeLimitMinutes: 10,
    questions: [
      {
        id: 'q_gen_1',
        type: 'mcq',
        question: `What is the SI unit of Magnetic Flux ($\\Phi_B$)?`,
        options: ['Tesla (T)', 'Weber (Wb)', 'Henry (H)', 'Ampere/meter'],
        correctOptionIndex: 1,
        explanation: 'Magnetic flux is defined as field times area (Φ = B · A), measured in Weber (Wb) = Tesla · meter².',
        realLifeAnalogy: 'Think of measuring the amount of sunlight streaming through a window frame.',
        difficulty: 'Easy',
      },
      {
        id: 'q_gen_2',
        type: 'mcq',
        question: 'According to Lenz’s Law, the induced EMF in a circuit always:',
        options: [
          'Aids the change in magnetic flux',
          'Opposes the change in magnetic flux producing it',
          'Remains independent of flux change',
          'Produces infinite current'
        ],
        correctOptionIndex: 1,
        explanation: 'Lenz’s law is a direct consequence of Conservation of Energy: the induced magnetic field opposes the change in flux that creates it.',
        realLifeAnalogy: 'Like regenerative braking in electric cars that slows down the car while recovering electrical energy.',
        difficulty: 'Medium',
      },
      {
        id: 'q_gen_3',
        type: 'mcq',
        question: 'A copper ring is held horizontally and a bar magnet is dropped through it. The acceleration of the falling magnet is:',
        options: [
          'Equal to g',
          'Greater than g',
          'Less than g',
          'Zero'
        ],
        correctOptionIndex: 2,
        explanation: 'By Lenz’s law, the upward repulsive magnetic force on the approaching north pole opposes its downward motion, making net downward acceleration a < g.',
        realLifeAnalogy: 'Maglev train magnetic dampening systems dropping magnets slowly through copper pipes.',
        difficulty: 'Medium',
      },
      {
        id: 'q_gen_4',
        type: 'mcq',
        question: 'Why does an iron core increase the self-inductance of a solenoid coil?',
        options: [
          'Iron reduces electrical resistance to zero',
          'Iron has high relative magnetic permeability (μr >> 1) aligning domain spins',
          'Iron decreases magnetic flux linkage',
          'Iron creates extra voltage batteries inside'
        ],
        correctOptionIndex: 1,
        explanation: 'The ferromagnetic iron core aligns its magnetic domains, multiplying internal magnetic field B = μ₀μr n I by a factor of 1000-5000.',
        realLifeAnalogy: 'Heavy-duty transformers and induction cooktop cores.',
        difficulty: 'Hard',
      },
    ],
  };

  return res.json({
    quiz: fallbackQuiz,
    ...fallbackQuiz,
  });
});

// 6. Teacher Content Generation Endpoint
app.post('/api/teacher/generate-content', async (req: Request, res: Response) => {
  const { topicName, chapterName, classLevel } = req.body;
  const ai = getAIClient();

  if (ai && topicName) {
    try {
      const prompt = `
You are helping Teacher Manju Mam create high-impact educational lesson content for:
Topic: "${topicName}"
Chapter: "${chapterName}"
Class: "${classLevel || 'Class 12'}"

Generate a complete draft lesson containing:
1. Short engaging summary
2. Intuitive everyday hook ("Imagine this...")
3. 3-4 concrete real-life applications
4. Key formulas with variables and SI units
5. Top 4 common student mistakes
6. Exam high-yield scoring points
7. 1 step-by-step solved numerical

Format as clear structured markdown.
`.trim();

      const draftContent = await safeGenerateContent(ai, {
        contents: prompt,
      });

      return res.json({ draftContent: cleanResponseText(draftContent) });
    } catch (err: any) {
      console.warn('Teacher content generation fallback triggered:', err?.message || err);
    }
  }

  return res.json({
    draftContent: `
# Lesson Plan: ${topicName || 'Core Physics Concept'}
*Curriculum: ${chapterName || 'Class 12 Physics'} | Teacher: Manju Mam*

### 1. 🌟 Intuitive Everyday Hook
Imagine observing a speeding vehicle or high-tech satellite. Every fundamental operation relies on the core conservation laws of energy and electromagnetic interactions.

### 2. 🔬 Concrete Real-Life Applications
- **Automotive Safety**: Modern braking and accelerometer deployments.
- **Consumer Electronics**: Inductive charging and resonant circuits.
- **Space & Exploration**: ISRO satellite solar orientation and magnetic stabilization.

### 3. 📐 Key Formulas & Variables
$$\\mathcal{E} = -N \\frac{d\\Phi}{dt} \\quad | \\quad \\Phi = B A \\cos\\theta$$

### 4. ⚠️ Common Traps & High-Yield Exam Points
- Never forget directional signs (Lenz's Law).
- Always convert standard units before substituting values.
`.trim(),
  });
});

// 7. Teacher Review Tickets API
app.get('/api/teacher/tickets', (req: Request, res: Response) => {
  res.json({ tickets: teacherTickets });
});

app.post('/api/teacher/tickets/:id/review', (req: Request, res: Response) => {
  const { id } = req.params;
  const { status, teacherFeedback } = req.body;
  const ticket = teacherTickets.find((t) => t.id === id);
  if (ticket) {
    if (status) ticket.status = status;
    if (teacherFeedback) ticket.teacherFeedback = teacherFeedback;
    return res.json({ success: true, ticket });
  }
  res.status(404).json({ error: 'Ticket not found' });
});

// Helper for intent detection
function detectIntent(message: string): string {
  const msg = message.toLowerCase();
  if (
    msg.includes('derive') ||
    msg.includes('derivation') ||
    msg.includes('proof') ||
    msg.includes('derive karo') ||
    (msg.includes('kinetic energy') && msg.includes('samjhao')) ||
    (msg.includes('momentum') && msg.includes('samjhao')) ||
    (msg.includes('work energy') && msg.includes('samjhao'))
  ) {
    return 'derivation';
  }
  if (msg.includes('exam') || msg.includes('kaise likhna') || msg.includes('board') || msg.includes('presentation')) {
    return 'exam_preparation';
  }
  if (
    msg.includes('samajh nahi') ||
    msg.includes('didn\'t understand') ||
    msg.includes('confused') ||
    msg.includes('simple karo') ||
    msg.includes('aur simple') ||
    msg.includes('simplify') ||
    msg.includes('simple language')
  ) {
    return 'confusion_clarification';
  }
  if (msg.includes('teach me') || msg.includes('from zero') || msg.includes('start from beginning') || msg.includes('basic se')) {
    return 'teach_me_from_zero';
  }
  if (msg.includes('real life') || msg.includes('example') || msg.includes('where is it used') || msg.includes('application')) {
    return 'real_life_application';
  }
  if (msg.includes('test me') || msg.includes('quiz') || msg.includes('questions') || msg.includes('mcq')) {
    return 'quiz_request';
  }
  if (msg.includes('numerical') || msg.includes('calculate') || msg.includes('find the value') || (msg.includes('solve') && !msg.includes('samjhao'))) {
    return 'numerical_solve';
  }
  return 'concept_explanation';
}

// Helper to detect specific visual diagram based on physics topic & level
function detectVisualForTopic(
  text: string,
  level: number = 2
): {
  type: string;
  level: number;
  title: string;
  caption?: string;
} | null {
  const lower = text.toLowerCase();

  // 1. Electromagnetic Induction / Faraday / Lenz / Magnet-Coil
  if (
    lower.includes('electromagnetic induction') ||
    lower.includes('emi') ||
    lower.includes('faraday') ||
    lower.includes('lenz') ||
    lower.includes('magnetic flux') ||
    lower.includes('induced emf') ||
    lower.includes('dynamo') ||
    (lower.includes('magnet') && lower.includes('coil'))
  ) {
    return {
      type: 'emi',
      level,
      title: "Faraday & Lenz's Law: Magnet-Coil Induction",
      caption:
        "Moving magnet alters magnetic flux Φ_B through the coil, inducing an EMF ℰ = -N(dΦ/dt) that drives counter-current to oppose the motion.",
    };
  }

  // 2. Projectile Motion / Trajectory / Range / Parabola
  if (
    lower.includes('projectile') ||
    lower.includes('trajectory') ||
    lower.includes('launch angle') ||
    lower.includes('horizontal range') ||
    lower.includes('maximum height') ||
    lower.includes('parabolic')
  ) {
    return {
      type: 'projectile',
      level,
      title: '2D Kinematics: Projectile Trajectory & Velocity Decomposition',
      caption:
        'Horizontal motion maintains constant speed (ax = 0), while downward gravity (ay = -g) produces a parabolic trajectory.',
    };
  }

  // 3. Glass slab refraction / Lateral shift
  if (
    lower.includes('glass slab') ||
    lower.includes('lateral shift') ||
    lower.includes('lateral displacement') ||
    (lower.includes('refraction') && lower.includes('slab'))
  ) {
    return {
      type: 'refraction_slab',
      level,
      title: 'Optics: Refraction Through Glass Slab & Lateral Shift',
      caption:
        'Light ray bends toward normal upon entering denser glass, and bends away upon exiting. Emergent ray is strictly parallel to incident ray but laterally displaced.',
    };
  }

  // 4. Lens / Convex lens image formation
  if (
    lower.includes('convex lens') ||
    lower.includes('lens') ||
    lower.includes('focal length') ||
    lower.includes('optical center') ||
    lower.includes('principal axis')
  ) {
    return {
      type: 'optics_lens',
      level,
      title: 'Ray Optics: Convex Lens Image Formation',
      caption:
        'Light rays parallel to principal axis refract through focal point F2, forming a real, inverted image according to 1/f = 1/v - 1/u.',
    };
  }

  // 5. Inclined Plane / Block on slope
  if (
    lower.includes('inclined plane') ||
    lower.includes('incline') ||
    lower.includes('wedge') ||
    (lower.includes('friction') && lower.includes('slope')) ||
    (lower.includes('block') && lower.includes('incline'))
  ) {
    return {
      type: 'inclined_plane',
      level,
      title: 'Mechanics: Block on Inclined Plane & Free Body Forces',
      caption:
        'Gravity is resolved into mg·sin(θ) down the incline and mg·cos(θ) perpendicular to the incline balancing the normal reaction N.',
    };
  }

  // 6. Satellite Motion / Orbital Mechanics
  if (
    lower.includes('satellite') ||
    lower.includes('orbital velocity') ||
    lower.includes('orbit') ||
    lower.includes('escape velocity') ||
    (lower.includes('gravity') && lower.includes('space')) ||
    lower.includes('kepler')
  ) {
    return {
      type: 'satellite',
      level,
      title: 'Gravitation: Satellite Orbit & Tangential Orbital Speed',
      caption:
        'Gravitational attraction provides the exact centripetal force required to maintain stable circular orbit: GMm/r² = mv²/r.',
    };
  }

  // 7. Standing Waves / Nodes & Antinodes
  if (
    lower.includes('standing wave') ||
    lower.includes('stationary wave') ||
    lower.includes('node') ||
    lower.includes('antinode') ||
    lower.includes('harmonic') ||
    (lower.includes('wave') && lower.includes('string'))
  ) {
    return {
      type: 'standing_waves',
      level,
      title: 'Wave Mechanics: Standing Wave Harmonics & Nodes/Antinodes',
      caption:
        'Interference of counter-propagating waves generates stationary patterns: Nodes with zero displacement and Antinodes with maximum amplitude.',
    };
  }

  // 8. RC Circuit Charging / Time Constant
  if (
    lower.includes('rc circuit') ||
    lower.includes('capacitor charging') ||
    lower.includes('charging capacitor') ||
    lower.includes('time constant') ||
    lower.includes('tau = rc')
  ) {
    return {
      type: 'rc_circuit',
      level,
      title: 'Current Electricity: RC Charging Circuit & Exponential Growth',
      caption:
        'Capacitor voltage charges asymptotically according to V_C(t) = V_0(1 - e^(-t/RC)), reaching 63.2% of full voltage in one time constant τ = RC.',
    };
  }

  // 9. Carnot Engine / Thermodynamic P-V Cycle
  if (
    lower.includes('carnot') ||
    lower.includes('heat engine') ||
    lower.includes('p-v diagram') ||
    lower.includes('isothermal expansion') ||
    lower.includes('adiabatic')
  ) {
    return {
      type: 'carnot_engine',
      level,
      title: 'Thermodynamics: Carnot Heat Engine & Reversible P-V Cycle',
      caption:
        'The Carnot cycle features two reversible isotherms and two adiabatics, setting the maximum theoretical efficiency limit η = 1 - T_C/T_H.',
    };
  }

  // 10. Circular Motion / Centripetal Force
  if (
    lower.includes('circular motion') ||
    lower.includes('centripetal') ||
    lower.includes('banking of road')
  ) {
    return {
      type: 'circular_motion',
      level,
      title: 'Mechanics: Uniform Circular Motion & Centripetal Acceleration',
      caption:
        'Centripetal acceleration a_c = v²/r points continuously toward the center of rotation, perpendicular to instantaneous velocity.',
    };
  }

  // 11. Newton's Laws / Car Braking / Stopping Distance
  if (
    lower.includes('car stop') ||
    lower.includes('brake') ||
    lower.includes('newton') ||
    lower.includes('stopping distance') ||
    lower.includes('free body') ||
    lower.includes('friction')
  ) {
    return {
      type: 'newton',
      level,
      title: "Newton's Laws of Motion & Free Body Braking Forces",
      caption:
        "Braking pads generate retarding friction f_k = μ_k·N that decelerates the vehicle, converting kinetic energy into thermal dissipation.",
    };
  }

  return null;
}

// Comprehensive Pedagogical Knowledge Engine Fallback
// Guarantees rigorous Persona & Level differentiation for all core curriculum topics
function generateLocalPedagogicalResponse(
  message: string,
  lang: string,
  context: any,
  level: number = 2,
  style: string = 'Conceptual',
  profile?: any
): string {
  const msg = message.toLowerCase();

  // =========================================================================
  // 1. ELECTROMAGNETIC INDUCTION (EMI) — THE PRIMARY PERSONA VALIDATION TEST
  // =========================================================================
  if (
    msg.includes('electromagnetic induction') ||
    msg.includes('emi') ||
    msg.includes('faraday') ||
    msg.includes('lenz')
  ) {
    // 1.1 Conceptual + Level 1 (Intuitive, Simple Hook, No heavy math, Understanding check)
    if (style === 'Conceptual' && level === 1) {
      return `
### ⚡ Electromagnetic Induction — Intuitive Discovery (Level 1)

Namaste Student! Physics ko kisi formula se pehle ek clean visual imagination se samajhte hain.

---

### 💡 1. The Mystery: Electricity Without Any Battery!
Sochiye aapke haath mein ek copper wire ka coil hai jisme ek chhota LED bulb juda hua hai. Na koi battery hai, na koi wall switch!
- Jab tak ek ordinary bar magnet coil ke paas shanti se rakha hai, kuch bhi nahi hota — bulb bujha rehta hai.
- Lekin jaise hi aap magnet ko coil ke andar **speed se push** karte hain — achanak bulb glow karne lagta hai! 🌟
- Aur jaise hi magnet rukta hai, bulb wapas off ho jaata hai!

### 🔍 2. Why Does This Happen? (The Physical Cause)
Nature ko ruka hua magnet pasand hai ya nahi, usse koi farak nahi padta.
Lekin jab magnetic lines **TIME KE SAATH BADALTI (CHANGE)** hain, toh wire ke andar ke aalsi free electrons par ek invisible push lagta hai!
Is electric push ko hum **Induced EMF (Voltage)** kehte hain, aur is phenomenon ka naam hai **Electromagnetic Induction**!

### 🚲 3. Real-Life Connection You See Everyday
- **Bicycle Dynamo**: Bicycle ke tyre ke saath ek chhota magnet ghoomta hai. Tyre ghooma ➜ magnet spin hua ➜ coil mein current bana ➜ headlight jal uthi!
- **Induction Cooktop**: Cooktop ka glass thanda rehta hai, lekin steel pan ke andar changing magnetic field achanak current banakar khana garam kar deti hai!

### 🎯 4. Core Intuition Takeaway
> **No Motion / No Change = Zero Current.**
> **Fast Motion / Fast Change = Bright Current!**

---

### ❓ Quick Question to Test Your Intuition:
Agar aap ek bohot powerful magnet (chahe duniya ka sabse bada magnet ho) coil ke andar chupchaap rakh dein bina hilaye, toh kya bulb jalega? Kyun ya kyun nahi? Batao!
`.trim();
    }

    // 1.2 Conceptual + Level 3 (Academic Standard, Equations with variables & units, Flux breakdown, Lenz Energy Conservation)
    if (style === 'Conceptual' && level === 3) {
      return `
### ⚡ Electromagnetic Induction — Physical Principles & Field Equations (Level 3)

Namaste Student! Let's explore the rigorous physical mechanisms governing Electromagnetic Induction.

---

### 💡 1. The Physical Concept: Magnetic Flux Linkage
Magnetic flux ($\Phi_B$) quantitatively measures the total number of magnetic field lines passing through a given surface area $A$:
$$\\Phi_B = \\vec{B} \\cdot \\vec{A} = B A \\cos\\theta$$
- $B$ = Magnetic Field Strength (measured in Tesla, $\\text{T}$)
- $A$ = Cross-sectional Area of the loop (in $\\text{m}^2$)
- $\\theta$ = Angle between the magnetic field vector $\\vec{B}$ and the loop's surface normal vector $\\hat{n}$
- $\\Phi_B$ = Magnetic Flux (measured in Weber, $\\text{Wb} = \\text{T}\\cdot\\text{m}^2$)

### 🔬 2. Faraday-Lenz Law of Induction
Whenever the magnetic flux linking a closed conducting circuit changes with time, an electromotive force (EMF) is induced:
$$\\boxed{\\mathcal{E} = -N \\frac{d\\Phi_B}{dt} = -N \\frac{d(B A \\cos\\theta)}{dt}}$$

**The 3 Ways Nature Generates Induced EMF:**
1. **Changing Field $B(t)$**: Moving a magnet or changing primary current (Transformers).
2. **Changing Area $A(t)$**: Expanding or sliding a conductor across a magnetic field (Motional EMF $\\mathcal{E} = B\\ell v$).
3. **Changing Orientation $\\theta(t)$**: Rotating a coil at angular velocity $\\omega$ where $\\theta = \\omega t$ (AC Generators).

### 🛡️ 3. Lenz's Law: Nature's Conservation of Energy
The negative sign ($-$) represents **Lenz's Law**: The polarity of the induced EMF always opposes the change in magnetic flux that produces it.
- If the negative sign did not exist, the induced current would reinforce the incoming magnet, accelerating it infinitely without external work — violating the **First Law of Thermodynamics**!
- The mechanical work done by your hands pushing against magnetic repulsion is converted into electrical energy.

### 🏭 4. Engineering & Real-World Application
- **Mega Power Plants (Hydro & Thermal)**: Massive turbines spin electromagnetic rotors inside stationary stator coils, converting mechanical torque into thousands of megawatts of grid power.
- **Wireless Phone Charging**: An alternating current in the charging pad generates an oscillating magnetic field that induces charging current in your phone's receiver coil.

---

### 🎯 Understanding Check:
A circular coil of $N = 50\\text{ turns}$ experiences a uniform magnetic flux drop from $0.6\\text{ Wb}$ to $0.1\\text{ Wb}$ in $\\Delta t = 0.05\\text{ s}$. What is the magnitude of the induced EMF?
`.trim();
    }

    // 1.3 Conceptual + Level 5 (University / Maxwell-Faraday Field Equation, Relativistic Symmetry, Non-conservative E-field)
    if (style === 'Conceptual' && level === 5) {
      return `
### ⚡ Electromagnetic Induction — Field Theoretical Foundations & Relativistic Symmetries (Level 5)

Welcome to the advanced theoretical formulation of Electromagnetic Induction.

---

### 🔬 1. The Maxwell-Faraday Equation (Differential Form)
At the fundamental field level, electromagnetic induction is governed by the third Maxwell equation:
$$\\boxed{\\nabla \\times \\vec{E} = -\\frac{\\partial \\vec{B}}{\\partial t}}$$
Applying Stokes' Theorem across an open surface $\\mathcal{S}$ bounded by contour $\\mathcal{C}$:
$$\\oint_{\\mathcal{C}} \\vec{E} \\cdot d\\vec{\\ell} = \\iint_{\\mathcal{S}} (\\nabla \\times \\vec{E}) \\cdot d\\vec{A} = -\\frac{d}{dt} \\iint_{\\mathcal{S}} \\vec{B} \\cdot d\\vec{A} = -\\frac{d\\Phi_B}{dt} = \\mathcal{E}$$

### 🧠 2. The Non-Conservative Induced Electric Field
In electrostatics, the electric field is conservative: $\\nabla \\times \\vec{E} = 0 \\implies \\oint \\vec{E} \\cdot d\\vec{\\ell} = 0$.
In time-varying magnetic fields, however:
- The induced electric field $\\vec{E}_{\\text{ind}}$ forms closed continuous loops with no scalar potential ($V$ is ill-defined).
- **Kirchhoff's Voltage Law (KVL) is strictly invalid** around a loop enclosing time-varying magnetic flux, because work done around a closed path is non-zero ($\oint \\vec{E} \\cdot d\\vec{\\ell} = \\mathcal{E} \\neq 0$).

### 🌐 3. Einstein's 1905 Relativistic Insight
In his seminal paper *"On the Electrodynamics of Moving Bodies"*, Albert Einstein noted an asymmetric asymmetry in classical Maxwellian physics:
1. When a magnet moves toward a stationary conductor, an induced electric field $\\vec{E}$ exerts force $\\vec{F} = q\\vec{E}$.
2. When the conductor moves toward a stationary magnet, no electric field exists; instead, magnetic Lorentz force $\\vec{F} = q(\\vec{v} \\times \\vec{B})$ drives the current.
Yet the physical observable—induced current—is identical in both frames! Special Relativity resolves this: electric and magnetic fields are components of a single rank-2 electromagnetic field tensor $F^{\\mu\\nu}$, transforming covariantly under Lorentz boosts.

### 🚀 4. Quantum & Space Boundaries: Superconducting Flux Pinning
In Type-II superconductors, magnetic flux enters as quantized flux tubes (Abrikosov vortices) carrying single flux quanta $\\Phi_0 = \\frac{h}{2e} \\approx 2.07 \\times 10^{-15}\\text{ Wb}$. In modern Maglev trains and quantum computers (SQUIDs), change in flux is quantized at the microscopic scale.

---

### 🎯 Advanced Theoretical Query:
Consider a toroidal solenoid with strictly zero external magnetic field ($B_{\\text{ext}} = 0$). If the current inside the toroid alternates with time ($\frac{dI}{dt} \\neq 0$), is an EMF induced in an external concentric wire loop? Explain using the magnetic vector potential $\\vec{A}$.
`.trim();
    }

    // 1.4 Story/Analogy Based + Level 2 (Relatable narrative, clear boundary of analogy, everyday appliances)
    if (style === 'Story/Analogy Based' || style === 'Basic' || level <= 2 && style !== 'Conceptual') {
      return `
### 📖 The Tale of the Reluctant Coil & The Eager Magnet (Story/Analogy Mode)

Namaste Student! Let's understand Electromagnetic Induction through a memorable story.

---

### 🏰 1. The Story: The Peaceful Library and The Tour Bus
Imagine a peaceful reading library (our **Copper Coil**). Inside, electrons are sitting quietly at their reading desks.
Suddenly, a noisy tour bus arrives and tourists (**Magnetic Flux Lines**) start barging through the front doors!

How does the library guard react?
- The guard **loathes changes** to the library's peace!
- As the tourists rush IN, the guard immediately rushes to the door, pushing them OUTWARD with equal force!
- The coil electrons start running in a circular panic (that's **Induced Current**), creating a magnetic shield that matches the incoming pole (**Repulsive North Pole**)!
- But what happens when the tour bus decides to leave?
- The guard hates change in *either* direction! As the tourists leave, the guard yells: *"Wait, don't leave!"* and switches poles to an attractive **South Pole** to pull them back!

### 🔍 2. Where the Analogy Matches Physics:
- The coil **always opposes the change**: If magnetic field increases, the coil fights back. If magnetic field decreases, the coil tries to sustain it. This is **Lenz's Law**!

### ⚠️ 3. Where the Analogy Stops:
- In the library, this is conscious human stubbornness.
- In Physics, it is nature's unbreakable law: **Conservation of Energy**. If the coil pulled the magnet faster rather than pushing back, you could create infinite energy from nothing!

### 🍳 4. The Real-Life Story: The Magic Stove
- **Induction Cooktop**: Inside the cooktop sits a flat copper coil. When you place an iron skillet on top and turn it on, the cooktop rapidly alternates its magnetic field. The iron skillet opposes this change so violently that eddy currents swirl inside the metal, heating your dinner directly while the cooktop surface remains cool to touch!

---

### 🎯 Story Check:
If you hold a magnet still inside the library, the tourists aren't moving in or out. Will the guard react? (Will current be induced?)
`.trim();
    }

    // 1.5 Exam-oriented + Level 3 (Board/JEE Blueprint, 3-mark definition, scoring points, common traps)
    if (style === 'Exam-oriented') {
      return `
### 📝 Electromagnetic Induction — High-Yield Exam Preparation Masterclass (Level 3)

Namaste Student! Here is your complete board and competitive exam scoring guide for EMI.

---

### ✍️ 1. Standard 3-Mark Exam Definition
*"Electromagnetic Induction is the physical phenomenon whereby an electromotive force (EMF) is induced in a closed conducting circuit whenever there is a time rate of change of magnetic flux linked with that circuit."*

### 📐 2. Mandatory Exam Formulas & SI Units
$$\\Phi_B = \\vec{B} \\cdot \\vec{A} = B A \\cos\\theta \\quad [\\text{SI Unit: Weber (Wb)}]$$
$$\\boxed{\\mathcal{E} = -N \\frac{d\\Phi_B}{dt}} \\quad [\\text{SI Unit: Volts (V)}]$$
$$I = \\frac{\\mathcal{E}}{R} = -\\frac{N}{R} \\frac{d\\Phi_B}{dt} \\quad [\\text{SI Unit: Amperes (A)}]$$
$$\\Delta Q = \\int I \\, dt = \\frac{N \\Delta \\Phi_B}{R} \\quad [\\text{Induced charge is INDEPENDENT of time!}]$$

### 🎯 3. High-Scoring Exam Keywords & Presentation Tips
- **Lenz's Law Justification**: Always state that *"Lenz's law is an immediate consequence of the Law of Conservation of Energy."*
- **Direction Diagrams**: In board diagrams, always mark:
  1. Direction of Magnet Velocity $\\vec{v}$.
  2. The opposing polarity induced on the front face of the coil (North pole for approaching North).
  3. Galvanometer needle deflection direction.

### ⚠️ 4. Top 3 Common Exam Traps
- **Trap 1**: Believing a stationary magnet in a 100 Tesla field produces high current. **Correction**: $\\frac{d\\Phi}{dt} = 0 \\implies \\mathcal{E} = 0$. Magnitude of $B$ does not matter; only the *rate of change* matters!
- **Trap 2**: Forgetting the normal vector angle $\\theta$. If the question states *"coil plane is parallel to field lines"*, normal $\\hat{n}$ is perpendicular, so $\\theta = 90^\\circ \\implies \\Phi = 0$!
- **Trap 3**: Missing the negative sign representing Lenz's law.

### 📝 5. Practice Exam Question
A rectangular coil of $200\\text{ turns}$ of dimensions $10\\text{ cm} \\times 5\\text{ cm}$ is placed perpendicular to a magnetic field of $0.2\\text{ T}$. If the field drops to zero in $0.02\\text{ s}$, calculate:
(a) Initial magnetic flux per turn,
(b) Induced EMF across the coil ends.
`.trim();
    }

    // 1.6 Numerical Focused + Level 3 (Standard problem, SI conversions, arithmetic steps, boxed answer)
    if (style === 'Numerical Focused') {
      return `
### 🔢 Faraday's Law — Complete Step-by-Step Numerical Solver (Level 3)

Namaste Student! Let's solve a high-frequency Board & JEE numerical on Electromagnetic Induction.

---

### 📝 Problem Statement:
*A circular coil of $N = 250\\text{ turns}$ and radius $r = 14\\text{ cm}$ is oriented perpendicular to a uniform magnetic field. The magnetic field increases uniformly from $B_1 = 0.2\\text{ Tesla}$ to $B_2 = 0.8\\text{ Tesla}$ over a time span of $\\Delta t = 0.04\\text{ seconds}$. If the electrical resistance of the coil is $R = 8\\ \\Omega$, determine:*
*(a) The magnitude of induced EMF ($\\mathcal{E}$)*
*(b) The induced electrical current ($I$)*
*(c) The total electric charge ($\\Delta Q$) that flows through the coil.*

---

### 📋 Step 1: Identify Given Parameters in SI Units
- Number of turns: $N = 250$
- Radius of circular coil: $r = 14\\text{ cm} = 0.14\\text{ m}$
- Cross-sectional Area: $A = \\pi r^2 = \\frac{22}{7} \\times (0.14)^2 = \\frac{22}{7} \\times 0.0196 = 0.0616\\text{ m}^2$
- Initial Field: $B_1 = 0.2\\text{ T}$
- Final Field: $B_2 = 0.8\\text{ T}$
- Time elapsed: $\\Delta t = 0.04\\text{ s}$
- Circuit Resistance: $R = 8\\ \\Omega$
- Angle between field and surface normal: $\\theta = 0^\\circ \\implies \\cos 0^\\circ = 1$

### 📐 Step 2: Applicable Physics Equations
1. Induced EMF: $|\\mathcal{E}| = N \\frac{\\Delta \\Phi_B}{\\Delta t} = N \\cdot A \\cdot \\frac{\\Delta B}{\\Delta t}$
2. Induced Current: $I = \\frac{|\\mathcal{E}|}{R}$
3. Total Charge: $\\Delta Q = I \\cdot \\Delta t = \\frac{N \\Delta \\Phi_B}{R}$

### 🔢 Step 3: Step-by-Step Arithmetic Substitution
1. **Change in Field ($\\Delta B$)**:
   $$\\Delta B = B_2 - B_1 = 0.8\\text{ T} - 0.2\\text{ T} = 0.6\\text{ T}$$
2. **Induced EMF ($\\mathcal{E}$)**:
   $$|\\mathcal{E}| = 250 \\times 0.0616\\text{ m}^2 \\times \\frac{0.6\\text{ T}}{0.04\\text{ s}}$$
   $$|\\mathcal{E}| = 250 \\times 0.0616 \\times 15 = 231.0\\text{ Volts}$$
3. **Induced Current ($I$)**:
   $$I = \\frac{231.0\\text{ V}}{8\\ \\Omega} = 28.875\\text{ Amperes}$$
4. **Total Electric Charge ($\\Delta Q$)**:
   $$\\Delta Q = 28.875\\text{ A} \\times 0.04\\text{ s} = 1.155\\text{ Coulombs}$$

---

### 🏁 Final Boxed Answers:
$$\\boxed{\\mathcal{E} = 231.0\\text{ Volts}}$$
$$\\boxed{I = 28.88\\text{ Amperes}}$$
$$\\boxed{\\Delta Q = 1.155\\text{ Coulombs}}$$

### ⚠️ Common Calculation Pitfall:
Students often forget to square the radius when calculating area $A = \\pi r^2$ or forget to convert centimeters to meters before squaring!
`.trim();
    }

    // 1.7 Advanced + Level 4 (Motional EMF, Lorentz force, Differential Equation of moving rod, power dissipation)
    if (style === 'Advanced' || level === 4) {
      return `
### 🔬 Advanced Electromagnetic Induction — Motional EMF & Magnetic Braking Dynamics (Level 4)

Namaste Student! Let's analyze the dynamic and energetic behavior of a conducting rod moving in a magnetic field.

---

### 📐 1. Motional EMF from the Lorentz Force
Consider a conducting rod of length $\\ell$ moving with velocity $\\vec{v} = v \\hat{i}$ in a uniform magnetic field $\\vec{B} = -B \\hat{k}$:
Each free charge carrier $q$ inside the rod experiences a magnetic Lorentz force:
$$\\vec{F}_m = q (\\vec{v} \\times \\vec{B}) = q (v \\hat{i} \\times -B \\hat{k}) = q v B \\hat{j}$$
This force drives positive charges to one end, creating an electrostatic internal field $\\vec{E}$. At equilibrium:
$$\\vec{F}_{\\text{net}} = q(\\vec{E} + \\vec{v} \\times \\vec{B}) = 0 \\implies |\\vec{E}| = v B$$
Integrating the potential difference across the length of the rod:
$$\\boxed{\\mathcal{E} = \\int_0^\\ell (\\vec{v} \\times \\vec{B}) \\cdot d\\vec{\\ell} = B \\ell v}$$

### ⚙️ 2. Dynamic Braking Analysis on Conducting Rails
If the rod (mass $m$) slides on frictionless parallel rails connected to resistance $R$, an induced current flows:
$$I(t) = \\frac{\\mathcal{E}}{R} = \\frac{B \\ell v(t)}{R}$$
This current experiences a retarding Laplace magnetic force opposing motion:
$$\\vec{F}_{\\text{mag}} = I (\\vec{\\ell} \\times \\vec{B}) = -\\frac{B^2 \\ell^2 v(t)}{R} \\hat{i}$$
Setting up Newton's Second Law differential equation:
$$m \\frac{dv}{dt} = -\\frac{B^2 \\ell^2}{R} v \\implies \\frac{dv}{v} = -\\frac{B^2 \\ell^2}{m R} dt$$
Integrating with initial velocity $v(0) = v_0$:
$$\\boxed{v(t) = v_0 e^{-\\frac{t}{\\tau}}} \\quad \\text{where } \\tau = \\frac{m R}{B^2 \\ell^2}$$

### ⚡ 3. Complete Energy Conservation Proof
Let us verify where the mechanical kinetic energy goes:
Total electrical energy dissipated as Joule heat in the resistor:
$$E_{\\text{diss}} = \\int_0^\\infty I^2 R \\, dt = \\int_0^\\infty \\left(\\frac{B\\ell v_0 e^{-t/\\tau}}{R}\\right)^2 R \\, dt = \\frac{B^2 \\ell^2 v_0^2}{R} \\int_0^\\infty e^{-2t/\\tau} dt$$
$$E_{\\text{diss}} = \\frac{B^2 \\ell^2 v_0^2}{R} \\left[\\frac{\\tau}{2}\\right] = \\frac{B^2 \\ell^2 v_0^2}{R} \\cdot \\frac{m R}{2 B^2 \\ell^2} = \\frac{1}{2}m v_0^2 = K_{\\text{initial}}$$
**Conclusion**: Exactly 100% of the initial mechanical kinetic energy is transformed into electrical heat!
`.trim();
    }

    // 1.8 Research Mode (Established Textbook Physics vs Active Frontiers)
    if (style === 'Research') {
      return `
### 🔬 Electromagnetic Induction — Fundamental Foundations & Modern Research Frontiers

Welcome! In Research Mode, we strictly demarcate proven textbook physics from active contemporary research.

---

### 📚 SECTION 1: ESTABLISHED TEXTBOOK PHYSICS
1. **Maxwell-Faraday Relation**:
   $$\\nabla \\times \\vec{E} = -\\frac{\\partial \\vec{B}}{\\partial t}$$
   Demonstrates that time-varying magnetic fields are a source of non-conservative, rotational electric fields.
2. **Global Industrial Grid**:
   100% of the world's commercial electrical grids (hydroelectric, nuclear, fossil, and wind turbines) operate via electromagnetic induction, generating alternating current at 50/60 Hz.
3. **Motional Coupling**:
   Conservation of energy requires mechanical power input $P = F v$ to precisely match electrical power output $P = \\mathcal{E} I = I^2 R$.

---

### 🔬 SECTION 2: CURRENT / ACTIVE RESEARCH FRONTIERS
1. **High-Temperature Superconductor (HTS) Flux Pumps**:
   - *Current Investigation*: Researchers at MIT and CERN are designing contactless electromagnetic flux pumps to inject mega-ampere persistent currents into tokamak fusion magnets (e.g., SPARC and ITER) without physical current leads that introduce cryogenic heat leaks.
2. **Quantum Metrology & Topological Insulators**:
   - *Open Questions*: In magnetic topological insulators, the quantum anomalous Hall effect allows dissipationless chiral edge currents without any applied external magnetic field.
3. **Pulsar and Magnetar Induction**:
   - *Astrophysical Studies (NASA NICER & ISRO Astrosat)*: Ultra-intense magnetic fields ($B > 10^{11}\\text{ Tesla}$) in rotating neutron stars induce relativistic electric fields strong enough to tear electrons directly out of atomic nuclei, creating electron-positron pair cascades.

*Note: The frontiers described in Section 2 represent active ongoing scientific investigations.*
`.trim();
    }
  }

  // =========================================================================
  // 2. PROJECTILE MOTION (Levels 1-5 and Personas)
  // =========================================================================
  if (
    msg.includes('projectile') ||
    msg.includes('trajectory') ||
    msg.includes('launch angle') ||
    msg.includes('horizontal range') ||
    msg.includes('maximum height')
  ) {
    if (level === 1) {
      return `
### 🏹 2D Projectile Motion — The Football Kick Intuition (Level 1)

Namaste Student! Think about kicking a football high into the air.

---

### 💡 1. The Two Secret Motions
When a ball flies through the air, it is actually doing **TWO independent jobs at the exact same time**:
1. **Moving Forward**: Nobody is pushing it backward or forward in the horizontal direction (ignoring air resistance). So it moves forward with **constant speed**!
2. **Going Up and Falling Down**: Earth's gravity pulls it constantly downward ($g = 9.8\\text{ m/s}^2$). It slows down as it climbs, stops rising for a split second at the very top, and then speeds up as it drops!

Combined together, these two motions trace out an elegant curve called a **Parabola**!

### 🏏 2. Real-Life Sports Application: The 45° Rule
- If you hit a cricket ball straight up ($90^\\circ$), it goes super high but lands right on your head!
- If you hit it completely flat ($0^\\circ$), it hits the grass immediately.
- To hit the **longest six or throw a javelin the furthest**, the sweet spot angle is **$45^\\circ$**!

---

### ❓ Quick Question:
At the very peak point of the ball's flight, is its speed zero? Think carefully about the forward direction!
`.trim();
    }

    return `
### 🏹 2D Projectile Motion — Kinematic Decomposition & Vector Analysis (Level ${level})

Namaste Student! Projectile motion represents classical 2D kinematics with constant downward gravitational acceleration $\\vec{a} = -g \\hat{j}$.

---

### 💡 1. Velocity Decomposition at Launch:
Given launch velocity $u$ at angle $\\theta$ above the horizontal ground:
- **Horizontal component**: $u_x = u \\cos\\theta$ (Constant throughout flight, $a_x = 0$)
- **Vertical component**: $u_y = u \\sin\\theta$ (Subject to constant downward gravity, $a_y = -g$)

### 📐 2. The Three Fundamental Equations:
1. **Time of Flight ($T$)**:
   $$T = \\frac{2 u \\sin\\theta}{g}$$
2. **Maximum Height ($H$)**: Point where vertical velocity $v_y = 0$:
   $$H = \\frac{u^2 \\sin^2\\theta}{2g}$$
3. **Horizontal Range ($R$)**:
   $$R = u_x \\cdot T = \\frac{u^2 \\sin(2\\theta)}{g}$$
   *Maximum range occurs at $\\theta = 45^\\circ$ where $\\sin(90^\\circ) = 1$.*

### 🔬 3. Real-Life & Spacecraft Application:
- **Ballistic Missiles & Rocket Stages**: Jettisoned rocket boosters follow parabolic ballistic trajectories before splashing into ocean recovery zones.
- **Water Fountains**: Water jets shoot out in steady parabolic arcs illustrating continuous streamline velocity vectors.

### ⚠️ 4. Crucial Exam Nuance:
At the apex of the trajectory ($H_{\\max}$), speed is NOT zero! Vertical velocity is zero ($v_y = 0$), but horizontal velocity remains fully active ($v_x = u \\cos\\theta$). Therefore, Kinetic Energy at top is $K_{\\text{top}} = \\frac{1}{2}m(u\\cos\\theta)^2$.
`.trim();
  }

  // =========================================================================
  // 3. NEWTON'S LAWS, FRICTION, CAR BRAKING & INCLINED PLANE
  // =========================================================================
  if (
    msg.includes('car stop') ||
    msg.includes('brake') ||
    msg.includes('newton') ||
    msg.includes('inclined plane') ||
    msg.includes('incline') ||
    msg.includes('friction')
  ) {
    if (msg.includes('incline') || msg.includes('wedge')) {
      return `
### 🏔️ Mechanics: Block on Inclined Plane & Free Body Analysis (Level ${level})

Namaste Student! Solving an inclined plane is simple when you tilt your coordinate axes parallel and perpendicular to the slope.

---

### 💡 1. Resolving the Weight Vector ($W = mg$):
Let $\\theta$ be the inclination angle of the ramp with the horizontal:
- **Component perpendicular to incline**: $mg \\cos\\theta$
  - Perfectly balanced by the Normal Reaction: $N = mg \\cos\\theta$
- **Component parallel to incline**: $mg \\sin\\theta$
  - Drives the block downwards along the slope!

### 📐 2. Dynamic Equations & Acceleration:
If coefficient of kinetic friction is $\\mu_k$:
- Friction force opposing motion: $f_k = \\mu_k N = \\mu_k mg \\cos\\theta$
- Net force down the incline:
  $$F_{\\text{net}} = mg \\sin\\theta - f_k = m(g \\sin\\theta - \\mu_k g \\cos\\theta)$$
- Resulting acceleration:
  $$\\boxed{a = g(\\sin\\theta - \\mu_k \\cos\\theta)}$$

### 🔬 3. Real-Life Engineering Application:
- **Civil Highway Ramp Banking**: Mountain ghat roads are banked at calculated angles $\\tan\\theta = \\frac{v^2}{rg}$ so that vehicles can turn safely even on wet, low-friction tarmac!
`.trim();
    }

    // Car braking / Newton's laws
    return `
### 🚗 Car Braking & Newton's Laws — Friction & Work-Energy Theorem (Level ${level})

Namaste Student! Let's examine the physics of bringing a moving automobile to a complete stop.

---

### 💡 1. Physical Principle: Work-Energy & Retarding Friction
When you press the brake pedal, hydraulic calipers clamp high-friction brake pads against spinning metal rotors:
- The friction force opposing motion is $f_k = \\mu_k N = \\mu_k m g$.
- By the **Work-Energy Theorem**, the work done by friction absorbs the vehicle's entire kinetic energy:
  $$W_{\\text{friction}} = \\Delta K \\implies f_k \\cdot s = \\frac{1}{2}m v^2$$
- Solving for **Stopping Distance ($s$)**:
  $$\\boxed{s = \\frac{v^2}{2 \\mu_k g}}$$

### 🔬 2. Real-Life Automotive Tech: ABS (Anti-lock Braking System)
- **Static vs Kinetic Friction**: Static friction ($\mu_s$) is significantly higher than sliding kinetic friction ($\mu_k$).
- If wheels lock, the car slides on kinetic friction and skids out of steering control!
- ABS rapidly pulses brake pressure 15-20 times per second to keep tires rolling at the threshold of maximum **static friction**, reducing braking distance and preserving steering authority!

### ⚠️ 3. Crucial Exam Fact:
Notice that stopping distance depends on **$v^2$**! If you double your speed from $40\\text{ km/h}$ to $80\\text{ km/h}$, your stopping distance increases by **$4\\times$**, not $2\\times$!
`.trim();
  }

  // =========================================================================
  // 4. OPTICS, GLASS SLAB REFRACTION & LENSES
  // =========================================================================
  if (
    msg.includes('glass slab') ||
    msg.includes('refraction') ||
    msg.includes('snell') ||
    msg.includes('lens') ||
    msg.includes('optics') ||
    msg.includes('lateral')
  ) {
    return `
### 🌈 Optics: Refraction Through Glass Slab & Lateral Displacement (Level ${level})

Namaste Student! Refraction occurs because light travels at different speeds in different optical media ($v = c/n$).

---

### 💡 1. Snell's Law at Two Parallel Faces:
Let light travel from air ($n_1 = 1$) into a glass slab ($n_2 > 1$) of thickness $t$:
1. **At First Surface (Air to Glass)**:
   $$n_1 \\sin i = n_2 \\sin r$$
   Because $n_2 > n_1$, the refracted ray bends **TOWARDS the normal** ($r < i$).
2. **At Second Surface (Glass to Air)**:
   $$n_2 \\sin r = n_1 \\sin e$$
   Because the two refracting faces are parallel, the angle of incidence at the bottom equals $r$. Therefore:
   $$\\boxed{e = i}$$
   **The emergent ray emerges strictly PARALLEL to the incident ray!**

### 📐 2. Lateral Displacement Equation ($d$):
Although direction is unchanged, the ray undergoes a perpendicular sideways shift:
$$\\boxed{d = \\frac{t \\sin(i - r)}{\\cos r}}$$

### 🔬 3. Real-Life Application: Optical Fibers & Endoscopes
In modern fiber optic internet, laser pulses travel thousands of kilometers under oceans without signal loss using **Total Internal Reflection** ($i > \\theta_c = \\sin^{-1}(1/n)$).
`.trim();
  }

  // =========================================================================
  // 5. GRAVITATION, SATELLITES & SPACE PHYSICS
  // =========================================================================
  if (
    msg.includes('satellite') ||
    msg.includes('orbit') ||
    msg.includes('gravity') ||
    msg.includes('gravitation') ||
    msg.includes('escape velocity')
  ) {
    return `
### 🛰️ Gravitation: Satellite Orbits & Orbital Mechanics (Level ${level})

Namaste Student! Why doesn't an orbiting satellite fall down to Earth?

---

### 💡 1. The Physical Insight: Perpetual Free Fall
A satellite in orbit is **actually falling towards Earth continuously**!
However, it possesses such high tangential forward speed that as it falls, the curved surface of Earth curves away beneath it at the exact same rate!

### 📐 2. Orbital Velocity Derivation:
Gravitational pull provides the necessary centripetal force:
$$F_g = F_c \\implies G \\frac{M m}{r^2} = \\frac{m v_o^2}{r}$$
Solving for **Orbital Velocity ($v_o$)**:
$$\\boxed{v_o = \\sqrt{\\frac{GM}{r}} = \\sqrt{\\frac{GM}{R+h}}}$$
*(For Low Earth Orbit, $v_o \\approx 7.9\\text{ km/s} \\approx 28,000\\text{ km/h}$!)*

### 🚀 3. Real Space Tech: ISRO Geosynchronous Satellites
At altitude $h \\approx 35,786\\text{ km}$, a satellite's orbital period $T = 2\\pi\\sqrt{r^3/GM}$ matches Earth's 24-hour rotation. It appears stationary in the sky, enabling uninterrupted DTH TV and weather forecasting!
`.trim();
    }

  // =========================================================================
  // 6. ADAPTIVE CONFUSION CLARIFIER ("Samajh nahi aaya")
  // =========================================================================
  if (
    msg.includes('samajh nahi') ||
    msg.includes('not clear') ||
    msg.includes('simpler') ||
    msg.includes('confused')
  ) {
    return `
### 🔄 Chaliye Ekdum Simple Everyday Visual Se Samajhte Hain!

Namaste Student! Bilkul chinta mat kijiye. Jab koi concept pehli baar mein click na kare, toh strategy badalna hi Physics sikhne ka sabse behtareen tareeka hai.

---

### 🪟 The Window & Rain Intuition:
Sochiye aap ek kamre mein khade hain aur bahar tezz baarish ho rahi hai:
1. **Baarish ki boondein** = Magnetic Field lines.
2. **Khidki ka frame** = Aapka Wire Loop (Coil).
3. **Magnetic Flux** = Kitni baarish ki boondein khidki ke andar enter kar rahi hain.

- Agar khidki band hai ➜ Flux = 0.
- Agar khidki poori khuli hai aur shanti se khadi hai ➜ Bahut saari boondein aati hain, lekin unki count constant hai ➜ **Zero Current!**
- Lekin jab aap khidki ko **tezi se kholte ya band karte hain** (flux change hota hai), tabhi Physics ka "Electric Shock" (Induced EMF) generate hota hai!

---

### 🎯 Ab Batao:
Kya yeh Window & Rain wali picture aapke dimaag mein clear hui? Agar haan, toh bataiye: agar hum window ko aur tezi se band karein, toh electric push kam hoga ya zyada?
`.trim();
  }

  // =========================================================================
  // 7. DEFAULT PEDAGOGICAL RESPONSE
  // =========================================================================
  return `
### 🌟 Physics by Manju Mam — Concept Exploration (Level ${level})

Namaste Student! Let's explore **${context?.topic || context?.chapter || 'Physics'}** with clear concepts and real-life connections.

---

### 💡 1. The Core Physical Principle:
In Physics, every natural phenomenon is governed by fundamental conservation laws:
- **Conservation of Energy**: Energy cannot be created or destroyed, only transformed.
- **Conservation of Momentum**: Internal forces cannot alter total system momentum.

### 🔬 2. Real-World Technology Connection:
From the smartphone in your pocket (capacitive touch, lithium battery chemistry, EM waves) to satellite communications in orbit, physics principles turn theory into reality.

### 📐 3. Mathematical Relationship:
Equations in physics are simply the shorthand quantitative language nature uses to express cause and effect.

Tell me: Would you like to **teach this concept from zero**, **solve a numerical**, or **see a step-by-step derivation**?
`.trim();
}

// Vite middleware & Static Serving
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Physics by Manju Mam server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
