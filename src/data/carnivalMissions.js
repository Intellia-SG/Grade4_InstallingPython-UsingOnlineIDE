// Data definitions for Byte's Coding Carnival — 10 Interactive Educational Missions (Grade 4)

export const CARNIVAL_LEVELS = [
  {
    id: 'level-1',
    levelNum: 1,
    title: 'LEVEL 1 – LITTLE EXPLORER',
    subtitle: 'Discover Python & installation basics',
    badgeColor: 'emerald',
    gameIds: [1, 2, 3],
  },
  {
    id: 'level-2',
    levelNum: 2,
    title: 'LEVEL 2 – SMART CODER',
    subtitle: 'Explore OS clues, setup & build an Online IDE',
    badgeColor: 'sky',
    gameIds: [4, 5, 6, 7],
  },
  {
    id: 'level-3',
    levelNum: 3,
    title: 'LEVEL 3 – CODING CHAMPION',
    subtitle: 'Build Python code, predict output & rescue bugs',
    badgeColor: 'amber',
    gameIds: [8, 9, 10],
  },
];

export const CARNIVAL_MISSIONS = [
  {
    id: 1,
    slug: 'python-treasure-hunt',
    level: 1,
    title: 'Python Treasure Hunt',
    difficulty: 'Easy',
    mechanic: 'Object Discovery & Drag-and-Drop',
    story: 'Byte has lost his Python tool somewhere on the computer! Can you find it and pack it into his Coding Toolbox?',
    byteIntro: 'Help me search the desktop and drag the Python icon into my toolbox!',
    emoji: '🔍',
    xp: 100,
    signature: false,
  },
  {
    id: 2,
    slug: 'match-computer-tools',
    level: 1,
    title: 'Match the Computer Tools',
    difficulty: 'Easy',
    mechanic: 'Matching Pairs',
    story: 'Byte found some computer tools but forgot what they do! Connect each tool to its job.',
    byteIntro: 'Tap or drag a tool to match it with what it does!',
    emoji: '🔗',
    xp: 100,
    signature: false,
  },
  {
    id: 3,
    slug: 'installation-step-race',
    level: 1,
    title: 'Installation Step Race',
    difficulty: 'Easy',
    mechanic: 'Drag-and-Drop Ordering',
    story: 'Byte is ready to install Python, but the steps are all mixed up! Put Steps 1–6 in the right order.',
    byteIntro: 'Let’s race to sort the 6 Python installation steps from start to finish!',
    emoji: '🏁',
    xp: 100,
    signature: false,
  },
  {
    id: 4,
    slug: 'os-detective',
    level: 2,
    title: 'Operating System Detective',
    difficulty: 'Medium',
    mechanic: 'Visual Clue Detective',
    story: 'Byte received three mystery computers! Use your detective magnifying glass to identify Windows, macOS, and Linux.',
    byteIntro: 'Inspect each computer clue and choose the matching Python installer!',
    emoji: '🕵️',
    xp: 120,
    signature: false,
  },
  {
    id: 5,
    slug: 'fix-install-machine',
    level: 2,
    title: 'Fix the Installation Machine',
    difficulty: 'Medium',
    mechanic: 'Virtual Setup Wizard',
    story: 'Something is stuck in Byte’s installation machine! Choose the right setup option and finish the virtual install.',
    byteIntro: 'Pick the safe setup options and press Install to power up Python!',
    emoji: '⚙️',
    xp: 120,
    signature: false,
  },
  {
    id: 6,
    slug: 'build-online-ide',
    level: 2,
    title: 'Build Your Online IDE',
    difficulty: 'Medium',
    mechanic: 'Signature IDE Builder & Live Runner',
    story: 'Wow! Byte discovered an Online IDE, but his coding workspace is empty! Build it, explore it, and run real Python!',
    byteIntro: 'Construct my Online IDE, test each button, and make me say your name!',
    emoji: '💻',
    xp: 200,
    signature: true,
  },
  {
    id: 7,
    slug: 'editor-or-output',
    level: 2,
    title: 'Editor or Output?',
    difficulty: 'Medium',
    mechanic: 'Drag-and-Drop Sorting',
    story: 'Byte mixed up his written Python code and the computer’s answers! Sort every card into the right zone.',
    byteIntro: 'Drag print(...) commands to Code Editor and screen answers to Output Window!',
    emoji: '🗂️',
    xp: 120,
    signature: false,
  },
  {
    id: 8,
    slug: 'code-block-builder',
    level: 3,
    title: 'Code Block Builder',
    difficulty: 'Medium–Hard',
    mechanic: 'Signature Code Construction & Execution',
    story: 'Byte wants to send a message to the computer, but his Python instruction broke into pieces! Snap the blocks together and run 3 levels!',
    byteIntro: 'Arrange the blocks into a real print() instruction, then press Run!',
    emoji: '🧱',
    xp: 220,
    signature: true,
  },
  {
    id: 9,
    slug: 'guess-computer-answer',
    level: 3,
    title: "Guess the Computer's Answer",
    difficulty: 'Hard',
    mechanic: 'Output Prediction',
    story: "Byte's computer is thinking! Read each Python print() command and predict what appears on the screen.",
    byteIntro: 'Predict what the computer will display before we hit Run!',
    emoji: '🔮',
    xp: 150,
    signature: false,
  },
  {
    id: 10,
    slug: 'ultimate-bug-rescue',
    level: 3,
    title: "Byte's Ultimate Bug Rescue",
    difficulty: 'Hard',
    mechanic: 'Final Bug Detective Challenge',
    story: "Oh no! Byte's coding lab has 3 sneaky bugs! Become a Bug Detective, fix each broken line, and earn your Explorer Badge!",
    byteIntro: 'Find the missing quote, missing bracket, and scrambled command to save the lab!',
    emoji: '🐞',
    xp: 250,
    signature: false,
    finalChallenge: true,
  },
];

// Game 1 Items
export const G1_DESKTOP_ITEMS = [
  { id: 'python', label: 'Python', icon: '🐍', isTarget: true, hint: 'Yes! Look for the blue & yellow Python icon!' },
  { id: 'calc', label: 'Calculator', icon: '🧮', isTarget: false, hint: 'Almost there! Calculator does math—keep looking for Python!' },
  { id: 'browser', label: 'Browser', icon: '🌐', isTarget: false, hint: 'Almost there! A browser opens websites—find the Python icon!' },
  { id: 'music', label: 'Music Player', icon: '🎵', isTarget: false, hint: 'Music Player plays songs. Look at the other icons!' },
  { id: 'folder', label: 'Folder', icon: '📁', isTarget: false, hint: 'A folder holds files. Where is the Python programming tool?' },
  { id: 'paint', label: 'Paint', icon: '🎨', isTarget: false, hint: 'Paint is for drawing pictures—try another icon!' },
];

// Game 2 Pairs
export const G2_PAIRS = [
  { id: 'python', tool: 'Python logo', emoji: '🐍', meaning: 'Python programming tool' },
  { id: 'browser', tool: 'Browser', emoji: '🌐', meaning: 'Opens websites' },
  { id: 'installer', tool: 'Installer', emoji: '📦', meaning: 'Helps set up Python' },
  { id: 'run', tool: 'Run button', emoji: '▶️', meaning: 'Starts the program' },
  { id: 'output', tool: 'Output window', emoji: '🖥️', meaning: 'Shows the result' },
];

// Game 3 Steps
export const G3_INSTALL_STEPS = [
  { id: 'step1', text: 'Visit the official Python website', emoji: '🌐' },
  { id: 'step2', text: 'Choose the appropriate installer', emoji: '💻' },
  { id: 'step3', text: 'Download the installer', emoji: '⬇️' },
  { id: 'step4', text: 'Open the installer', emoji: '📦' },
  { id: 'step5', text: 'Follow the setup instructions', emoji: '🛠️' },
  { id: 'step6', text: 'Complete installation', emoji: '✅' },
];

// Game 4 Mystery Computers
export const G4_OS_CASES = [
  {
    id: 'win',
    osName: 'Windows',
    clueTitle: 'Mystery Computer #1',
    visualBadge: '🪟',
    clueText: 'Has a Start button in the bottom taskbar and uses .exe installer files!',
    secretClue: 'Detective Magnifier Clue: File ends with .exe (python-3.13-amd64.exe)',
    installers: [
      { id: 'exe', label: 'Windows Installer (.exe)', correct: true },
      { id: 'pkg', label: 'macOS Installer (.pkg)', correct: false },
      { id: 'tar', label: 'Linux Source (.tar.xz)', correct: false },
    ],
  },
  {
    id: 'mac',
    osName: 'macOS',
    clueTitle: 'Mystery Computer #2',
    visualBadge: '🍎',
    clueText: 'Has an Apple menu at the top-left and a rounded app Dock at the bottom!',
    secretClue: 'Detective Magnifier Clue: File ends with .pkg (python-3.13-macos11.pkg)',
    installers: [
      { id: 'exe', label: 'Windows Installer (.exe)', correct: false },
      { id: 'pkg', label: 'macOS Installer (.pkg)', correct: true },
      { id: 'tar', label: 'Linux Source (.tar.xz)', correct: false },
    ],
  },
  {
    id: 'linux',
    osName: 'Linux',
    clueTitle: 'Mystery Computer #3',
    visualBadge: '🐧',
    clueText: 'Features Tux the penguin mascot and a friendly terminal shell!',
    secretClue: 'Detective Magnifier Clue: Uses Linux package or .tar.xz archive',
    installers: [
      { id: 'exe', label: 'Windows Installer (.exe)', correct: false },
      { id: 'pkg', label: 'macOS Installer (.pkg)', correct: false },
      { id: 'tar', label: 'Linux Installer (.tar.xz)', correct: true },
    ],
  },
];

// Game 7 Sorting Cards
export const G7_SORT_CARDS = [
  { id: 'c1', text: 'print("Hello")', zone: 'editor', reason: 'It has print(...) with quotes—that is Python code we write in the Code Editor!' },
  { id: 'c2', text: 'Hello', zone: 'output', reason: 'Plain words without print() or quotes—that is what appears in the Output Window!' },
  { id: 'c3', text: 'print("Welcome")', zone: 'editor', reason: 'print("Welcome") is a Python instruction typed inside the Code Editor!' },
  { id: 'c4', text: 'Welcome', zone: 'output', reason: 'Welcome is the displayed message shown in the Output Window!' },
  { id: 'c5', text: 'print("I love Python")', zone: 'editor', reason: 'print("I love Python") is Python code for the Code Editor!' },
  { id: 'c6', text: 'I love Python', zone: 'output', reason: 'I love Python is the computer’s answer inside the Output Window!' },
];

// Game 8 Progressive Levels
export const G8_LEVELS = [
  {
    id: 'l1',
    title: 'Level 1 – Make Byte Speak',
    instruction: 'Build the command to display: Hello, Byte!',
    expectedCode: 'print("Hello, Byte!")',
    expectedOutput: 'Hello, Byte!',
    blocks: [
      { id: 'p1', text: 'print', kind: 'fn' },
      { id: 'o1', text: '(', kind: 'paren' },
      { id: 's1', text: '"Hello, Byte!"', kind: 'str' },
      { id: 'c1', text: ')', kind: 'paren' },
    ],
    shuffledOrder: ['s1', 'p1', 'c1', 'o1'],
  },
  {
    id: 'l2',
    title: 'Level 2 – Say Something Nice',
    instruction: 'Build the command to display: I love Python',
    expectedCode: 'print("I love Python")',
    expectedOutput: 'I love Python',
    blocks: [
      { id: 'p2', text: 'print', kind: 'fn' },
      { id: 'o2', text: '(', kind: 'paren' },
      { id: 's2', text: '"I love Python"', kind: 'str' },
      { id: 'c2', text: ')', kind: 'paren' },
    ],
    shuffledOrder: ['o2', 's2', 'c2', 'p2'],
  },
  {
    id: 'l3',
    title: 'Level 3 – Introduce Yourself',
    instruction: 'Build the command to introduce Alex: print("My name is Alex")',
    expectedCode: 'print("My name is Alex")',
    expectedOutput: 'My name is Alex',
    blocks: [
      { id: 'p3', text: 'print', kind: 'fn' },
      { id: 'o3', text: '(', kind: 'paren' },
      { id: 's3', text: '"My name is Alex"', kind: 'str' },
      { id: 'c3', text: ')', kind: 'paren' },
    ],
    shuffledOrder: ['c3', 's3', 'p3', 'o3'],
  },
];

// Game 9 Prediction Challenges
export const G9_PREDICTIONS = [
  {
    id: 'p1',
    code: 'print("Hello")',
    options: ['Hello', 'Python', 'Nothing'],
    answer: 'Hello',
    explanation: 'print("Hello") tells the computer to display only the words inside the quotation marks: Hello!',
  },
  {
    id: 'p2',
    code: 'print("Good Morning")',
    options: ['print("Good Morning")', 'Good Morning', 'Morning Good'],
    answer: 'Good Morning',
    explanation: 'Python hides the print() command and quotes, showing only: Good Morning!',
  },
  {
    id: 'p3',
    code: 'print("Byte is smart!")',
    options: ['Byte', 'Nothing', 'Byte is smart!'],
    answer: 'Byte is smart!',
    explanation: 'Every character inside the quotation marks—including spaces and !—appears: Byte is smart!',
  },
];

// Game 10 Bug Rescue Challenges
export const G10_BUG_CHALLENGES = [
  {
    id: 'bug1',
    title: 'Bug 1 of 3: Missing Quotation Mark',
    brokenCode: 'print("Hello)',
    bugSummary: 'One quotation mark " is missing after Hello!',
    hint: 'Words inside print() must have quotation marks on BOTH sides: "Hello"!',
    choices: [
      { id: 'fix', label: 'Add closing quote → print("Hello")', fixedCode: 'print("Hello")', output: 'Hello', correct: true },
      { id: 'bad1', label: 'Remove print → ("Hello)', fixedCode: '', output: '', correct: false },
      { id: 'bad2', label: 'Add extra bracket → print("Hello))', fixedCode: '', output: '', correct: false },
    ],
  },
  {
    id: 'bug2',
    title: 'Bug 2 of 3: Missing Closing Bracket',
    brokenCode: 'print("Welcome"',
    bugSummary: 'There is an opening ( but the closing ) is missing!',
    hint: 'Every opening bracket ( needs a matching closing bracket ) at the end.',
    choices: [
      { id: 'bad1', label: 'Delete the quote → print(Welcome"', fixedCode: '', output: '', correct: false },
      { id: 'fix', label: 'Add closing bracket ) → print("Welcome")', fixedCode: 'print("Welcome")', output: 'Welcome', correct: true },
      { id: 'bad2', label: 'Put ? at the end → print("Welcome"?', fixedCode: '', output: '', correct: false },
    ],
  },
  {
    id: 'bug3',
    title: 'Bug 3 of 3: Scrambled Command',
    brokenCode: '"Hello" print()',
    bugSummary: 'The message "Hello" is outside print() instead of inside the brackets!',
    hint: 'First write print, then put "Hello" INSIDE the brackets ()!',
    choices: [
      { id: 'bad1', label: 'print() "Hello"', fixedCode: '', output: '', correct: false },
      { id: 'bad2', label: '("Hello") print', fixedCode: '', output: '', correct: false },
      { id: 'fix', label: 'Put "Hello" inside → print("Hello")', fixedCode: 'print("Hello")', output: 'Hello', correct: true },
    ],
  },
];
