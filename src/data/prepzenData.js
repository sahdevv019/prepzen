export const WORKFLOW_STEPS = [
  {
    step: '01',
    id: 'upload',
    title: 'UPLOAD',
    summary: 'Drop lecture PDFs, syllabus docs, or study notes in one place.',
    accent: 'violet',
  },
  {
    step: '02',
    id: 'learn',
    title: 'LEARN',
    summary: 'Distill dense chapters into clean, structured Smart Notes.',
    accent: 'indigo',
  },
  {
    step: '03',
    id: 'practice',
    title: 'PRACTICE',
    summary: 'Reinforce concepts with topic quizzes and active-recall flashcards.',
    accent: 'cyan',
  },
  {
    step: '04',
    id: 'prove',
    title: 'PROVE',
    summary: 'Test real understanding in an adaptive AI mock interview.',
    accent: 'indigo',
  },
  {
    step: '05',
    id: 'improve',
    title: 'IMPROVE',
    summary: 'Pinpoint weak areas with targeted feedback and readiness scores.',
    accent: 'violet',
  },
];

export const CORE_PILLARS = [
  {
    id: 'smart-notes',
    title: 'Smart Notes',
    phase: 'Phase 2',
    icon: 'book',
    description:
      'Transform lengthy PDFs and class slides into scannable summaries, key definitions, and formula sheets.',
    highlights: ['Structured topic breakdown', 'Key takeaways & callouts'],
  },
  {
    id: 'ai-quiz',
    title: 'AI Quiz',
    phase: 'Phase 2',
    icon: 'quiz',
    description:
      'Generate adaptive multiple-choice and short-check questions tailored directly to your uploaded material.',
    highlights: ['Instant answer explanations', 'Concept-level difficulty'],
  },
  {
    id: 'flashcards',
    title: 'Flashcards',
    phase: 'Phase 2',
    icon: 'cards',
    description:
      'Auto-build crisp front-and-back revision decks for rapid active recall before exams and interviews.',
    highlights: ['Quick flip & confidence tag', 'High-yield term focus'],
  },
  {
    id: 'mock-interview',
    title: 'Adaptive Mock Interview',
    phase: 'Phase 3',
    icon: 'mic',
    description:
      'Practice technical and concept interviews with dynamic follow-up questions that adapt to your answers.',
    highlights: ['Topic & role targeting', 'Real-time answer rubric'],
  },
  {
    id: 'performance',
    title: 'Performance Analysis',
    phase: 'Phase 4',
    icon: 'chart',
    description:
      'Track mastery across subjects, surface weak spots early, and get personalized next-step study recommendations.',
    highlights: ['Weak-area detection', 'Interview readiness score'],
  },
];

export const DASHBOARD_NAV_ITEMS = [
  {
    id: 'overview',
    label: 'Overview',
    icon: 'layout',
    badge: 'Live',
  },
  {
    id: 'study-kit',
    label: 'Study Kit',
    icon: 'book',
    badge: 'Live',
  },
  {
    id: 'mock-interview',
    label: 'Mock Interview',
    icon: 'mic',
    badge: 'Phase 3',
  },
  {
    id: 'performance',
    label: 'Performance',
    icon: 'chart',
    badge: 'Phase 4',
  },
];

export const SAMPLE_STUDY_TOPIC = {
  title: 'Sample: Operating Systems — Processes, Threads & CPU Scheduling',
  text: `Operating Systems: Processes, Threads, and CPU Scheduling

1. Process vs. Thread
A process is an executing instance of a program with its own isolated virtual address space, open file descriptors, and security context. Because memory is isolated, switching between two processes (context switching) requires saving and restoring CPU registers, program counter, and memory-mapping tables (TLB flush), making it relatively expensive.

A thread is the smallest unit of execution scheduled by the OS inside a process. Threads within the same process share the code section, heap, and open files, while each thread keeps its own stack, registers, and program counter. Sharing memory allows fast inter-thread communication, but requires synchronization tools like mutexes or semaphores to prevent race conditions.

2. Process States
A process typically moves through five states:
- New: Being created by the OS.
- Ready: Loaded in main memory and waiting for CPU time.
- Running: Currently executing instructions on a CPU core.
- Waiting (Blocked): Paused while waiting for I/O completion or an event.
- Terminated: Finished execution and awaiting cleanup.

3. CPU Scheduling Criteria and Algorithms
Schedulers optimize CPU utilization, throughput, turnaround time (completion minus arrival), waiting time (time spent in ready queue), and response time (time to first response).

- First-Come, First-Served (FCFS): Non-preemptive FIFO queue. Simple, but suffers from the convoy effect where short jobs wait behind one long CPU-bound process.
- Shortest Job First (SJF): Picks the process with the smallest next CPU burst. Optimal for minimizing average waiting time, though exact burst length must be predicted.
- Round Robin (RR): Preemptive time-sharing using a fixed time quantum (e.g., 10–100 ms). Gives good response time for interactive systems. Too small a quantum increases context-switch overhead; too large a quantum degrades RR into FCFS.
- Multilevel Feedback Queue (MLFQ): Uses multiple priority queues and dynamically adjusts priorities so I/O-bound interactive tasks stay responsive while CPU-heavy tasks move to lower-priority queues.`,
};

export const OVERVIEW_STATS = [
  {
    id: 'kits',
    label: 'Study Kits',
    value: '0 Ready',
    helper: 'PDF upload unlocks in Phase 2',
    icon: 'book',
  },
  {
    id: 'practice',
    label: 'Practice Items',
    value: '0 Decks',
    helper: 'Quizzes & flashcards in Phase 2',
    icon: 'quiz',
  },
  {
    id: 'interviews',
    label: 'Mock Interviews',
    value: '0 Sessions',
    helper: 'Adaptive AI interviewer in Phase 3',
    icon: 'mic',
  },
  {
    id: 'readiness',
    label: 'Readiness Score',
    value: 'Baseline',
    helper: 'Analytics engine in Phase 4',
    icon: 'chart',
  },
];

export const OVERVIEW_QUICK_ACTIONS = [
  {
    id: 'study-kit',
    title: 'Launch Study Kit Workspace',
    description:
      'Upload a PDF or textbook image (or paste notes) to generate Smart Notes, Quizzes, and Flashcards.',
    actionLabel: 'Open Study Kit',
    phase: 'Live',
    icon: 'book',
  },
  {
    id: 'mock-interview',
    title: 'Preview Mock Interview Studio',
    description:
      'Explore the upcoming adaptive interview flow and evaluation rubric planned for Phase 3.',
    actionLabel: 'Open Interview',
    phase: 'Phase 3',
    icon: 'mic',
  },
  {
    id: 'performance',
    title: 'Preview Performance Insights',
    description:
      'Inspect how topic mastery, weak-spot tracking, and tailored feedback will appear in Phase 4.',
    actionLabel: 'Open Performance',
    phase: 'Phase 4',
    icon: 'chart',
  },
];

export const MVP_ROADMAP = [
  {
    phase: 'Phase 1',
    title: 'Foundation & Design System',
    status: 'Done',
    description: 'React + Vite + Tailwind dark SaaS UI, Landing Page, and Dashboard shell.',
  },
  {
    phase: 'Phase 2',
    title: 'PDF Ingestion & Study Kit',
    status: 'Active',
    description: 'Upload PDFs or images and generate Smart Notes (PDF export), Quizzes, and Flashcards via Gemini.',
  },
  {
    phase: 'Phase 3',
    title: 'Adaptive Mock Interview',
    status: 'Upcoming',
    description: 'Interactive AI interviewer with dynamic follow-up questions and answer scoring.',
  },
  {
    phase: 'Phase 4',
    title: 'Performance Analysis',
    status: 'Upcoming',
    description: 'Readiness breakdown, weak-topic radar, and personalized improvement plans.',
  },
];

export const PHASE_PREVIEWS = {
  'study-kit': {
    phase: 'Phase 2 · Upcoming MVP Module',
    title: 'Study Kit Generator',
    subtitle:
      'Upload lecture PDFs or paste study notes to generate Smart Notes, Quizzes, and Flashcards with Google Gemini.',
    icon: 'book',
    plannedNotice:
      'Foundation preview only — PDF parsing and Gemini API calls will be connected in Phase 2.',
    cards: [
      {
        title: '1. Source Material Dropzone',
        status: 'Planned',
        detail:
          'Drag-and-drop PDF upload or topic text input with clean token/page guardrails.',
      },
      {
        title: '2. AI Smart Notes',
        status: 'Planned',
        detail:
          'Structured headings, concise bullet summaries, definitions, and exam-ready takeaways.',
      },
      {
        title: '3. Quiz & Flashcard Studio',
        status: 'Planned',
        detail:
          'Interactive MCQ self-checks with explanations plus flip-ready active-recall cards.',
      },
    ],
  },
  'mock-interview': {
    phase: 'Phase 3 · Upcoming MVP Module',
    title: 'Adaptive Mock Interview',
    subtitle:
      'Practice explaining concepts out loud or in writing with an AI interviewer that probes deeper based on your responses.',
    icon: 'mic',
    plannedNotice:
      'Foundation preview only — adaptive Gemini interview turns and rubric scoring arrive in Phase 3.',
    cards: [
      {
        title: '1. Topic & Difficulty Setup',
        status: 'Planned',
        detail:
          'Pick a Study Kit or custom role/topic and set interview depth (Foundational to Advanced).',
      },
      {
        title: '2. Conversational Q&A',
        status: 'Planned',
        detail:
          'Dynamic follow-up prompts that test conceptual clarity instead of static question lists.',
      },
      {
        title: '3. Instant Answer Rubric',
        status: 'Planned',
        detail:
          'Structured breakdown of clarity, technical accuracy, missing points, and stronger phrasing.',
      },
    ],
  },
  performance: {
    phase: 'Phase 4 · Upcoming MVP Module',
    title: 'Performance & Readiness Analysis',
    subtitle:
      'Turn quiz results and mock interview evaluations into a focused study plan.',
    icon: 'chart',
    plannedNotice:
      'Foundation preview only — readiness metrics and weak-spot diagnostics arrive in Phase 4.',
    cards: [
      {
        title: '1. Topic Mastery Breakdown',
        status: 'Planned',
        detail:
          'Compare quiz accuracy and interview confidence across each chapter or skill area.',
      },
      {
        title: '2. Weak-Area Spotlight',
        status: 'Planned',
        detail:
          'Automatically surface concepts where follow-up probes revealed gaps.',
      },
      {
        title: '3. Personalized Next Steps',
        status: 'Planned',
        detail:
          'Targeted flashcards and revision prompts prioritized for your highest score gain.',
      },
    ],
  },
};
