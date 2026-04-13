# 🐺 Wolf Scout: The Computing Adventure

A terminal story game for Cub Scouts working on the **Computing Wolves** badge.
Built with [Ink](https://github.com/vadimdemedes/ink) — React that renders in your terminal.

```
    /\_____/\
   /  ^   ^  \
  ( ==  w  == )
   )  ~~~~~  (
  ( |  | |  | )
   \_|__|__|_/

  THE COMPUTING ADVENTURE
```

---

## What is this?

A 6-chapter interactive story that plays right in the terminal.
Each chapter tells part of a scout's adventure while teaching one key computer concept.
The catch: **the code has 3 bugs hidden inside** — finding and fixing them is part of the activity!

### Covers these Computing Wolves requirements:
- **Requirement 1** — Discover the basic components of a computer (CPU, RAM, Storage, I/O)
- **Requirement 3** — Create a story using a digital device

---

## Prerequisites

You need **Node.js** installed (v18 or newer).

Check if you have it:
```bash
node --version
```

If not, download it from [nodejs.org](https://nodejs.org).

---

## Getting Started

```bash
# 1. Go into the project folder
cd wolf-scout-story

# 2. Install dependencies (only needed once)
npm install

# 3. Run the story!
npx tsx story.tsx
```

Or use the helper script:
```bash
./run.sh
```

### Controls

| Key | Action |
|-----|--------|
| `→` or `Space` | Next chapter |
| `←` | Previous chapter |
| `t` | Return to title screen |
| `q` | Quit |

---

## 🐛 The Three Bugs

The story file (`story.tsx`) has **3 intentional bugs** to find and fix.
Open `story.tsx` in any text editor to find them.

### Bug #1 — Typo 🔤
One of the chapter titles has a **spelling mistake**.
Look carefully at each `title:` line in the `CHAPTERS` array.
Fix the word and the chapter title will update instantly when you re-run!

### Bug #2 — Missing Name 🏷️
Near the top of the file, there's a line:
```typescript
const SCOUT_NAME = '???';
```
Change `'???'` to **your name** (keep the quotes). Your name will appear throughout the story!

### Bug #3 — Locked Ending 🔒
The final screen is hidden behind a flag:
```typescript
const SHOW_ENDING = false;
```
Change `false` to `true` and finish the last chapter to unlock the completion badge screen.

---

## Code Tour

`story.tsx` is one file. Here's how it's organized:

```
story.tsx
│
├── Constants (SCOUT_NAME, SHOW_ENDING)  ← Where bugs #2 and #3 live
│
├── CHAPTERS array                        ← All story + fact content
│   └── Each chapter has:                  ← Bug #1 is in one title
│       ├── title:  chapter name
│       ├── color:  accent color
│       ├── story:  array of story lines
│       └── fact:   { name, lines }
│
├── Components
│   ├── TitleScreen    ← Opening screen with ASCII wolf art
│   ├── StoryScreen    ← Two-panel story + fact layout
│   ├── EndingScreen   ← Badge completion screen (locked behind bug #3)
│   └── LockedScreen   ← What you see before fixing bug #3
│
└── App                ← Manages which screen is showing + keyboard input
```

### Key ideas to explain to scouts

**Arrays** — `CHAPTERS` is a list (array) of objects. Change the order to change the story!

**Constants** — `SCOUT_NAME` is a constant: one place where the name is set, but it appears everywhere in the story.

**Booleans** — `SHOW_ENDING` is either `true` or `false`. Computers make decisions this way!

**Components** — Each "screen" is a separate function (component). React decides which one to show.

---

## Customising the Story

Edit the `CHAPTERS` array in `story.tsx` to change any story text or facts.
Each `story:` line is a string in an array:

```typescript
story: [
  'Line one of the story.',
  'Line two.',
  '',           // empty string = blank line
  '"Dialogue in quotes!"',
],
```

**Save the file and re-run** — changes appear immediately.

---

## Running on a Raspberry Pi

This runs on a Raspberry Pi connected to a monitor. Same steps as above — Node.js is usually pre-installed on Raspberry Pi OS.

```bash
# Check Node.js version on Pi
node --version

# If not installed:
sudo apt update && sudo apt install nodejs -y
```

For the full hardware experience, pair it with a simple LED circuit:
connect an LED to GPIO 18 (with a 330Ω resistor to GND) and it can flash
on exciting story moments. Ask your troop leader about the circuit diagram!

---

## Project Structure

```
wolf-scout-story/
├── story.tsx       ← The whole app (this is where the bugs are!)
├── package.json    ← Project config + dependencies
├── run.sh          ← Quick-start script
└── README.md       ← You are here
```

---

*Built for Cub Scout Pack activities. Free to copy, modify, and share.*
