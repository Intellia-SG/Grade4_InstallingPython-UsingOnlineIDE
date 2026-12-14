// Educational content for refined Phase 1 — Wonder: Byte's Mystery Computer

export const WONDER_INTRO = {
  title: "Byte's Mystery Computer",
  greeting: 'Hello, Explorer! Welcome to my coding corner!',
  introParagraph:
    'Have you ever wondered how a computer understands the instructions we give it? I have a little computer, but something is missing. I want to teach it Python! But first, I need to discover how Python gets into a computer and where we can write our code. Will you explore this little mystery with me?',
  mysteryPrompt:
    'Byte wants to write his first Python program, but his computer is not ready yet. Can you discover what he needs?',
  summaryDiscovery:
    'Great discovery! We can prepare a computer for Python by installing Python, or we can use an Online IDE through a browser.',
  completionMessage: 'Wonderful! You discovered two ways to get started with Python!',
};

export const WONDER_MYSTERY_OBJECTS = [
  {
    id: 'installer',
    label: 'Python Installation Package',
    emoji: '🐍',
    isRelevant: true,
    explanation: 'Installing Python prepares a computer to run Python programs.',
    screenTitle: 'Python Installed!',
    screenNote: 'Ready to run Python programs on this computer.',
    byteMood: 'cheering',
  },
  {
    id: 'online-ide',
    label: 'Online IDE in a Browser',
    emoji: '🌐',
    isRelevant: true,
    explanation: 'An Online IDE lets us write and run Python code using a web browser.',
    screenTitle: 'Browser Online IDE Open!',
    screenNote: 'Write & run Python right inside your browser.',
    byteMood: 'happy',
  },
  {
    id: 'music',
    label: 'Music Player',
    emoji: '🎵',
    isRelevant: false,
    explanation:
      'Music players help us listen to songs. They are not tools for preparing a Python coding environment.',
    screenTitle: 'Playing Music Notes ♪',
    screenNote: 'Fun for listening to songs, not for coding Python!',
    byteMood: 'oops',
  },
];
