# Euca — Koala Vocabulary Trainer 🐨

A gamified, **right‑to‑left (Hebrew)** mobile app for learning English vocabulary
(psychometric / Bagrut style). Built with **Expo + React Native**. Learners flip
flashcards, drill quizzes, climb a learning map, take exam‑style practice, and
compete on a leaderboard — guided by **Euca**, the koala mascot.

> Hebrew is the UI language; English is the subject being learned. Layout, copy
> and alignment are RTL throughout.

---

## ✨ Features

| Area | What it does |
|------|--------------|
| **Home** | Hero greeting with the mascot, level/XP meter, daily streak tracker, "continue learning" card, activity grid. |
| **Map** | 25 themed stages (~1,250 words). Progress bars, locked/unlocked nodes, a pulsing "current" node. |
| **Exam** | Three question types — Sentence Completion, Restatement, Reading Comprehension — plus a full timed simulation. |
| **Ranks** | Weekly league leaderboard + achievement badges. |
| **Flashcards** | 3D flip animation (front = word, back = translation, definition & example). "Knew it / again" actions. |
| **Quiz** | Multiple‑choice fill‑in‑the‑blank with combo streaks and instant mascot feedback. |
| **Gamification** | Points ⭐, Gems 💎, Streak 🌿, Level 🛡 — rendered as 3D character‑art icons. |

The mascot **Euca** appears in different moods (wave, happy, wink, think, excited,
sleepy, success, celebrate, study, checklist) depending on context.

---

## 🧱 Tech Stack

- **Expo** `~56.0.3` (React Native `0.85.3`, React `19.2.3`)
- **React Navigation 7** — bottom tabs + native stack
- **react-native-safe-area-context**, **react-native-screens**, **react-native-svg**
- **expo-splash-screen**, **expo-status-bar**
- Pure RN `Animated` API for all motion (no animation libs)
- No global state lib — screens hold local state; data flows through use cases

> ⚠️ **Expo has changed.** Always read the exact versioned docs at
> <https://docs.expo.dev/versions/v56.0.0/> before writing native/config code.
> (See `AGENTS.md`.)

---

## 🏛 Architecture

The code follows **Clean Architecture** — dependencies point inward, presentation
never touches the data source directly.

```
Presentation  ──►  Application  ──►  Infrastructure  ──►  (Mock) Data Source
 (screens/UI)      (use cases)        (repository)         (in‑memory arrays)
       │                                    │
       └──────────────►  Domain entities  ◄─┘
                         (Word, Section)
```

```
src/
├── domain/
│   └── entities/
│       └── Vocabulary.js          # Word, Section entity classes
├── application/
│   └── usecases/
│       └── VocabularyUseCases.js  # GetVocabularyUseCase, GetSectionsUseCase
├── infrastructure/
│   ├── repositories/
│   │   └── VocabularyRepository.js# maps raw data → domain entities
│   └── sources/
│       └── MockDataSource.js      # UNIT1 words, SECTIONS, exam question banks
└── presentation/
    ├── theme.js                   # color tokens (C), shadows (SHADOW), styles (S)
    ├── components/
    │   ├── UI.js                  # GlassCard, Chip/HUD, Meter, Press, Tile,
    │   │                          #   StatIcon, Bob, Pulse, Toast, Stagger…
    │   ├── Pip.js                 # the Euca mascot (mood → image)
    │   ├── LiquidGlass.js         # background provider + card surface
    │   └── AnimatedOrbs.js        # drifting background orbs
    └── screens/
        ├── HomeScreen.js  MapScreen.js  ExamScreen.js
        ├── RanksScreen.js FlashcardsScreen.js QuizScreen.js
```

**Layer rules**

- **Domain** — plain classes, zero dependencies. `Word`, `Section`.
- **Application** — use cases orchestrate domain + repository. The only API
  screens should call for data.
- **Infrastructure** — `VocabularyRepository` reads `MockDataSource` and returns
  domain entities. Swap this layer for a real API/DB without touching screens.
- **Presentation** — screens + reusable components. Imports use cases, never the
  data source.

`App.js` wires navigation: a `Stack.Navigator` (`Main`, `Flashcards`, `Quiz`)
where `Main` is a `Tab.Navigator` (`Home`, `Map`, `Exam`, `Ranks`) with a custom
tab bar and a persistent stats `HUD`.

---

## 🎨 Design System

The visual language is the **Eucalingo** system — eucalyptus greens led, with
the mascot's lavender as accent. All tokens live in `src/presentation/theme.ts`:

- **`C`** — colors. Warm paper background (`#F4F1EA`), leaf family
  (`#2F6B53` / `#1F4D3F` / `#0F2F26`), sage/mist, lavender accent (`#6F58C9`),
  warm gold/coral/cream, and ink scale. Legacy aliases (`primary`, `sub`,
  `faint`, `ok`, `no`) map onto the new palette so older code still resolves.
- **`SHADOW`** — `sh1` / `sh2` / `sh3` eucalyptus‑tinted elevation (iOS shadow +
  Android elevation); `soft` / `pop` / `primary` kept as aliases.
- **`R`** — radius scale (`xs`…`xl`, `pill`).
- **`F`** — font family keys (see Type below).
- **`S`** — shared style recipes (`glass`, `glassStrong`, `card`, typography).

**Type** — Bricolage Grotesque (display), Manrope (UI), Heebo (Hebrew),
JetBrains Mono (numerics), loaded via `@expo-google-fonts/*` in
`src/presentation/fonts.ts` and gated on the splash screen in `App.tsx`.

**Cards** are a single solid `View` — one fill color edge‑to‑edge, soft shadow,
rounded corners. Buttons (`Button`) use a 3‑D press: a colored "edge" View
behind the face, which translates down on press.

**RTL** — Hebrew chrome (`textAlign: 'right'`, `row-reverse` layouts). Latin
words (the vocabulary itself) render LTR inline.

---

## 🖼 Assets

```
assets/
├── icon.png                       # app icon (full‑bleed purple, koala)
├── splash-icon.png                # splash artwork (transparent koala card)
├── android-icon-foreground.png    # adaptive‑icon foreground (padded, transparent)
├── android-icon-background.png    # adaptive‑icon background (unused — color is set)
├── favicon.png
├── mascot/                        # Euca moods: wave, happy, wink, think, star,
│                                  #   sleepy, success, celebrate, study, checklist
└── icons/                         # 3D stat icons: points, gems, streak, level
```

- **Mascot art** (`Pip.js`) maps a `mood` prop to a transparent PNG, contain‑fit
  into a square box.
- **Stat icons** (`StatIcon` in `UI.js`) replace flat emoji in the HUD, streaks,
  and achievement badges.
- The character art ships transparent; the stat‑icon strip and icon corners were
  background‑knocked to alpha during asset prep.

---

## 📱 App Icon & Splash

Configured in `app.json`:

- `icon` → `./assets/icon.png`
- `android.adaptiveIcon` → koala foreground over `#9378D8`
- `expo-splash-screen` plugin → `splash-icon.png`, `contain`, background `#9378D8`

Because the project is **prebuilt** (a committed `android/` folder), icon and
splash changes are baked into native resources at prebuild time. After editing
`app.json` or the asset files, regenerate native:

```bash
npx expo prebuild --clean   # regenerates android/ (and ios/) from app.json
npm run android
```

> `--clean` deletes and regenerates the native folders from config. Safe here
> (no hand‑written native code), but verify before running if that changes.

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** 18+ and npm
- **Expo CLI** via `npx` (no global install needed)
- For native builds: **Android Studio** (SDK + emulator) and/or **Xcode** (macOS)

### Install

```bash
cd KoalaAppNative
npm install
```

### Run

```bash
npm start          # Metro bundler — open in Expo Go or a dev build
npm run android    # build & launch on Android device/emulator
npm run ios        # build & launch on iOS simulator (macOS)
npm run web        # run in the browser
```

### Scripts

| Script | Command | Purpose |
|--------|---------|---------|
| `start` | `expo start` | Start Metro / dev server |
| `android` | `expo run:android` | Native Android build + run |
| `ios` | `expo run:ios` | Native iOS build + run |
| `web` | `expo start --web` | Web target |

---

## 📚 Data Model

```js
// domain/entities/Vocabulary.js
class Word    { word, pos, he, def, sentence, answer }
class Section { id, theme, total, learned, unlocked, words }
```

`MockDataSource.js` provides:

- `UNIT1` — 50 vocabulary words (English term, part of speech, Hebrew, definition,
  cloze sentence, answer form).
- `SECTIONS` — 25 themed stages built from `THEMES`, with static progress values.
- `RESTATEMENT_Q`, `READING_SETS` — exam question banks.

> All data is **in‑memory mock data**. To go live, implement a real data source
> behind `VocabularyRepository` — screens and use cases stay unchanged.

---

## 🗺 Roadmap

- [ ] Replace `MockDataSource` with a real API / local DB
- [ ] Persist learner progress (streak, XP, learned words)
- [ ] Wire the AI passage generator (currently a placeholder tile)
- [ ] Audio pronunciation for words
- [ ] Real leaderboard backend

---

## 📄 License

Private / unlicensed. All rights reserved unless stated otherwise.
