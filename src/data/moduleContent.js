// Central structured educational content for Grade 4: Installing Python & Using Online IDE

export const PHASES = [
  { id: 'wonder', number: '01', label: 'Wonder' },
  { id: 'story', number: '02', label: 'Story' },
  { id: 'simulate', number: '03', label: 'Simulate' },
  { id: 'practice', number: '04', label: 'Practice' },
  { id: 'reflect', number: '05', label: 'Reflect' },
];

export const INTRO_CONTENT = {
  eyebrow: "GRADE 4 CODING ADVENTURE • BYTE'S CODING LAB",
  title: "Byte's Python Adventure",
  subtitle: 'Installing Python & Using an Online IDE',
  speech:
    "Hello, Explorer! I'm Byte. I have a computer, a big dream, and one little problem. I don't know how to get my computer ready for Python! Will you help me?",
  cta: 'Start Adventure',
  missionSteps: [
    'Discover what Python does',
    "Prepare Byte's computer",
    'Run a virtual Python install',
    'Explore an Online IDE',
    'Code in the Python Lab',
  ],
};

export const WONDER_SITUATIONS = [
  {
    id: 'message',
    label: 'Computer Screen',
    emoji: '💻',
    title: 'A computer displaying a message',
    caption: 'When you open an app, code tells the screen which words and colors to show!',
    sampleCode: 'print("Welcome to Grade 4!")',
    sampleOutput: 'Welcome to Grade 4!',
  },
  {
    id: 'robot',
    label: 'Robot Helper',
    emoji: '🤖',
    title: 'A robot following instructions',
    caption: 'A robot only moves, waves, or beeps when clear step-by-step instructions tell it how!',
    sampleCode: 'print("Beep! Wave hello!")',
    sampleOutput: 'Beep! Wave hello!',
  },
  {
    id: 'game',
    label: 'Video Game',
    emoji: '🎮',
    title: 'A game responding to a button',
    caption: 'Pressing Jump sends a command so your character leaps across the screen!',
    sampleCode: 'print("Player jumped +10 pts!")',
    sampleOutput: 'Player jumped +10 pts!',
  },
];

export const WONDER_TAP_OBJECTS = [
  {
    id: 'robot',
    name: 'Coding Robot',
    emoji: '🤖',
    isProgrammable: true,
    feedback: 'Yes! Robots follow computer instructions written by programmers.',
  },
  {
    id: 'game',
    name: 'Game Console',
    emoji: '🎮',
    isProgrammable: true,
    feedback: 'Spot on! Video games run on code that reacts to every button you press.',
  },
  {
    id: 'watch',
    name: 'Smart Watch',
    emoji: '⌚',
    isProgrammable: true,
    feedback: 'Correct! Smart devices use tiny computers and code to count steps and show time.',
  },
  {
    id: 'laptop',
    name: 'Laptop',
    emoji: '💻',
    isProgrammable: true,
    feedback: 'Yes! Computers run Python and all kinds of helpful programs.',
  },
  {
    id: 'apple',
    name: 'Fresh Apple',
    emoji: '🍎',
    isProgrammable: false,
    feedback: 'Not quite! An apple is a tasty snack—it does not have a computer chip inside.',
  },
  {
    id: 'chair',
    name: 'Wooden Chair',
    emoji: '🪑',
    isProgrammable: false,
    feedback: 'Nope! A wooden chair sits still and does not run computer instructions.',
  },
];

export const WONDER_QUICK_CHIPS = [
  { label: 'Hello, Byte!', code: 'print("Hello, Byte!")', output: 'Hello, Byte!' },
  { label: 'Why Python?', code: 'print("Python is clear & friendly!")', output: 'Python is clear & friendly!' },
  { label: 'Grade 4 Coder', code: 'print("I am ready to code!")', output: 'I am ready to code!' },
];

export const STORY_SLIDES = [
  {
    id: 'dream',
    title: "Byte's Big Coding Dream",
    body: "Byte has a computer, a keyboard, and a mouse—but Python is not ready yet. Without Python installed (or an Online IDE), the computer doesn't know what Python commands mean!",
    highlight: '✨ "Can we teach Byte’s computer to understand Python?" ✨',
    byteQuote: "Byte has a computer, but Python is not ready yet. Let's prepare the computer!",
    scene: 'desk-unready',
  },
  {
    id: 'meaning',
    title: 'What Does Installing Python Mean?',
    body: 'Computers speak machine signals, while humans write Python words like print(). Installing Python adds the Python translator onto our computer so it understands and runs our programs!',
    highlight: '💡 Installing Python = Giving the computer a Python translator!',
    byteQuote: 'Installing Python means adding Python to our computer so it can understand and run Python instructions.',
    scene: 'translator',
  },
  {
    id: 'desktop-drag',
    title: "Prepare Byte's Computer Desktop!",
    body: 'Look at Byte’s desktop icons below. First pick the Python tool, then drag the Python icon right onto Byte’s computer monitor to prepare the lab!',
    highlight: '🖱️ Step 1: Select Python • Step 2: Drag it onto the Monitor!',
    byteQuote: 'Which tool do we need to start our Python journey?',
    scene: 'desktop-interactive',
  },
  {
    id: 'ready-for-lab',
    title: 'Next Stop: The Installation Lab!',
    body: 'Way to go! You found the Python tool and prepared Byte’s desktop. Now let’s step into the Simulation Lab to see how Python is safely downloaded, installed, and used in an Online IDE!',
    highlight: '🚀 Unlocked Phase 03: Python Installation Lab!',
    byteQuote: 'Awesome job! Click Next to enter the Python Installation Lab!',
    scene: 'ready-to-simulate',
  },
];

export const DESKTOP_ICONS = [
  { id: 'music', label: 'Music Player', emoji: '🎵', isPython: false, hint: 'That plays songs—look for the blue & yellow Python snakes!' },
  { id: 'photos', label: 'My Photos', emoji: '🖼️', isPython: false, hint: 'That stores pictures. Try the coding language icon!' },
  { id: 'python', label: 'Python Tool', emoji: '🐍', isPython: true, hint: 'Yes! That is the Python tool!' },
  { id: 'notes', label: 'Notebook', emoji: '📝', isPython: false, hint: 'A notebook is for notes, not running Python code.' },
];

export const OS_OPTIONS = [
  {
    id: 'windows',
    name: 'Windows',
    fileHint: 'python-3.13-amd64.exe',
    desc: 'For PCs & laptops running Microsoft Windows.',
    badge: '🪟',
  },
  {
    id: 'macos',
    name: 'macOS',
    fileHint: 'python-3.13-macos11.pkg',
    desc: 'For Apple MacBooks and iMac desktops.',
    badge: '🍎',
  },
  {
    id: 'linux',
    name: 'Linux',
    fileHint: 'Python-3.13.tar.xz',
    desc: 'For Linux computers & Raspberry Pi.',
    badge: '🐧',
  },
];

export const IDE_HOTSPOTS = [
  {
    id: 'editor',
    label: 'Code Editor',
    title: '1. Code Editor',
    explanation: 'This is where we write our Python instructions.',
    detail: 'Just like a smart notebook for code—it numbers lines and highlights special Python words in color!',
  },
  {
    id: 'run',
    label: 'Run Button',
    title: '2. Run Button',
    explanation: 'This button runs our code.',
    detail: 'When you click Run, the website sends your Python instructions to the computer to execute right away.',
  },
  {
    id: 'output',
    label: 'Output Area',
    title: '3. Output Area',
    explanation: 'This is where we see what the computer displays.',
    detail: 'Any message inside print("...") pops up right here—plus friendly error messages if something needs fixing!',
  },
  {
    id: 'reset',
    label: 'Reset Button',
    title: '4. Reset Button',
    explanation: 'Clears your changes and brings back the starter code so you can try again anytime!',
    detail: 'Great for experimenting safely without worrying about messing anything up.',
  },
];

export const GAME1_STEPS_CORRECT = [
  { id: 's1', text: 'Visit the official Python website', icon: '🌐' },
  { id: 's2', text: 'Choose the correct installer', icon: '💻' },
  { id: 's3', text: 'Download the installer', icon: '⬇️' },
  { id: 's4', text: 'Open the installer', icon: '📦' },
  { id: 's5', text: 'Follow the installation instructions', icon: '🛠️' },
  { id: 's6', text: 'Finish the installation', icon: '✅' },
];

export const GAME2_DESKTOP_ITEMS = [
  { id: 'python', label: 'Python', icon: '🐍', isCoding: true, why: 'Python runs our Python programs!' },
  { id: 'ide', label: 'Online IDE', icon: '⚡', isCoding: true, why: 'An Online IDE lets us write and run code in a browser!' },
  { id: 'paint', label: 'Paint Brush', icon: '🎨', isCoding: false, why: 'Paint Brush is for drawing pictures, not running Python.' },
  { id: 'music', label: 'Music App', icon: '🎧', isCoding: false, why: 'Music App plays audio tracks—not a coding tool!' },
  { id: 'terminal', label: 'Code Runner', icon: '>_', isCoding: true, why: 'Code Runner displays Python output on screen!' },
  { id: 'camera', label: 'Camera', icon: '📷', isCoding: false, why: 'Camera takes photos rather than running Python code.' },
];

export const GAME3_IDE_ZONES = [
  {
    id: 'editor',
    correctLabel: 'Code Editor',
    hint: 'Where do programmers type Python commands like print("Hi!")?',
  },
  {
    id: 'run',
    correctLabel: 'Run Button',
    hint: 'Which green button tells the computer to execute your code?',
  },
  {
    id: 'output',
    correctLabel: 'Output Window',
    hint: 'Where does the computer show the result after running?',
  },
];

export const GAME4_BLOCKS = [
  { id: 'b-print', text: 'print', color: 'bg-sky-500/25 border-sky-400 text-sky-200' },
  { id: 'b-open', text: '(', color: 'bg-amber-500/25 border-amber-400 text-amber-200' },
  { id: 'b-msg', text: '"Hello, Byte!"', color: 'bg-emerald-500/25 border-emerald-400 text-emerald-200' },
  { id: 'b-close', text: ')', color: 'bg-amber-500/25 border-amber-400 text-amber-200' },
];

export const REFLECT_QUESTIONS = [
  {
    id: 'q1',
    question: 'What is Python?',
    options: [
      { id: 'a', text: 'A programming language used to give instructions to computers', correct: true },
      { id: 'b', text: 'A type of computer keyboard key', correct: false },
      { id: 'c', text: 'A drawing app for painting pictures', correct: false },
    ],
    explanation: 'Python is a friendly programming language that lets us tell computers what to do!',
  },
  {
    id: 'q2',
    question: 'Why do we install Python on a computer?',
    options: [
      { id: 'a', text: 'To make the screen brighter', correct: false },
      { id: 'b', text: 'So the computer can understand and run Python instructions', correct: true },
      { id: 'c', text: 'To turn off the mouse and keyboard', correct: false },
    ],
    explanation: 'Installing Python gives your computer the translator it needs to run Python files.',
  },
  {
    id: 'q3',
    question: 'What is an Online IDE?',
    options: [
      { id: 'a', text: 'A website where we can write, run, and test code in a browser', correct: true },
      { id: 'b', text: 'A cable that plugs into a printer', correct: false },
      { id: 'c', text: 'A folder for storing family photos', correct: false },
    ],
    explanation: 'An Online IDE works right inside your web browser—no installation needed!',
  },
  {
    id: 'q4',
    question: 'Where do we write our Python code in an Online IDE?',
    options: [
      { id: 'a', text: 'In the Output Area', correct: false },
      { id: 'b', text: 'In the Code Editor', correct: true },
      { id: 'c', text: 'Inside the Reset button', correct: false },
    ],
    explanation: 'The Code Editor is where we type our Python commands.',
  },
  {
    id: 'q5',
    question: 'What does the Run button do?',
    options: [
      { id: 'a', text: 'Deletes all your work', correct: false },
      { id: 'b', text: 'Tells the computer to execute your code', correct: true },
      { id: 'c', text: 'Closes your web browser', correct: false },
    ],
    explanation: 'Pressing Run executes your Python instructions step by step.',
  },
  {
    id: 'q6',
    question: 'Where does the result of print() appear?',
    options: [
      { id: 'a', text: 'In the Output Area', correct: true },
      { id: 'b', text: 'On the back of the monitor', correct: false },
      { id: 'c', text: 'Inside the website address bar', correct: false },
    ],
    explanation: 'Everything your Python program prints shows up inside the Output Area!',
  },
];

export const PLAYGROUND_CHALLENGES = [
  {
    id: 'c1',
    title: 'Challenge 1: Display Your Name',
    instruction: 'Change the message inside print("...") to display your own name!',
    starter: 'print("Maya")',
    hint: 'Put your name inside quotes, like print("Alex")',
    validate: (code, output) => {
      const cleaned = output.trim();
      return cleaned.length > 0 && cleaned !== 'Hello, Python!' && /print\s*\(/.test(code);
    },
    successMsg: 'Nice! Python greeted you by name!',
  },
  {
    id: 'c2',
    title: 'Challenge 2: Love Python',
    instruction: 'Make Python display the exact message: I love Python',
    starter: 'print("Hello, Python!")',
    hint: 'Type: print("I love Python")',
    validate: (_code, output) => output.trim() === 'I love Python',
    successMsg: 'Woohoo! Exact match: I love Python!',
  },
  {
    id: 'c3',
    title: 'Challenge 3: Byte Is My Friend',
    instruction: 'Make Python display the exact message: Byte is my friend',
    starter: 'print("Hello, Python!")',
    hint: 'Type: print("Byte is my friend")',
    validate: (_code, output) => output.trim() === 'Byte is my friend',
    successMsg: 'Byte is beaming! You mastered print()!',
  },
];
