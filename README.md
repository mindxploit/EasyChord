# EasyChord 🎹

**Learn musical scales, feel the character of every key, and generate chord progressions you can actually play.**

[**Live demo →**](https://mindxploit.github.io/EasyChord/)

[![CI](https://github.com/mindxploit/EasyChord/actions/workflows/ci.yml/badge.svg)](https://github.com/mindxploit/EasyChord/actions/workflows/ci.yml)

![EasyChord desktop view](docs/screenshot.png)

## What it does

- **Explore 24 keys** — twelve major and twelve minor scales, drawn on an interactive two-octave piano.
- **Filter by notes** — pick the notes you want and EasyChord finds the keys that contain them.
- **Read the mood** — each key comes with a short character description, from innocent C major to the dark night of E-flat minor.
- **Generate progressions** — get a random diatonic progression such as `I–vi–IV–V`, then swap any chord for another degree in the key.
- **Hear it** — play the progression back with a polyphonic synth, including a sub-octave root under each chord.
- **Works everywhere** — responsive layout with a single octave and larger touch targets on phones.

<details>
<summary>Mobile view</summary>

<img src="docs/mobile.png" alt="EasyChord on a phone" width="320" />

</details>

## Tech stack

| Layer | Choice |
| --- | --- |
| UI | [React 19](https://react.dev) + [Material UI 9](https://mui.com) |
| Build | [Vite 8](https://vite.dev) |
| Audio | [Tone.js 15](https://tonejs.github.io) |
| Analytics | [react-ga4](https://github.com/codler/react-ga4) |
| Deploy | GitHub Pages (`gh-pages`) |

The app is fully client-side: no backend, no database, no accounts.

## How it works

```mermaid
flowchart LR
  Key[Key + mode] --> Scales[Scales data]
  Scales --> Piano[Piano]
  Scales --> Copy[Key description]
  Scales --> Progression[Progression generator]
  Progression --> Tone[Tone.js playback]
```

All scale and progression data lives in [`src/Components/Scales/Scales.js`](src/Components/Scales/Scales.js). React context in [`src/Components/Context.jsx`](src/Components/Context.jsx) keeps the selected key, mode, and progression in sync across the piano, description, and chord cards.

## Getting started

Requires **Node.js 22.12+** (see `.nvmrc`).

```bash
npm install
npm run dev
```

Open `http://localhost:5173`.

### Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the Vite dev server with HMR |
| `npm run build` | Build the production bundle into `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run deploy` | Build and publish `dist/` to the `gh-pages` branch |

## Project structure

```text
src/
├── App.jsx                 # Theme, layout, analytics
├── main.jsx                # React entry point
└── Components/
    ├── Context.jsx         # Scale / mode / progression state
    ├── Piano.jsx           # Responsive interactive keyboard
    ├── Progression.jsx     # Generator, chord editor, Tone.js playback
    ├── Description.jsx     # Key character notes
    ├── ScaleSelector.jsx   # Key picker
    ├── ModeSelector.jsx    # Major / minor switch
    ├── FilterKey.jsx       # Find keys by their notes
    ├── Scales/Scales.js    # Notes, scales, roman numerals, progressions
    └── ...
```

## Deployment

Pushing is separate from publishing — deployments are manual:

```bash
npm run deploy
```

This builds the app with the `/EasyChord/` base path and pushes `dist/` to the `gh-pages` branch, which GitHub Pages serves at [mindxploit.github.io/EasyChord](https://mindxploit.github.io/EasyChord/).

## Security

The project was migrated off Create React App and its archived Webpack 4 toolchain, which removed the bulk of its transitive dependency surface. `npm audit` is clean, dependencies are locked in `package-lock.json`, and Dependabot alerts are enabled on the repository.

## Credits

Key descriptions are inspired by Christian Schubart's *Ideen zu einer Ästhetik der Tonkunst* (1806), a classic — and delightfully dramatic — take on musical key characteristics.
