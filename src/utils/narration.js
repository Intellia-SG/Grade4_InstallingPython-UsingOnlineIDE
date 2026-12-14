/**
 * Semantic narration helpers matching the Intellia360 audio pipeline.
 * Every narration segment maintains 1:1 parity with on-screen educational paragraphs
 * and plays only from intentional Voice controls (no noisy auto-playback on object taps).
 */

export const say = (text) => ({ text, style: 'statement' });
export const ask = (text) => ({ text, style: 'question' });
export const cheer = (text) => ({ text, style: 'encouragement' });
export const emphasize = (text) => ({ text, style: 'emphasis' });
export const think = (text) => ({ text, style: 'thinking' });
export const celebrate = (text) => ({ text, style: 'celebration' });

export function introNarration() {
  return [
    say(
      "Hey, Explorer! I'm Byte. Today, we're going on an exciting adventure to discover Python, prepare our computer and write our very first program!"
    ),
  ];
}

export function wonderNarration() {
  return [
    say('Hello, Explorer! Welcome to my coding corner!'),
    ask(
      'Have you ever wondered how a computer understands the instructions we give it? I have a little computer, but something is missing. I want to teach it Python! But first, I need to discover how Python gets into a computer and where we can write our code. Will you explore this little mystery with me?'
    ),
  ];
}

export function storySlideNarration(index) {
  const scenes = [
    [
      say(
        'One beautiful morning, Byte had an exciting idea to make a little program that displays messages for his friends. He discovered computers need instructions—so he decided to learn Python, a programming language for giving instructions to computers!'
      ),
    ],
    [
      say(
        'Byte learned that before using an installed Python environment, he needed to install Python on his computer. He visited the official Python website, downloaded the installer, and followed the simple setup steps!'
      ),
    ],
    [
      say(
        'Byte met his friend Pixel writing Python inside a web browser. Pixel explained that an Online IDE is a website-based coding workspace where we write and run Python online—and an internet connection is generally needed!'
      ),
    ],
    [
      say(
        'Byte opened an Online IDE and typed print("Hello, Explorer!") into the code editor. When he clicked the Run button, the output window displayed: Hello, Explorer!'
      ),
    ],
    [
      say(
        'Byte realized both paths open the world of coding: he can install Python directly on his computer, or open an Online IDE in a web browser to write and run Python online. Byte thanked Pixel and smiled!'
      ),
    ],
  ];
  return scenes[index] || scenes[0];
}

export function simulateStepNarration(stationId) {
  switch (stationId) {
    case 'm1':
      return [
        say(
          "Byte's computer is ready, but Python is not available yet. Click the computer parts below to explore what we need!"
        ),
      ];
    case 'm2':
      return [
        say('Complete each step yourself—click the buttons to safely simulate installing Python!'),
      ];
    case 'm3':
      return [
        say("Pixel says: Let's open an Online IDE! Explore how Python works inside a web browser!"),
      ];
    case 'm4':
      return [
        say(
          'Edit the message inside the quotation marks or pick a quick message, then click Run!'
        ),
      ];
    case 'celebrate':
      return [
        celebrate(
          'You did it, Junior Computer Engineer! You prepared a computer, explored Python installation, discovered an Online IDE and ran your first Python program!'
        ),
      ];
    default:
      return [];
  }
}

export function gameNarration(gameId) {
  const map = {
    carnival: [cheer("Byte's Coding Carnival: 10 exciting missions. One coding adventure!")],
    1: [
      say(
        'Byte has lost his Python tool somewhere on the computer! Can you find it and pack it into his Coding Toolbox?'
      ),
    ],
    2: [
      say(
        'Byte found some computer tools but forgot what they do! Connect each tool to its job.'
      ),
    ],
    3: [
      say(
        'Byte is ready to install Python, but the steps are all mixed up! Put Steps 1–6 in the right order.'
      ),
    ],
    4: [
      ask(
        'Byte received three mystery computers! Use your detective magnifying glass to identify Windows, macOS, and Linux.'
      ),
    ],
    5: [
      say(
        'Something is stuck in Byte’s installation machine! Choose the right setup option and finish the virtual install.'
      ),
    ],
    6: [
      cheer(
        'Wow! Byte discovered an Online IDE, but his coding workspace is empty! Build it, explore it, and run real Python!'
      ),
    ],
    7: [
      say(
        'Byte mixed up his written Python code and the computer’s answers! Sort every card into the right zone.'
      ),
    ],
    8: [
      say(
        'Byte wants to send a message to the computer, but his Python instruction broke into pieces! Snap the blocks together and run 3 levels!'
      ),
    ],
    9: [
      ask(
        "Byte's computer is thinking! Read each Python print() command and predict what appears on the screen."
      ),
    ],
    10: [
      ask(
        "Oh no! Byte's coding lab has 3 sneaky bugs! Become a Bug Detective, fix each broken line, and earn your Explorer Badge!"
      ),
    ],
  };
  return map[gameId] || [];
}

export function reflectNarration() {
  return [
    cheer(
      "Wow, Explorer! You have completed your Python adventure. Let's see how many stars and points you collected!"
    ),
  ];
}

export function finalBadgeNarration() {
  return [
    celebrate(
      'You did it, Explorer! You discovered Python, explored an Online IDE and completed your coding adventure!'
    ),
  ];
}
