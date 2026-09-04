import {
  Course,
  TeacherContent,
  NumericalProblem,
  DerivationItem,
  Quiz,
  ResearchArticle,
  UserProfile,
  StudentLearningState,
  StudentTicket,
  VirtualLab
} from '../types';

export const DEFAULT_STUDENT_PROFILE: UserProfile = {
  id: 'student_physics_12',
  name: 'Student',
  email: 'student@physicsbymanju.edu',
  role: 'student',
  classLevel: 'Class 12',
  board: 'CBSE',
  examTarget: 'JEE Main & Advanced 2026',
  preferredLanguage: 'Hinglish',
  learningLevel: 'Intermediate',
  physicsExperience: 'Need Revision',
  createdAt: '2026-01-15',
};

export const DEFAULT_TEACHER_PROFILE: UserProfile = {
  id: 'teacher_manju_mam',
  name: 'Manju Mam',
  email: 'manju.mam@physicsbymanju.edu',
  role: 'teacher',
  classLevel: 'Class 12',
  preferredLanguage: 'Hinglish',
  createdAt: '2024-05-01',
};

export const INITIAL_LEARNING_STATE: StudentLearningState = {
  currentTopic: "Faraday's Law of Electromagnetic Induction",
  currentChapter: 'Electromagnetic Induction',
  masteryEstimate: 72,
  completedTopics: [
    'Magnetic Flux Definition',
    "Ohm's Law & Circuit Fundamentals",
    "Newton's First & Second Laws of Motion",
    'Electric Charges and Fields',
    'Coulomb Law & Superposition Principle',
  ],
  weakTopics: [
    {
      topicId: 'topic_electric_potential',
      topicName: 'Electric Potential & Equipotential Surfaces',
      chapterName: 'Electrostatic Potential and Capacitance',
      accuracy: 62,
      recommendedPrerequisites: [
        'Electric Field Lines Revision',
        'Conservative Forces and Work Done in Physics',
        'Potential Difference vs Potential Energy',
        'Relation between E and V (E = -dV/dr)',
        'Basic Numericals on Point Charges',
      ],
    },
    {
      topicId: 'topic_lenz_direction',
      topicName: "Lenz's Law & Direction of Induced Current",
      chapterName: 'Electromagnetic Induction',
      accuracy: 68,
      recommendedPrerequisites: [
        'Right Hand Thumb Rule & Magnetic Fields',
        'Conservation of Energy in Induction',
        'Opposing Flux Concept',
      ],
    },
  ],
  strongTopics: [
    "Newton's Laws of Motion",
    'Magnetic Flux Calculation',
    'Series & Parallel Resistors',
    'Total Internal Reflection',
  ],
  recentMistakes: [
    'Forgot negative sign in Faraday-Lenz equation: e = -N(dΦ/dt)',
    'Confused electric potential (scalar, Volts) with electric field (vector, V/m)',
    'Missed converting cm² to m² in magnetic flux area calculations',
  ],
  preferredExplanationStyle: 'Conceptual',
  quizPerformance: {
    totalQuizzes: 14,
    averageScore: 78,
    numericalAccuracy: 71,
    conceptualAccuracy: 86,
  },
  totalStudyMinutes: 340,
  learningStreakDays: 7,
  lastActiveDate: '2026-08-31',
  recentActivity: [
    {
      id: 'act_1',
      type: 'chat',
      title: 'Doubt solved on Lenz Law and Energy Conservation',
      timestamp: '2 hours ago',
    },
    {
      id: 'act_2',
      type: 'numerical',
      title: 'Solved Class 12 Faraday Induction Numerical (Self-Inductance)',
      timestamp: '5 hours ago',
      score: 100,
    },
    {
      id: 'act_3',
      type: 'quiz',
      title: 'Electromagnetic Induction Speed Quiz',
      timestamp: 'Yesterday',
      score: 85,
    },
    {
      id: 'act_4',
      type: 'lab',
      title: 'Experimented with Coil & Magnet Simulation in Virtual Lab',
      timestamp: '2 days ago',
    },
  ],
};

export const COURSES_DATA: Course[] = [
  {
    id: 'course_class12',
    title: 'Class 12 Physics (Board + JEE/NEET)',
    code: 'PHY-1201',
    description:
      'Master complete Class 12 Physics syllabus with deep conceptual intuition, derivations, board exam presentation techniques, and JEE/NEET numerical shortcuts.',
    classLevel: 'Class 12',
    totalChapters: 14,
    enrolledStudentsCount: 3420,
    thumbnailGradient: 'from-amber-500/20 via-orange-500/10 to-indigo-950/40',
    chapters: [
      {
        id: 'chap_emi',
        courseId: 'course_class12',
        title: 'Electromagnetic Induction (EMI)',
        description:
          'Discover how changing magnetic fields generate electric currents. From bicycle dynamos and induction cooktops to gigantic hydroelectric power generators.',
        iconName: 'Zap',
        classLevel: ['Class 12', 'JEE Main', 'NEET'],
        topicsCount: 8,
        masteryPercentage: 72,
        nodes: [
          {
            id: 'node_mag_flux',
            title: 'Magnetic Flux (Φ = B · A · cos θ)',
            chapterId: 'chap_emi',
            description:
              'Total number of magnetic field lines passing perpendicular through a given surface area. Measured in Weber (Wb) or Tesla·m².',
            formula: 'Φ = \\vec{B} \\cdot \\vec{A} = B A \\cos\\theta',
            realLifeExample:
              'Holding an open window frame against blowing wind: maximum breeze passes when facing directly, zero breeze when held parallel to the wind.',
            prerequisites: ['Dot product of vectors', 'Magnetic Field B definition'],
            subtopics: ['Unit of Flux (Weber)', 'Positive, Negative & Zero Flux'],
            difficulty: 'Easy',
          },
          {
            id: 'node_faraday_law',
            title: "Faraday's Laws of Induction",
            chapterId: 'chap_emi',
            description:
              'The magnitude of induced EMF in any closed circuit is directly proportional to the time rate of change of magnetic flux through the circuit.',
            formula: '\\mathcal{E} = -N \\frac{d\\Phi_B}{dt}',
            realLifeExample:
              'Bicycle bottle dynamo: as your tire turns the magnet inside a coil faster, the bicycle headlight glows brighter!',
            prerequisites: ['Magnetic Flux', 'Differentiation w.r.t time'],
            subtopics: ['Faraday First Law (Qualitative)', 'Faraday Second Law (Quantitative)'],
            difficulty: 'Medium',
          },
          {
            id: 'node_lenz_law',
            title: "Lenz's Law & Energy Conservation",
            chapterId: 'chap_emi',
            description:
              'The direction of induced current is always such that it opposes the change in magnetic flux that produces it. It is a direct manifestation of Conservation of Energy.',
            formula: '\\mathcal{E} = -\\frac{d\\Phi}{dt} \\quad \\text{(The minus sign represents Lenz)}',
            realLifeExample:
              'Maglev train eddy-current braking: when copper plates move rapidly past powerful magnets, opposing currents generate immediate smooth braking without mechanical friction!',
            prerequisites: ["Faraday's Law", 'Work-Energy Theorem'],
            subtopics: ["Lenz's Rule", 'Eddy Currents', 'Magnetic Damping'],
            difficulty: 'Medium',
          },
          {
            id: 'node_motional_emf',
            title: 'Motional EMF (e = B v l)',
            chapterId: 'chap_emi',
            description:
              'EMF induced across the ends of a conducting rod moving with velocity v through a perpendicular magnetic field B.',
            formula: '\\mathcal{E} = B \\cdot v \\cdot l',
            realLifeExample:
              'An airplane flying through Earth’s magnetic field develops a measurable potential difference between the tips of its wings!',
            prerequisites: ['Lorentz Force on free electrons F = q(v x B)'],
            subtopics: ['Straight conductor in uniform B', 'Rotating rod EMF (1/2 B ω l²)'],
            difficulty: 'Medium',
          },
          {
            id: 'node_self_mutual_inductance',
            title: 'Self & Mutual Inductance (L & M)',
            chapterId: 'chap_emi',
            description:
              'Electrical inertia: the property of a coil to oppose any change in current passing through itself (L) or in a nearby coil (M). Measured in Henry (H).',
            formula: 'e = -L \\frac{dI}{dt}, \\quad U = \\frac{1}{2} L I^2',
            realLifeExample:
              'Wireless smartphone chargers: alternating current in the charging pad coil induces voltage directly in the receiving coil inside your phone via mutual induction.',
            prerequisites: ['Magnetic Field of Solenoid', "Faraday's Law"],
            subtopics: ['Solenoid Inductance Formula', 'Energy Stored in Inductor', 'Coefficient of Coupling'],
            difficulty: 'Hard',
          },
          {
            id: 'node_ac_generator',
            title: 'AC Generator & Transformers',
            chapterId: 'chap_emi',
            description:
              'Rotating a coil in a uniform magnetic field produces sinusoidal alternating EMF. Transformers step up or step down AC voltages with near 98% efficiency.',
            formula: 'e = N B A \\omega \\sin(\\omega t), \\quad \\frac{V_s}{V_p} = \\frac{N_s}{N_p} = \\frac{I_p}{I_s}',
            realLifeExample:
              'Laptop and smartphone chargers step down 220V AC wall outlet voltage to safe 5V/20V DC using high-frequency mini transformers.',
            prerequisites: ['Mutual Inductance', 'Circular Motion and Angular Frequency'],
            subtopics: ['Step-up vs Step-down', 'Energy Losses in Transformers (Copper, Hysteresis, Eddy)'],
            difficulty: 'Hard',
          },
        ],
      },
      {
        id: 'chap_electrostatics',
        courseId: 'course_class12',
        title: 'Electrostatic Potential & Capacitance',
        description:
          'Understand conservative electric fields, potential energy, equipotential surfaces, and dielectric storage in capacitors.',
        iconName: 'BatteryCharging',
        classLevel: ['Class 12', 'JEE Main', 'NEET'],
        topicsCount: 7,
        masteryPercentage: 62,
        nodes: [
          {
            id: 'node_electric_potential',
            title: 'Electric Potential (V = W / q)',
            chapterId: 'chap_electrostatics',
            description:
              'Work done per unit positive charge in bringing a test charge from infinity to a point in an electric field against electrostatic force.',
            formula: 'V = \\frac{1}{4\\pi\\varepsilon_0} \\frac{q}{r}, \\quad E = -\\frac{dV}{dr}',
            realLifeExample:
              'A standard 9V battery has a potential difference of 9 Joules of energy for every 1 Coulomb of charge pushed through the circuit.',
            prerequisites: ['Work Done in Conservative Fields', 'Coulomb Force'],
            subtopics: ['Potential of Point Charge', 'Electric Dipole Potential', 'Equipotential Surfaces'],
            difficulty: 'Medium',
          },
          {
            id: 'node_capacitors',
            title: 'Capacitors and Dielectrics (C = Q / V)',
            chapterId: 'chap_electrostatics',
            description:
              'A device to store electrostatic potential energy in an electric field between two conductors. Dielectrics increase capacitance by factor K.',
            formula: 'C = \\frac{\\varepsilon_0 A}{d}, \\quad C_{\\text{dielectric}} = K C_0, \\quad U = \\frac{1}{2} C V^2',
            realLifeExample:
              'Camera flash unit and medical defibrillators: charge accumulates gradually from a low-power battery, then discharges thousands of Joules in milliseconds!',
            prerequisites: ['Electric Potential', 'Uniform Electric Field between parallel plates'],
            subtopics: ['Parallel Plate Capacitor', 'Series and Parallel Combinations', 'Dielectric Polarization'],
            difficulty: 'Hard',
          },
        ],
      },
      {
        id: 'chap_ray_optics',
        courseId: 'course_class12',
        title: 'Ray Optics and Optical Instruments',
        description:
          'Geometrical optics, refraction through spherical surfaces, thin lens formula, prisms, compound microscopes, and astronomical telescopes.',
        iconName: 'Eye',
        classLevel: ['Class 12', 'JEE Main', 'NEET'],
        topicsCount: 9,
        masteryPercentage: 84,
        nodes: [
          {
            id: 'node_snell_tir',
            title: "Snell's Law & Total Internal Reflection (TIR)",
            chapterId: 'chap_ray_optics',
            description:
              'When light travels from denser to rarer medium at an angle greater than critical angle (sin C = 1/μ), 100% of light is reflected back without loss.',
            formula: '\\mu_1 \\sin\\theta_1 = \\mu_2 \\sin\\theta_2, \\quad \\sin C = \\frac{1}{\\mu}',
            realLifeExample:
              'High-speed optical fiber internet cables guide terabits of laser data across oceans by continuous Total Internal Reflection with zero light escape!',
            prerequisites: ['Refraction of Light', 'Refractive Index'],
            subtopics: ['Critical Angle', 'Optical Fibers', 'Prism Periscopes', 'Mirage in Deserts'],
            difficulty: 'Medium',
          },
          {
            id: 'node_lens_maker',
            title: "Lens Maker's Formula & Optical Power",
            chapterId: 'chap_ray_optics',
            description:
              'Relates focal length f to the refractive index of glass and the radii of curvature of the two spherical surfaces.',
            formula: '\\frac{1}{f} = (\\mu - 1) \\left( \\frac{1}{R_1} - \\frac{1}{R_2} \\right), \\quad P = \\frac{1}{f(m)}',
            realLifeExample:
              'Optometrists use this exact mathematical formula to design prescription eyeglass lenses to correct myopia (nearsightedness) and hypermetropia.',
            prerequisites: ['Refraction at Single Spherical Surface', 'Sign Convention'],
            subtopics: ['Convex vs Concave Lenses', 'Combination of Thin Lenses', 'Power in Diopters'],
            difficulty: 'Hard',
          },
        ],
      },
      {
        id: 'chap_modern_physics',
        courseId: 'course_class12',
        title: 'Dual Nature of Radiation & Quantum Physics',
        description:
          'Wave-particle duality, Einstein photoelectric equation, de Broglie matter waves, Bohr model of hydrogen atom, and nuclear physics.',
        iconName: 'Atom',
        classLevel: ['Class 12', 'JEE Main', 'NEET'],
        topicsCount: 8,
        masteryPercentage: 80,
        nodes: [
          {
            id: 'node_photoelectric',
            title: "Einstein's Photoelectric Equation",
            chapterId: 'chap_modern_physics',
            description:
              'Photons transfer discrete packets of energy (E = hν). If photon energy exceeds work function Φ₀, photoelectrons are ejected instantaneously.',
            formula: 'h\\nu = \\Phi_0 + K_{\\text{max}} = h\\nu_0 + e V_0',
            realLifeExample:
              'Solar photovoltaic panels on rooftops convert incoming sunlight photons directly into electrical current powering our homes and satellites.',
            prerequisites: ['Energy of Photon E = hc/λ', 'Conservation of Energy'],
            subtopics: ['Threshold Frequency ν₀', 'Work Function Φ₀', 'Stopping Potential V₀'],
            difficulty: 'Medium',
          },
        ],
      },
    ],
  },
  {
    id: 'course_class11',
    title: 'Class 11 Physics (Mechanics & Waves)',
    code: 'PHY-1101',
    description:
      'Foundation of all physics: Kinematics, Newton’s Laws of Motion, Work Energy Power, Rotational Dynamics, Gravitation, and Thermodynamics.',
    classLevel: 'Class 11',
    totalChapters: 15,
    enrolledStudentsCount: 4120,
    thumbnailGradient: 'from-emerald-500/20 via-teal-500/10 to-indigo-950/40',
    chapters: [
      {
        id: 'chap_nl_motion',
        courseId: 'course_class11',
        title: "Newton's Laws of Motion & Friction",
        description:
          'Inertia, momentum change, action-reaction pairs, free body diagrams, and friction in machines and transport.',
        iconName: 'Compass',
        classLevel: ['Class 11', 'JEE Main', 'NEET'],
        topicsCount: 8,
        masteryPercentage: 88,
        nodes: [
          {
            id: 'node_newton_laws',
            title: "Newton's 3 Laws & Momentum Conservation",
            chapterId: 'chap_nl_motion',
            description:
              'First Law defines inertia; Second Law quantifies Force as rate of change of momentum (F = dp/dt = ma); Third Law states forces always occur in equal opposite pairs.',
            formula: '\\vec{F}_{\\text{net}} = m\\vec{a}, \\quad \\vec{p} = m\\vec{v}, \\quad \\vec{F}_{12} = -\\vec{F}_{21}',
            realLifeExample:
              'Seat belts save lives by extending collision time (Δt), which drastically reduces the impulsive force (F = Δp/Δt) exerted on your chest during sudden car braking!',
            prerequisites: ['Velocity and Acceleration vectors', 'Mass as inertia measure'],
            subtopics: ['Impulse-Momentum Theorem', 'Rocket Propulsion Principle', 'Free Body Diagrams'],
            difficulty: 'Easy',
          },
        ],
      },
      {
        id: 'chap_gravitation',
        courseId: 'course_class11',
        title: 'Gravitation & Orbital Mechanics',
        description:
          "Universal law of gravitation, gravitational potential energy, orbital velocity, escape speed, and Kepler's laws of planetary motion.",
        iconName: 'Globe',
        classLevel: ['Class 11', 'JEE Main', 'NEET'],
        topicsCount: 6,
        masteryPercentage: 75,
        nodes: [
          {
            id: 'node_orbital_escape',
            title: 'Orbital & Escape Velocity (vₒ & vₑ)',
            chapterId: 'chap_gravitation',
            description:
              'Escape velocity is the minimum speed needed for an object to break free from Earth gravitational field without further propulsion (11.2 km/s).',
            formula: 'v_e = \\sqrt{\\frac{2GM}{R}} = \\sqrt{2gR} \\approx 11.2 \\text{ km/s}, \\quad v_o = \\sqrt{\\frac{GM}{R+h}}',
            realLifeExample:
              'ISRO rocket launches for Chandrayaan and Aditya-L1 achieve orbital insertion speed (~7.8 km/s in low Earth orbit) and trans-lunar escape velocity.',
            prerequisites: ['Gravitational Potential Energy U = -GMm/r', 'Centripetal Force F = mv²/r'],
            subtopics: ['Geostationary vs Polar Satellites', "Kepler's Three Laws", 'Weightlessness in Space'],
            difficulty: 'Medium',
          },
        ],
      },
    ],
  },
];

export const TEACHER_APPROVED_CONTENT: TeacherContent[] = [
  {
    id: 'tc_faraday_1',
    topicId: 'node_faraday_law',
    topicName: "Faraday's Law of Electromagnetic Induction",
    chapterName: 'Electromagnetic Induction',
    title: 'Mastering Faraday Law: From Intuition to JEE Advanced Numericals',
    authorName: 'Manju Mam',
    status: 'Approved',
    summary:
      'Electromagnetic induction is the cornerstone of modern electrical civilization. Whenever the magnetic flux linked with a closed coil changes with time, an electromotive force (EMF) is generated.',
    intuition:
      'Imagine sitting next to a window. If the wind blows steadily at a fixed rate, nothing surprises you. But if you suddenly swing the window wider, or if a sudden gust of wind rushes through, the curtains fly vigorously! In Physics, nature does not care about constant magnetic field; it only reacts with an electric surge when the magnetic flux CHANGES with time.',
    realLifeApplications: [
      '⚡ Electric Power Generators: Coal, hydro, or nuclear turbines rotate massive magnetic coils inside stator loops to light up entire cities.',
      '🍳 Induction Cooktops: High-frequency alternating magnetic fields generate eddy currents inside ferromagnetic steel pans, heating the food directly without heating the glass surface!',
      '🚲 Bicycle Dynamos: A small magnet spins against the tire rim to illuminate the front light.',
      '💳 Metal Detectors & Airport Scanners: A pulse of magnetic field induces transient currents in concealed metal objects, triggering audio alerts.',
    ],
    keyFormulas: [
      {
        name: 'Induced EMF (Faraday-Lenz Law)',
        equation: '\\mathcal{E} = -N \\frac{d\\Phi_B}{dt} = -N \\frac{d}{dt}(B A \\cos\\theta)',
        variables: [
          { symbol: '\\mathcal{E}', description: 'Induced Electromotive Force (Voltage)', unit: 'Volts (V)' },
          { symbol: 'N', description: 'Number of turns in the coil', unit: 'Dimensionless' },
          { symbol: '\\Phi_B', description: 'Magnetic Flux through a single loop', unit: 'Weber (Wb)' },
          { symbol: 't', description: 'Time', unit: 'Seconds (s)' },
        ],
      },
      {
        name: 'Induced Current',
        equation: 'I = \\frac{\\mathcal{E}}{R} = -\\frac{N}{R} \\frac{d\\Phi_B}{dt}',
        variables: [
          { symbol: 'I', description: 'Induced Current in the circuit', unit: 'Amperes (A)' },
          { symbol: 'R', description: 'Total resistance of the closed loop', unit: 'Ohms (\\Omega)' },
        ],
      },
    ],
    commonMistakes: [
      '❌ Forgetting the minus sign representing Lenz’s law (Conservation of Energy).',
      '❌ Assuming that a large static magnetic field creates EMF. Static B gives ZERO flux change!',
      '❌ Forgetting to convert coil dimensions from cm² to m² (1 cm² = 10⁻⁴ m²).',
      '❌ Forgetting to multiply by number of turns N in multi-loop coils.',
    ],
    examImportantPoints: [
      'CBSE Board favourite: State Faraday’s two laws of induction and show Lenz law represents energy conservation.',
      'JEE Trap: Magnetic flux change can happen in 3 ways: varying B(t), varying Area A(t), or rotating angle θ(t) = ωt.',
      'Total induced charge passed: ΔQ = ΔΦ / R (Notice: induced charge is independent of time taken!).',
    ],
    practiceNumericals: [
      {
        question:
          'A rectangular coil of 200 turns and area 100 cm² is placed perpendicular to a magnetic field of 0.5 T. If the field drops uniformly to 0.1 T in 0.02 seconds, find the induced EMF.',
        given: 'N = 200 turns, A = 100 cm² = 0.01 m², B₁ = 0.5 T, B₂ = 0.1 T, θ = 0°, Δt = 0.02 s',
        toFind: 'Induced EMF (\\mathcal{E})',
        formulaUsed: '\\mathcal{E} = -N \\frac{\\Delta \\Phi}{\\Delta t} = -N A \\frac{B_2 - B_1}{\\Delta t}',
        stepByStep:
          '1) Calculate ΔB = B₂ - B₁ = 0.1 - 0.5 = -0.4 T.\n2) Calculate ΔΦ = A × ΔB = 0.01 m² × (-0.4 T) = -0.004 Wb.\n3) Substitute into Faraday formula: \\mathcal{E} = -200 × (-0.004) / 0.02 = +0.8 / 0.02 = 40 V.',
        finalAnswer: '40 Volts',
      },
    ],
    lastUpdated: '2026-08-20',
  },
];

export const SAMPLE_NUMERICALS: NumericalProblem[] = [
  {
    id: 'num_emi_1',
    title: 'Induced EMF in a Contracting Coil inside Uniform Magnetic Field',
    topic: "Faraday's Law & Motional Flux",
    chapter: 'Electromagnetic Induction',
    difficulty: 'Medium',
    statement:
      'A circular coil of radius 10 cm and 500 turns is placed in a uniform magnetic field of 0.20 Tesla with its plane perpendicular to the field. The radius of the coil begins shrinking at a constant rate of 2.0 mm/s. Calculate the magnitude of EMF induced in the coil at the instant when radius r = 5.0 cm.',
    givenData: {
      'Turns (N)': '500',
      'Magnetic Field (B)': '0.20 T',
      'Rate of change of radius (dr/dt)': '-2.0 mm/s = -2.0 × 10⁻³ m/s',
      'Instantaneous radius (r)': '5.0 cm = 0.05 m',
      'Orientation angle (θ)': '0° (Plane perpendicular means normal is parallel, cos 0° = 1)',
    },
    toFind: 'Magnitude of Induced EMF (\\mathcal{E}) in Volts',
    standardFormula: '\\mathcal{E} = -N \\frac{d\\Phi}{dt} = -N B \\frac{dA}{dt} = -N B \\frac{d}{dt}(\\pi r^2) = -2\\pi N B r \\frac{dr}{dt}',
    whyThisFormula:
      'Because the magnetic field B is constant in time while the area of the circular loop A(t) = πr(t)² is changing as radius shrinks.',
    unitConversions: [
      'Radius r = 5.0 cm = 5.0 × 10⁻² m',
      'Shrinking rate dr/dt = -2.0 mm/s = -2.0 × 10⁻³ m/s',
    ],
    substitution:
      '|\\mathcal{E}| = 2 \\times \\pi \\times 500 \\times 0.20 \\times 0.05 \\times (2.0 \\times 10^{-3})',
    stepByStepCalculations: [
      'Step 1: Compute 2 × 500 = 1000',
      'Step 2: 1000 × 0.20 = 200',
      'Step 3: 200 × 0.05 = 10',
      'Step 4: 10 × (2.0 × 10⁻³) = 0.020',
      'Step 5: Multiply by π (3.1416): 0.020 × π ≈ 0.0628 V = 62.8 mV',
    ],
    finalAnswer: '6.28 × 10⁻² V (or 62.8 mV)',
    unit: 'Volts (V)',
    conceptBehindSolution:
      'Magnetic flux changes whenever area changes. Using the chain rule of calculus: d(πr²)/dt = 2πr (dr/dt). Multiplying with constant field B and N turns yields instantaneous induced EMF.',
    commonMistakesToAvoid: [
      'Using initial radius (10 cm) instead of the instantaneous radius (5 cm) asked in the problem.',
      'Differentiating πr² as just π(dr/dt)² instead of 2πr(dr/dt).',
      'Forgetting to convert mm/s to m/s.',
    ],
    realLifeContext:
      'Variable-area electromagnetic brakes and acoustic pickups utilize dynamic geometry variation to induce voltage signals.',
  },
  {
    id: 'num_car_braking',
    title: "Stopping Distance and Braking Force of a Moving Automobile",
    topic: "Work-Energy Theorem & Newton's Second Law",
    chapter: "Laws of Motion & Work-Energy",
    difficulty: 'Easy',
    statement:
      'A car of mass 1200 kg is cruising at a speed of 72 km/h on a straight highway. The driver spots a red traffic signal and applies the brakes, bringing the vehicle to a smooth stop in a distance of 40 meters. Determine: (a) the deceleration produced by the brakes, (b) the retarding braking force, and (c) the time taken to come to rest.',
    givenData: {
      'Mass of car (m)': '1200 kg',
      'Initial velocity (u)': '72 km/h = 20 m/s',
      'Final velocity (v)': '0 m/s (car comes to stop)',
      'Stopping distance (s)': '40 m',
    },
    toFind: 'Deceleration (a), Braking Force (F), Time (t)',
    standardFormula: 'v^2 = u^2 + 2as, \\quad F = ma, \\quad v = u + at',
    whyThisFormula:
      'The third equation of motion directly connects initial velocity, final velocity, and distance without requiring time first.',
    unitConversions: ['72 km/h = 72 × (5/18) = 20 m/s'],
    substitution: '0^2 = 20^2 + 2(a)(40) \\implies 0 = 400 + 80a',
    stepByStepCalculations: [
      'Step 1: 80a = -400 \\implies a = -5.0 m/s² (deceleration = 5.0 m/s²)',
      'Step 2: Retarding Force F = m × a = 1200 kg × (-5.0 m/s²) = -6000 N',
      'Step 3: Time taken: v = u + at \\implies 0 = 20 - 5(t) \\implies t = 4.0 seconds',
    ],
    finalAnswer: 'Deceleration = 5.0 m/s², Retarding Force = 6000 N, Time = 4.0 s',
    unit: 'm/s², N, seconds',
    conceptBehindSolution:
      'The kinetic energy of the car (1/2 m u² = 240,000 Joules) is converted entirely into heat and sound at the brake pads through frictional work (W = F × s = 6000 N × 40 m = 240,000 J).',
    commonMistakesToAvoid: [
      'Plugging 72 km/h directly into metric formulas without multiplying by 5/18 to get m/s.',
      'Treating deceleration as positive in equations without keeping signs consistent.',
    ],
    realLifeContext:
      'Anti-lock Braking Systems (ABS) prevent tires from skidding to maintain kinetic friction coefficients and shorten stopping distance safely.',
  },
];

export const DERIVATIONS_DATA: DerivationItem[] = [
  {
    id: 'deriv_lens_maker',
    title: "Lens Maker's Formula for a Thin Spherical Lens",
    topic: 'Ray Optics and Optical Instruments',
    chapter: 'Ray Optics',
    concept:
      'Deriving the relationship between the focal length (f) of a thin double-convex lens in air, the refractive index of glass (μ), and the radii of curvature of its two spherical surfaces (R₁ and R₂).',
    assumptions: [
      '1. The lens is thin so that distances measured from the two surfaces are approximately equal to distances from the optical center.',
      '2. The aperture of the lens is small, and rays make small angles with the principal axis (paraxial rays).',
      '3. The object is a point object placed on the principal axis.',
    ],
    startingEquation:
      'Refraction at a single spherical surface: \\frac{\\mu_2}{v} - \\frac{\\mu_1}{u} = \\frac{\\mu_2 - \\mu_1}{R}',
    stepByStepDerivation: [
      {
        stepNumber: 1,
        explanation:
          'Refraction at the first surface ABC with radius of curvature R₁. Light travels from rarer medium (air, μ₁ = 1) to denser medium (glass, μ₂ = μ). Object is at distance u, forming intermediate virtual/real image I₁ at distance v₁.',
        equation: '\\frac{\\mu}{v_1} - \\frac{1}{u} = \\frac{\\mu - 1}{R_1} \\quad \\text{--- (Equation 1)}',
      },
      {
        stepNumber: 2,
        explanation:
          'Refraction at the second surface ADC with radius of curvature R₂. The intermediate image I₁ acts as a virtual object for this surface. Light travels from denser medium (glass, μ₁ = μ) to rarer medium (air, μ₂ = 1). The final image is formed at distance v.',
        equation: '\\frac{1}{v} - \\frac{\\mu}{v_1} = \\frac{1 - \\mu}{R_2} = -\\frac{\\mu - 1}{R_2} \\quad \\text{--- (Equation 2)}',
      },
      {
        stepNumber: 3,
        explanation:
          'Adding Equation (1) and Equation (2). Notice that the intermediate term \\frac{\\mu}{v_1} cancels out cleanly.',
        equation: '\\left(\\frac{\\mu}{v_1} - \\frac{1}{u}\\right) + \\left(\\frac{1}{v} - \\frac{\\mu}{v_1}\\right) = \\frac{\\mu - 1}{R_1} - \\frac{\\mu - 1}{R_2}',
      },
      {
        stepNumber: 4,
        explanation:
          'Simplifying the left-hand side and factoring out (μ - 1) on the right-hand side.',
        equation: '\\frac{1}{v} - \\frac{1}{u} = (\\mu - 1) \\left( \\frac{1}{R_1} - \\frac{1}{R_2} \\right) \\quad \\text{--- (Equation 3)}',
      },
      {
        stepNumber: 5,
        explanation:
          'When the object is placed at infinity (u = ∞), by definition the parallel incoming rays converge at the principal focus (v = f). Therefore, \\frac{1}{f} - \\frac{1}{\\infty} = \\frac{1}{f}.',
        equation: '\\frac{1}{f} = (\\mu - 1) \\left( \\frac{1}{R_1} - \\frac{1}{R_2} \\right)',
      },
    ],
    finalEquation: '\\boxed{\\frac{1}{f} = (\\mu - 1) \\left( \\frac{1}{R_1} - \\frac{1}{R_2} \\right)}',
    physicalMeaning:
      'The focal length of a lens depends not only on the physical curvature (geometry) of its glass surfaces, but also on the optical density (refractive index μ) of the glass relative to surrounding medium. If a glass lens is immersed in water (μ_medium > 1), its focal length increases 4-fold!',
    conditionsAndLimitations: [
      'Valid only for thin lenses in paraxial approximation.',
      'If surrounding medium is not air but a liquid of index μ_m, replace (μ - 1) with (μ_lens/μ_m - 1).',
      'Sign convention must be strictly applied when substituting numerical values of R₁ and R₂ (for standard equiconvex lens, R₁ is +ve and R₂ is -ve).',
    ],
    examTips:
      'In CBSE Class 12 Boards, always draw the ray diagram clearly showing both spherical surfaces, center of curvatures C₁ and C₂, and the intermediate ray path before writing Eq (1) & (2).',
  },
  {
    id: 'deriv_faraday_motional',
    title: 'Derivation of Motional EMF (e = B v l) from Lorentz Force',
    topic: 'Electromagnetic Induction',
    chapter: 'Electromagnetic Induction',
    concept:
      'Deriving the induced electromotive force developed across a conducting rod of length l moving with velocity v perpendicular to uniform magnetic field B.',
    assumptions: [
      '1. Conductor rod of length l moves with uniform velocity v in xy-plane.',
      '2. Uniform magnetic field B is directed perpendicularly into the page (along -z direction).',
      '3. Resistance of rails and rod is negligible or lumped.',
    ],
    startingEquation:
      'Lorentz Magnetic Force on free conduction electron: \\vec{F}_m = -e (\\vec{v} \\times \\vec{B})',
    stepByStepDerivation: [
      {
        stepNumber: 1,
        explanation:
          'Each free conduction electron of charge -e in the moving rod experiences a magnetic Lorentz force directed along the length of the rod towards end Q.',
        equation: 'F_m = e v B',
      },
      {
        stepNumber: 2,
        explanation:
          'Accumulation of electrons at end Q creates an electrostatic electric field E directed from end P to end Q. This sets up an opposing electrostatic force F_e = e E.',
        equation: 'e E = e v B \\implies E = v B',
      },
      {
        stepNumber: 3,
        explanation:
          'The potential difference (electromotive force \\mathcal{E}) maintained between the ends of the rod of length l in equilibrium is given by \\mathcal{E} = \\int E \\cdot dl = E \\cdot l.',
        equation: '\\mathcal{E} = (v B) \\cdot l = B v l',
      },
    ],
    finalEquation: '\\boxed{\\mathcal{E} = B v l}',
    physicalMeaning:
      'Mechanical work done in pulling the conductor through the magnetic field against the opposing magnetic braking force (F = I l B) is converted directly into electrical energy (P = \\mathcal{E} I).',
    conditionsAndLimitations: [
      'Velocity \\vec{v}, field \\vec{B}, and length vector \\vec{l} are mutually perpendicular.',
      'If velocity makes an angle θ with magnetic field, \\mathcal{E} = B v l \\sin\\theta.',
    ],
    examTips:
      'You can also prove this by rate of change of area: \\Phi = B A = B (l x) \\implies \\mathcal{E} = -d\\Phi/dt = -B l (dx/dt) = -B l v.',
  },
];

export const VIRTUAL_LABS_DATA: VirtualLab[] = [
  {
    id: 'lab_emi',
    title: "Faraday's Electromagnetic Induction & Lenz Lab",
    chapter: 'Electromagnetic Induction',
    category: 'Electromagnetism',
    description:
      'Move a bar magnet through a multi-turn copper coil at various speeds and observe real-time magnetic flux lines, galvanometer deflection, and induced LED voltage.',
    learningObjective:
      'Understand how the rate of change of flux (dΦ/dt) determines EMF amplitude, and how motion direction flips current polarity (Lenz’s Law).',
    realWorldApplication:
      'Bicycle dynamos, induction cooktops, microphone voice coils, and hydro-electric turbine generators.',
    formula: '\\mathcal{E} = -N \\frac{d\\Phi_B}{dt}',
  },
  {
    id: 'lab_circuits',
    title: "Ohm's Law & Circuit Analysis Laboratory",
    chapter: 'Current Electricity',
    category: 'Circuits',
    description:
      'Interact with voltage sources (0-24V) and variable resistance potentiometers. Observe real-time electron drift velocity, ammeter current, voltmeter reading, and live linear V-I characteristic plot.',
    learningObjective:
      'Verify linear proportionality V = IR, discover ohmic vs non-ohmic heating effects, and calculate power dissipation P = I²R.',
    realWorldApplication:
      'Household circuit breakers, smartphone charging regulators, and electric heating appliances.',
    formula: 'V = I \\cdot R, \\quad P = V \\cdot I = I^2 R',
  },
  {
    id: 'lab_optics',
    title: 'Ray Optics: Lens & Mirror Real-Time Ray Tracer',
    chapter: 'Ray Optics',
    category: 'Optics',
    description:
      'Move an illuminated object along the optical bench, change lens focal length (convex/concave), and inspect the 3 fundamental rays (parallel, focal, center) to see real/virtual images and magnification.',
    learningObjective:
      'Master the thin lens formula 1/v - 1/u = 1/f, discover the boundary between real inverted images and virtual magnified images at focal point.',
    realWorldApplication:
      'Prescription spectacles, smartphone camera modules, microscope objectives, and astronomical telescopes.',
    formula: '\\frac{1}{v} - \\frac{1}{u} = \\frac{1}{f}, \\quad m = \\frac{v}{u} = \\frac{h_i}{h_o}',
  },
  {
    id: 'lab_projectile',
    title: 'Projectile Motion & Ballistics Simulator',
    chapter: 'Kinematics & Motion in a Plane',
    category: 'Mechanics',
    description:
      'Adjust cannon firing angle (0°-90°), launch velocity, and gravitational acceleration (Earth 9.8 m/s², Moon 1.62 m/s², Mars 3.71 m/s², Space 0). Trace the parabolic trajectory, flight time, apex height, and range.',
    learningObjective:
      'Understand independence of horizontal (constant velocity) and vertical (uniform acceleration) motions, and discover why 45° maximizes horizontal range.',
    realWorldApplication:
      'Cricket sixer trajectories, football free-kicks, garden water fountains, rocket ballistic trajectories.',
    formula: 'R = \\frac{u^2 \\sin(2\\theta)}{g}, \\quad H = \\frac{u^2 \\sin^2\\theta}{2g}, \\quad T = \\frac{2u \\sin\\theta}{g}',
  },
  {
    id: 'lab_photoelectric',
    title: "Einstein's Photoelectric Effect Simulator",
    chapter: 'Dual Nature of Radiation & Matter',
    category: 'Modern Physics',
    description:
      'Tune incident light wavelength from infrared (700nm) to ultraviolet (200nm), vary photon intensity, and switch target metal cathodes (Cesium, Sodium, Zinc, Copper) to observe stopping potential and photo-current.',
    learningObjective:
      'Discover that electron ejection depends on photon frequency (not light intensity!), confirming the quantum nature of light.',
    realWorldApplication:
      'Solar panels, night-vision photomultiplier tubes, smoke detectors, camera light meters.',
    formula: 'K_{\\text{max}} = h\\nu - \\Phi_0 = e V_0',
  },
  {
    id: 'lab_pendulum',
    title: 'Simple Harmonic Motion (SHM) Pendulum Lab',
    chapter: 'Oscillations & Waves',
    category: 'Mechanics',
    description:
      'Vary string length, bob mass, release angle, and damping. Measure period T with a stopwatch and observe kinetic vs potential energy oscillations.',
    learningObjective:
      'Verify that time period T = 2π√(L/g) is independent of bob mass and small amplitudes (isochronism).',
    realWorldApplication:
      'Grandfather clocks, seismographs, earthquake damper pendulums in skyscrapers.',
    formula: 'T = 2\\pi \\sqrt{\\frac{L}{g}}',
  },
];

export const SAMPLE_QUIZZES: Quiz[] = [
  {
    id: 'quiz_emi_class12',
    title: 'Electromagnetic Induction & Faraday Mastery Quiz',
    chapter: 'Electromagnetic Induction',
    topic: "Faraday's Law & Lenz's Law",
    classLevel: 'Class 12',
    durationMinutes: 10,
    questions: [
      {
        id: 'q_emi_1',
        topicId: 'node_faraday_law',
        topicName: "Faraday's Law",
        type: 'mcq',
        question:
          'A copper ring is held horizontally and a bar magnet is dropped through the ring with its North pole pointing downwards. What is the acceleration of the falling magnet?',
        options: [
          'Equal to g throughout the fall',
          'Less than g while approaching, and less than g while receding',
          'Greater than g while approaching',
          'Zero (magnet stops inside the ring)',
        ],
        correctOptionIndex: 1,
        explanation:
          'By Lenz’s law, when the North pole approaches, the upper face of the ring develops an induced North polarity, repelling the magnet upwards (acceleration < g). When it exits from below with South pole leaving, an attractive North polarity is induced at the bottom face, pulling it upwards (again acceleration < g).',
        realLifeAnalogy:
          'Eddy current magnetic braking used in high-speed rollercoasters and drop towers to slow down cars smoothly without friction pads.',
        difficulty: 'Medium',
      },
      {
        id: 'q_emi_2',
        topicId: 'node_lenz_law',
        topicName: "Lenz's Law",
        type: 'assertion_reason',
        question:
          'Assertion (A): Lenz’s law is a consequence of the Law of Conservation of Energy.\nReason (R): If the induced current assisted the flux change, electrical energy would be created from nothing.',
        options: [
          'Both (A) and (R) are true and (R) is the correct explanation of (A)',
          'Both (A) and (R) are true but (R) is not the correct explanation of (A)',
          '(A) is true but (R) is false',
          '(A) is false but (R) is true',
        ],
        correctOptionIndex: 0,
        explanation:
          'Mechanical work done against the opposing magnetic force of the induced current is transformed into electrical energy. If induced current attracted the approaching magnet, it would accelerate spontaneously without any external work, violating energy conservation.',
        difficulty: 'Easy',
      },
      {
        id: 'q_emi_3',
        topicId: 'node_faraday_law',
        topicName: 'Magnetic Flux Calculation',
        type: 'numerical',
        question:
          'The magnetic flux linked with a coil varies with time as Φ(t) = 4t³ - 5t² + 2t + 10 (in Weber). What is the magnitude of induced EMF at t = 2 seconds?',
        options: ['30 Volts', '20 Volts', '42 Volts', '26 Volts'],
        correctOptionIndex: 3,
        explanation:
          'By Faraday’s law: |\\mathcal{E}| = |dΦ/dt|. Differentiating Φ(t) with respect to t: dΦ/dt = 12t² - 10t + 2. At t = 2 s: dΦ/dt = 12(2)² - 10(2) + 2 = 12(4) - 20 + 2 = 48 - 20 + 2 = 26 V.',
        difficulty: 'Medium',
      },
      {
        id: 'q_emi_4',
        topicId: 'node_self_mutual_inductance',
        topicName: 'Self Inductance',
        type: 'conceptual',
        question:
          'Why is self-inductance often referred to as the "inertia of electricity"?',
        options: [
          'Because inductors are heavy metallic components',
          'Because an inductor opposes any change in current passing through it, just as mass opposes changes in velocity',
          'Because it consumes electric power permanently',
          'Because it stores electrostatic charges on its surface',
        ],
        correctOptionIndex: 1,
        explanation:
          'In mechanical systems, mass resists change in motion (F = m dv/dt). In electrical circuits, inductance L opposes any change in current (e = -L dI/dt), acting as electrical inertia.',
        realLifeAnalogy:
          'A heavy flywheel resists sudden acceleration and keeps spinning smoothly despite engine pulsations.',
        difficulty: 'Easy',
      },
    ],
  },
];

export const RESEARCH_ARTICLES: ResearchArticle[] = [
  {
    id: 'res_isro_aditya',
    title: "ISRO Aditya-L1: Probing Solar Corona Dynamics and Magnetic Reconnection",
    agency: 'ISRO',
    field: 'Space & Solar Physics',
    summary:
      'India’s premier solar observatory stationed at Lagrange point L1 (~1.5 million km from Earth) is measuring coronal mass ejections (CMEs), solar wind plasma, and magnetic flux loops in the solar corona.',
    corePhysicsPrinciples: [
      'Lagrangian Equilibrium Points (Gravitational balance of Sun and Earth with orbital centripetal force)',
      'Magnetohydrodynamics (MHD) and Plasma Physics',
      'Doppler Shift & Spectroscopy of high-temperature iron ions in the corona',
      'Electromagnetic Radiation absorption and Solar Flux measurements',
    ],
    curriculumConnection: 'Class 11 Gravitation (Lagrange Points) & Class 12 Electromagnetic Waves',
    distinctionFromTextbook:
      'Textbook physics treats gravity as fixed point charges/masses. In active solar research, relativistic plasma loops and turbulent magnetic reconnection drive coronal heating to millions of degrees Kelvin (the Coronal Heating Mystery).',
    publishedDate: 'Active Mission 2024-2026',
    sourceUrl: 'https://www.isro.gov.in/Aditya_L1.html',
  },
  {
    id: 'res_cern_lhc',
    title: 'CERN High-Luminosity Large Hadron Collider: Searching Beyond the Standard Model',
    agency: 'CERN',
    field: 'Particle Physics',
    summary:
      'Protons accelerated to 99.999999% the speed of light using superconducting radiofrequency cavities and 8.3 Tesla dipole magnets collide at 13.6 TeV center-of-mass energy to investigate Higgs boson self-coupling and dark matter candidates.',
    corePhysicsPrinciples: [
      'Special Relativity: Relativistic momentum p = γmv and mass-energy equivalence E = mc²',
      'Cyclotron & Synchrotron acceleration: Lorentz force F = q(v x B) bending high-energy beams',
      'Superconducting electromagnetism at 1.9 Kelvin (below liquid helium temperature)',
      'Quantum Field Theory & Particle Decays',
    ],
    curriculumConnection: 'Class 12 Moving Charges & Magnetism (Cyclotron/Lorentz Force) & Dual Nature of Matter',
    distinctionFromTextbook:
      'Class 12 textbook covers non-relativistic Lorentz force and basic atomic models. CERN physics operates in extreme relativistic quantum regimes where virtual particles constantly fluctuate out of the vacuum.',
    publishedDate: 'Ongoing Run 3 Updates',
    sourceUrl: 'https://home.cern',
  },
  {
    id: 'res_ligo_grav',
    title: 'LIGO & Laser Interferometer Gravitational-Wave Observatory: Space-Time Ripples',
    agency: 'LIGO',
    field: 'Gravitation',
    summary:
      'Using 4-kilometer long arm Michelson interferometers with ultra-stabilized lasers, LIGO detects strain in space-time smaller than 1/10,000th the diameter of a proton caused by colliding black holes and neutron stars billions of light years away.',
    corePhysicsPrinciples: [
      "Wave Interference: Constructive and Destructive interference of laser light (Young's double slit principle extended to kilometers)",
      "General Relativity: Mass curving space-time metric (Einstein field equations)",
      'Fabry-Pérot optical cavities and quantum squeezer vacuum states to reduce photon shot noise',
    ],
    curriculumConnection: 'Class 12 Wave Optics (Interference & Path Difference) & Class 11 Gravitation',
    distinctionFromTextbook:
      'Textbook Wave Optics studies interference with millimeters-scale path difference. LIGO measures path differences of 10⁻¹⁹ meters!',
    publishedDate: 'Observing Run O4 Updates',
    sourceUrl: 'https://www.ligo.caltech.edu',
  },
];

export const INITIAL_STUDENT_TICKETS: StudentTicket[] = [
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
