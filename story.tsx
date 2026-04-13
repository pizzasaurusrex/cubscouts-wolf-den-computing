import React, { useState } from 'react';
import { Box, Text, useInput, useApp, render } from 'ink';

// ╔══════════════════════════════════════════════════════════════╗
// ║   🐺  WOLF SCOUT: THE COMPUTING ADVENTURE                    ║
// ║   A Cub Scouts Activity — Computing Wolves Badge             ║
// ╚══════════════════════════════════════════════════════════════╝
//
// ─── 🐛 THREE BUGS ARE HIDDEN IN THIS FILE ───────────────────────────────────
//
//   BUG #1 ── A chapter title has a TYPO (spelling mistake).
//              Look carefully at all the chapter titles below!
//
//   BUG #2 ── The scout's name shows up as '???' everywhere.
//              Find SCOUT_NAME below and change it to YOUR name!
//
//   BUG #3 ── The adventure ending is locked. Find SHOW_ENDING
//              and change it from false to true to unlock it!
//
// ─────────────────────────────────────────────────────────────────────────────

// 🐛 BUG #2 ── Change '???' to your name! (keep the quotes)
const SCOUT_NAME = '???';

// 🐛 BUG #3 ── Change false to true to unlock the final screen!
const SHOW_ENDING = false;

// ─── Types ────────────────────────────────────────────────────────────────────

interface Chapter {
  title: string;
  color: string;
  icon: string;
  story: string[];
  fact: {
    name: string;
    lines: string[];
  };
}

// ─── Chapter Content ──────────────────────────────────────────────────────────
// 🐛 BUG #1 is hiding somewhere in these chapter titles below!
//    Hint: one of them has a spelling mistake in the title.

const CHAPTERS: Chapter[] = [
  {
    title: 'Chapter 1: The Discovery',
    color: 'green',
    icon: '🌲',
    story: [
      `Deep in the forest, ${SCOUT_NAME} spotted`,
      'something glowing between the pines.',
      '',
      'It was small. It was green. It had',
      'tiny silver pins all around its edge',
      'like robot antennae.',
      '',
      '"What IS that?" they whispered.',
      '',
      'A label read: Raspberry Pi.',
      '',
      'A tiny computer — small enough',
      'to hold in one hand!',
    ],
    fact: {
      name: '🖥  What IS a Computer?',
      lines: [
        'A computer is a machine that',
        'can follow instructions really,',
        'really fast.',
        '',
        'Computers are EVERYWHERE:',
        '  phones, TVs, cars, traffic',
        '  lights, and even microwaves!',
        '',
        'The Raspberry Pi is a FULL',
        'computer the size of a card.',
        '',
        'You can hold the whole thing',
        'in one hand! 🤯',
      ],
    },
  },

  {
    // 🐛 BUG #1 ── Look closely at this title. Something is misspelled!
    title: 'Chapter 2: The Brane',
    color: 'red',
    icon: '🧠',
    story: [
      '"But how does it THINK?"',
      `asked ${SCOUT_NAME}.`,
      '',
      'A parent pointed to a small',
      'black chip in the middle.',
      '',
      '"That chip is the CPU.',
      'It\'s the brain of the computer.',
      '',
      'It follows instructions —',
      'billions of tiny steps',
      'every single second."',
      '',
      '"Billions?!" Their eyes went wide.',
    ],
    fact: {
      name: '🧠  CPU — The Brain',
      lines: [
        'CPU = Central Processing Unit.',
        '',
        'It\'s the part that actually',
        'runs your programs and does',
        'all the calculations.',
        '',
        'A modern CPU can do',
        'BILLIONS of steps per second.',
        '',
        'On a Raspberry Pi you can',
        'literally SEE the CPU chip',
        'sitting right on the board!',
      ],
    },
  },

  {
    title: 'Chapter 3: The Memory',
    color: 'blue',
    icon: '💾',
    story: [
      '"OK," said the scout, "but how',
      'does it remember things?"',
      '',
      'More small chips sat next to',
      'the big one.',
      '',
      '"This is called RAM.',
      '',
      'It\'s like a whiteboard —',
      'super fast to write on.',
      '',
      'But when you turn it off...',
      'it gets wiped clean."',
      '',
      '"So it FORGETS everything?"',
      '"Every single time. Yep."',
    ],
    fact: {
      name: '💾  RAM — Fast Memory',
      lines: [
        'RAM = Random Access Memory.',
        '',
        'Short-term memory for the',
        'computer. Super fast!',
        '',
        'When you open an app it',
        'loads into RAM so the CPU',
        'can reach it quickly.',
        '',
        'Power off = RAM wiped clean.',
        'Like erasing a whiteboard!',
        '',
        'That\'s why saving your work',
        'matters. 😅',
      ],
    },
  },

  {
    title: 'Chapter 4: The Storage',
    color: 'yellow',
    icon: '📁',
    story: [
      '"So where does it save things',
      'FOREVER?" the scout asked.',
      '',
      'A tiny card appeared —',
      'smaller than a thumbnail.',
      '',
      '"This microSD card is the',
      'computer\'s filing cabinet.',
      '',
      'Everything lives here —',
      'even when it\'s unplugged."',
      '',
      `${SCOUT_NAME} held it carefully.`,
      '"My whole adventure fits',
      'in THIS tiny thing?"',
      '',
      '"Yep. Computers are amazing."',
    ],
    fact: {
      name: '📁  Storage — The Filing Cabinet',
      lines: [
        'Storage saves data FOREVER',
        '— even with no power.',
        '',
        'The Raspberry Pi uses a',
        'microSD card for storage.',
        '',
        'Other computers use SSDs',
        '(solid state drives) or',
        'old spinning hard drives.',
        '',
        'Storage is slower than RAM',
        'but holds WAY more data.',
        '',
        'Your photos, games & code',
        'all live here! 🗄️',
      ],
    },
  },

  {
    title: 'Chapter 5: Talking to the World',
    color: 'magenta',
    icon: '🔌',
    story: [
      '"OK," said the scout.',
      '"Brain. Memory. Storage. Got it.',
      '',
      'But how does it talk to',
      'the keyboard? The screen?"',
      '',
      '"These ports along the edge',
      'are how it talks to things.',
      '',
      'USB: keyboard, mouse.',
      'HDMI: connects a screen.',
      '',
      'And those pins on the edge?',
      'That\'s GPIO. You can wire up',
      'LEDs, buttons, even robots."',
      '',
      '"Wait. ROBOTS?!"',
    ],
    fact: {
      name: '🔌  Input & Output (I/O)',
      lines: [
        'Computers need to talk to',
        'the world around them.',
        '',
        'INPUT (things going IN):',
        '  keyboard, mouse,',
        '  microphone, camera',
        '',
        'OUTPUT (things going OUT):',
        '  screen, speakers,',
        '  LEDs, motors',
        '',
        'The RPi GPIO pins let you',
        'build real circuits — lights',
        'that flash, buttons that do',
        'actual things. ⚡',
      ],
    },
  },

  {
    title: 'Chapter 6: Your Turn!',
    color: 'cyan',
    icon: '🚀',
    story: [
      `${SCOUT_NAME} stared at the little`,
      'green board.',
      '',
      '"So I could build something',
      'with this?"',
      '',
      '"Absolutely. What do you want',
      'to make?"',
      '',
      `${SCOUT_NAME} thought hard.`,
      '',
      '"Something that tells a story.',
      'When you press a button,',
      'it shows the next part."',
      '',
      'A big smile.',
      '"Then let\'s write some code."',
      '',
      '   ✨ Sound familiar? ✨',
    ],
    fact: {
      name: '🚀  You Can Build Anything!',
      lines: [
        'You now know all 4 key parts',
        'of every computer:',
        '',
        '  🧠 CPU     — the brain',
        '  💾 RAM     — fast memory',
        '  📁 Storage — saves forever',
        '  🔌 I/O     — talks to world',
        '',
        'With a Raspberry Pi + code',
        'you can build:',
        '',
        '  games, weather stations,',
        '  robots, story machines...',
        '',
        'What will YOU build? 🌟',
      ],
    },
  },
];

// ─── ASCII Art ────────────────────────────────────────────────────────────────

const WOLF_ART = [
  '    /\\_____/\\   ',
  '   /  ^   ^  \\  ',
  '  ( ==  w  == ) ',
  '   )  ~~~~~  (  ',
  '  ( |  | |  | ) ',
  '   \\_|__|__|_/  ',
];

const BADGE_ART = [
  '     . * . * .     ',
  '   *           *   ',
  '  *  C O M P U  *  ',
  '  *  T I N G   *  ',
  '  *  W O L V E  *  ',
  '  *   S C O U T *  ',
  '   *           *   ',
  '     . * . * .     ',
];

// ─── Title Screen ─────────────────────────────────────────────────────────────

function TitleScreen() {
  return (
    <Box flexDirection="column" alignItems="center" paddingY={1}>
      <Box
        flexDirection="column"
        borderStyle="double"
        borderColor="cyan"
        paddingX={4}
        paddingY={1}
        alignItems="center"
      >
        <Box marginBottom={1} flexDirection="column" alignItems="center">
          {WOLF_ART.map((line, i) => (
            <Text key={i} color="yellow" bold>
              {line}
            </Text>
          ))}
        </Box>

        <Text bold color="cyan">
          ╔══ WOLF SCOUT ══╗
        </Text>
        <Text bold color="white">
          The Computing Adventure
        </Text>
        <Text bold color="cyan">
          ╚════════════════╝
        </Text>

        <Box marginTop={1}>
          <Text dimColor>A Cub Scouts Activity</Text>
        </Box>
        <Box marginTop={1} flexDirection="column" alignItems="center">
          <Text color="green">6 chapters  ·  3 bugs to find  ·  1 adventure</Text>
        </Box>
      </Box>

      <Box marginTop={1} gap={4}>
        <Text color="cyan">[space] start</Text>
        <Text dimColor>[q] quit</Text>
      </Box>
    </Box>
  );
}

// ─── Progress Dots ────────────────────────────────────────────────────────────

function ProgressDots({
  total,
  current,
  color,
}: {
  total: number;
  current: number;
  color: string;
}) {
  return (
    <Box gap={1}>
      {Array.from({ length: total }).map((_, i) => (
        <Text key={i} color={i === current ? color : undefined} dimColor={i !== current}>
          {i === current ? '◉' : '○'}
        </Text>
      ))}
    </Box>
  );
}

// ─── Story Screen ─────────────────────────────────────────────────────────────

function StoryScreen({ chapter, index }: { chapter: Chapter; index: number }) {
  return (
    <Box flexDirection="column" paddingX={1} paddingY={1}>
      {/* Header */}
      <Box marginBottom={1} justifyContent="space-between">
        <Text bold color="cyan">
          🐺  {SCOUT_NAME === '???' ? 'Wolf Scout' : SCOUT_NAME}&apos;s Computing Adventure
        </Text>
        <ProgressDots total={CHAPTERS.length} current={index} color={chapter.color} />
      </Box>

      {/* Two panels */}
      <Box gap={1} alignItems="flex-start">
        {/* Story panel */}
        <Box
          flexDirection="column"
          borderStyle="round"
          borderColor={chapter.color as any}
          paddingX={2}
          paddingY={1}
          width={42}
        >
          <Text bold color={chapter.color as any}>
            {chapter.icon}  {chapter.title}
          </Text>
          <Box marginTop={1} flexDirection="column">
            {chapter.story.map((line, i) => (
              <Text key={i}>{line || ' '}</Text>
            ))}
          </Box>
        </Box>

        {/* Fact panel */}
        <Box
          flexDirection="column"
          borderStyle="round"
          borderColor="yellow"
          paddingX={2}
          paddingY={1}
          width={36}
        >
          <Text bold color="yellow">
            {chapter.fact.name}
          </Text>
          <Box marginTop={1} flexDirection="column">
            {chapter.fact.lines.map((line, i) => (
              <Text key={i} color="white">
                {line || ' '}
              </Text>
            ))}
          </Box>
        </Box>
      </Box>

      {/* Footer */}
      <Box marginTop={1} gap={3}>
        {index > 0 && <Text dimColor>[←] back</Text>}
        <Text color={chapter.color as any}>[→ / space] next</Text>
        <Text dimColor>[q] quit</Text>
        <Text dimColor>[t] title</Text>
      </Box>
    </Box>
  );
}

// ─── Ending Screen ────────────────────────────────────────────────────────────

function EndingScreen({ name }: { name: string }) {
  const displayName = name === '???' ? 'Wolf Scout' : name;
  return (
    <Box flexDirection="column" alignItems="center" paddingY={1}>
      <Box
        flexDirection="column"
        borderStyle="double"
        borderColor="yellow"
        paddingX={4}
        paddingY={1}
        alignItems="center"
      >
        {BADGE_ART.map((line, i) => (
          <Text key={i} color="yellow" bold>
            {line}
          </Text>
        ))}

        <Box marginTop={1} flexDirection="column" alignItems="center">
          <Text bold color="cyan">
            🏅  ADVENTURE COMPLETE!  🏅
          </Text>
          <Box marginTop={1}>
            <Text color="white">
              {displayName} now knows all 4 key parts
            </Text>
          </Box>
          <Text color="white">of every computer:</Text>
        </Box>

        <Box marginTop={1} flexDirection="column">
          <Text color="green">  ✓  🧠  CPU     — the brain</Text>
          <Text color="blue">  ✓  💾  RAM     — fast memory</Text>
          <Text color="yellow">  ✓  📁  Storage — saves forever</Text>
          <Text color="magenta">  ✓  🔌  I/O     — talks to world</Text>
        </Box>

        <Box marginTop={1} flexDirection="column" alignItems="center">
          <Text color="cyan">You found all 3 bugs and finished</Text>
          <Text color="cyan">the adventure. Real scout stuff! 🌟</Text>
        </Box>
      </Box>

      <Box marginTop={1} gap={4}>
        <Text dimColor>[←] back to story</Text>
        <Text color="cyan">[t] title screen</Text>
        <Text dimColor>[q] quit</Text>
      </Box>
    </Box>
  );
}

// ─── Locked Ending Screen ─────────────────────────────────────────────────────

function LockedScreen() {
  return (
    <Box flexDirection="column" alignItems="center" paddingY={2}>
      <Box
        flexDirection="column"
        borderStyle="round"
        borderColor="red"
        paddingX={4}
        paddingY={2}
        alignItems="center"
      >
        <Text bold color="red">
          🔒  THE ENDING IS LOCKED!
        </Text>
        <Box marginTop={1} flexDirection="column" alignItems="center">
          <Text>To unlock it, find this line in</Text>
          <Text>the code file{' '}
            <Text color="cyan">story.tsx</Text>:
          </Text>
        </Box>
        <Box
          marginTop={1}
          borderStyle="round"
          borderColor="gray"
          paddingX={2}
          paddingY={0}
        >
          <Text color="yellow">const SHOW_ENDING = </Text>
          <Text color="red">false</Text>
          <Text color="yellow">;</Text>
        </Box>
        <Box marginTop={1} flexDirection="column" alignItems="center">
          <Text>Change{' '}
            <Text color="red">false</Text>
            {' '}to{' '}
            <Text color="green">true</Text>
            , save the file,
          </Text>
          <Text>then run the program again!</Text>
        </Box>
      </Box>
      <Box marginTop={1} gap={4}>
        <Text dimColor>[←] back to story</Text>
        <Text dimColor>[q] quit</Text>
      </Box>
    </Box>
  );
}

// ─── App ──────────────────────────────────────────────────────────────────────

type Screen = 'title' | 'story' | 'ending' | 'locked';

function App() {
  const { exit } = useApp();
  const [screen, setScreen] = useState<Screen>('title');
  const [chapterIndex, setChapterIndex] = useState(0);

  const chapter = CHAPTERS[chapterIndex]!;
  const isLastChapter = chapterIndex === CHAPTERS.length - 1;

  useInput((input, key) => {
    if (input === 'q') { exit(); return; }

    if (screen === 'title') {
      if (input === ' ' || key.rightArrow || key.return) {
        setScreen('story');
      }
      return;
    }

    if (screen === 'story') {
      if (input === 't') { setScreen('title'); return; }

      if (key.leftArrow) {
        if (chapterIndex === 0) setScreen('title');
        else setChapterIndex((i) => i - 1);
        return;
      }

      if (input === ' ' || key.rightArrow) {
        if (isLastChapter) {
          setScreen(SHOW_ENDING ? 'ending' : 'locked');
        } else {
          setChapterIndex((i) => i + 1);
        }
        return;
      }
    }

    if (screen === 'ending' || screen === 'locked') {
      if (input === 't') { setScreen('title'); return; }
      if (key.leftArrow) {
        setScreen('story');
        setChapterIndex(CHAPTERS.length - 1);
      }
    }
  });

  if (screen === 'title') return <TitleScreen />;
  if (screen === 'ending') return <EndingScreen name={SCOUT_NAME} />;
  if (screen === 'locked') return <LockedScreen />;

  return <StoryScreen chapter={chapter} index={chapterIndex} />;
}

// ─── Entry ────────────────────────────────────────────────────────────────────

render(<App />);
