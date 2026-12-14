// Educational data for Phase 3 — Simulate: Byte's Python Control Room

export const SIMULATE_MISSIONS = [
  { id: 'm1', num: 1, title: "Mission 1: Prepare Byte's PC", sub: 'Explore computer parts', badge: '🖥️' },
  { id: 'm2', num: 2, title: 'Mission 2: Install Simulator', sub: 'Safe setup step-by-step', badge: '⬇️' },
  { id: 'm3', num: 3, title: 'Mission 3: Online IDE Explorer', sub: 'Browser coding workspace', badge: '🌐' },
  { id: 'm4', num: 4, title: 'Mission 4: Run First Code', sub: 'Write & run print()', badge: '▶️' },
];

export const CONTROL_ROOM_INTRO =
  "Hello, Junior Computer Engineer! Byte has received a brand-new computer, but it isn't ready for Python yet. Your mission is to prepare this computer, discover Python, open an Online IDE and run your first program!";

export const M1_DESKTOP_COMPONENTS = [
  {
    id: 'python-pkg',
    label: 'Python Installation Package',
    emoji: '🐍',
    explanation: 'This package helps us install Python on our computer.',
    essential: true,
  },
  {
    id: 'browser',
    label: 'Web Browser',
    emoji: '🌐',
    explanation: 'A browser helps us visit websites and use online tools.',
    essential: true,
  },
  {
    id: 'keyboard',
    label: 'Keyboard',
    emoji: '⌨️',
    explanation: 'We use the keyboard to type instructions and code.',
    essential: true,
  },
  {
    id: 'mouse',
    label: 'Mouse',
    emoji: '🖱️',
    explanation: 'We use the mouse to point, click buttons, and open programs.',
    essential: false,
  },
  {
    id: 'music',
    label: 'Music Player',
    emoji: '🎵',
    explanation: 'Music players play songs—they are fun, though not needed to code Python!',
    essential: false,
  },
];

export const M3_IDE_PARTS = [
  {
    id: 'editor',
    label: 'Code Editor',
    explanation: 'This is where we write Python instructions.',
  },
  {
    id: 'run',
    label: 'Run Button',
    explanation: 'This button tells the computer to run our program.',
  },
  {
    id: 'output',
    label: 'Output Window',
    explanation: 'This is where we see the result.',
  },
];

export const M4_EXPERIMENT_MESSAGES = [
  'I Love Python!',
  'Hello, Byte!',
  'Welcome to Python!',
  'I am a Junior Coder!',
];
