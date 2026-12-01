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

export const SAMPLE_STUDY_KIT = {
  notes: {
    mode: 'quick',
    title: 'Operating Systems: Processes, Threads & CPU Scheduling',
    summary:
      'Core OS execution units, process lifecycle states, and how CPU schedulers balance throughput, waiting time, and interactive responsiveness.',
    sections: [
      {
        heading: 'Processes vs. Threads',
        points: [
          'A process is an isolated program instance with its own virtual address space, file descriptors, and security context.',
          'Process context switches are expensive because CPU registers, program counter, and memory mappings (TLB) must be saved and restored.',
          'Threads inside the same process share code, heap, and open files, while each keeps its own stack, registers, and program counter.',
          'Shared memory makes thread communication fast, but requires mutexes or semaphores to avoid race conditions.',
        ],
        example:
          'A web browser tab can run as an isolated process for safety while using separate threads for rendering, networking, and JavaScript.',
      },
      {
        heading: 'Process Lifecycle States',
        points: [
          'New -> Ready: OS creates the process and loads it into main memory waiting for a CPU core.',
          'Running -> Waiting (Blocked): Process pauses execution while waiting for I/O or an external event.',
          'Terminated: Execution finishes and OS reclaims allocated resources.',
        ],
        example:
          'Reading a file from disk moves a Running process to Waiting until the disk controller completes the read and returns it to Ready.',
      },
      {
        heading: 'CPU Scheduling Algorithms',
        points: [
          'FCFS: Simple FIFO queue, but a long CPU-bound job can block short jobs behind it (convoy effect).',
          'SJF: Minimizes average waiting time by picking the shortest next CPU burst, though burst lengths must be predicted.',
          'Round Robin (RR): Preemptive fixed time quantum (10–100 ms) ideal for interactive systems; too small raises switch overhead, too large acts like FCFS.',
          'MLFQ: Dynamically adjusts priority across multiple queues so I/O-bound tasks stay responsive.',
        ],
        example:
          'In Round Robin with a 20 ms quantum, a 50 ms task runs for 20 ms, moves to the back of the Ready queue, and finishes over three turns.',
      },
    ],
    definitions: [
      {
        term: 'Context Switch',
        definition:
          'Saving the CPU state of the current process or thread and loading the saved state of the next one to run.',
      },
      {
        term: 'Convoy Effect',
        definition:
          'Slowdown in FCFS scheduling where short processes wait behind one long CPU-intensive process.',
      },
      {
        term: 'Turnaround Time',
        definition:
          'Total elapsed time from when a process arrives to when it completes execution.',
      },
      {
        term: 'Time Quantum',
        definition:
          'The fixed maximum slice of CPU time assigned to each process per turn in Round Robin scheduling.',
      },
    ],
  },
  quiz: [
    {
      id: 'sample-q-1',
      question:
        'Which resources are private to each thread within the same process?',
      options: [
        'Heap memory and open file descriptors',
        'Stack, CPU registers, and program counter',
        'Code section and virtual address space',
        'Global variables and security context',
      ],
      correctIndex: 1,
      explanation:
        'Threads in the same process share code, heap, and open files, while each thread maintains its own stack, registers, and program counter.',
    },
    {
      id: 'sample-q-2',
      question:
        'What happens to a Running process when it requests a disk read that has not completed yet?',
      options: [
        'It transitions to the Terminated state immediately',
        'It stays Running while polling the disk continuously',
        'It moves to the Waiting (Blocked) state until I/O finishes',
        'It returns directly to the New state',
      ],
      correctIndex: 2,
      explanation:
        'A process that must pause for I/O completion or an event transitions from Running to Waiting (Blocked).',
    },
    {
      id: 'sample-q-3',
      question:
        'Why does First-Come, First-Served (FCFS) suffer from the convoy effect?',
      options: [
        'Time quantums are set too small, causing constant context switches',
        'Short processes get stuck waiting behind one long CPU-bound process',
        'I/O-bound tasks always jump ahead of CPU-bound tasks',
        'It requires predicting the exact length of the next CPU burst',
      ],
      correctIndex: 1,
      explanation:
        'Because FCFS is non-preemptive FIFO, one long CPU-bound job holds the CPU and delays all shorter jobs queued behind it.',
    },
    {
      id: 'sample-q-4',
      question:
        'In Round Robin scheduling, what happens if the time quantum is made extremely large?',
      options: [
        'Average turnaround time becomes identical to Shortest Job First',
        'Context-switch overhead rises sharply',
        'It effectively behaves like First-Come, First-Served (FCFS)',
        'Interactive processes immediately move to Waiting state',
      ],
      correctIndex: 2,
      explanation:
        'If the quantum is larger than most CPU bursts, processes finish before preemption, making Round Robin degrade into FCFS.',
    },
    {
      id: 'sample-q-5',
      question:
        'Why is switching between two processes generally more expensive than switching between two threads of the same process?',
      options: [
        'Processes require saving and restoring isolated virtual memory mappings',
        'Threads do not use CPU registers or a program counter',
        'Processes cannot enter the Ready queue',
        'Threads never require synchronization tools like mutexes',
      ],
      correctIndex: 0,
      explanation:
        'Processes have isolated virtual address spaces, so switching them involves updating memory-mapping tables (and TLB state) in addition to registers.',
    },
  ],
  flashcards: [
    {
      id: 'sample-card-1',
      front: 'Process vs. Thread: Main memory difference?',
      back: 'Processes have isolated virtual address spaces; threads in the same process share code, heap, and open files.',
    },
    {
      id: 'sample-card-2',
      front: 'What does each thread keep privately?',
      back: 'Its own stack, CPU registers, and program counter.',
    },
    {
      id: 'sample-card-3',
      front: 'Five classic process states in order?',
      back: 'New, Ready, Running, Waiting (Blocked), and Terminated.',
    },
    {
      id: 'sample-card-4',
      front: 'Turnaround Time formula?',
      back: 'Completion time minus arrival time.',
    },
    {
      id: 'sample-card-5',
      front: 'Biggest drawback of FCFS scheduling?',
      back: 'The convoy effect: short jobs wait behind one long CPU-bound process.',
    },
    {
      id: 'sample-card-6',
      front: 'Why is Round Robin favored for interactive systems?',
      back: 'Using a fixed time quantum gives every ready task quick initial CPU turns, improving response time.',
    },
    {
      id: 'sample-card-7',
      front: 'How does Multilevel Feedback Queue (MLFQ) prioritize tasks?',
      back: 'It adjusts priorities dynamically across queues so interactive I/O-bound tasks stay responsive while CPU-heavy jobs drop to lower queues.',
    },
  ],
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
