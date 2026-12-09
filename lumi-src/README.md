# Lumi's Little Flower Garden 🌸

A cute, interactive storybook-game. Lumi welcomes you to her garden, asks four questions
(and reacts to every answer), plays three mini games, and ends with a dancing celebration.

**Live:** https://nhaxd.github.io/for-narin/lumi/

## What happens

1. **Welcome**: Lumi waves and asks to explore, or tells a secret first.
2. **Favourite flower**: your answer becomes the main flower in the garden.
3. **Paint the garden**: the whole sky and every flower change to your colour.
4. **Game: Grow your flower 🌱**: tap the seed, water it 3 times, pick its colour, and it blooms.
5. **What makes you smile?**: Lumi answers every choice kindly.
6. **Game: Catch the butterflies 🦋**: tap 5 butterflies; each one makes sparkles.
7. **Magical wish**: you get an animated gift (forever flower, bunny, rainbow castle, butterflies or a wishing star).
8. **Game: Build your dream garden 🌷**: pick flowers, colours and friends, then tap to place them. Start over any time.
9. **Surprise ending**: Lumi dances, flowers bloom everywhere, and your garden is shown. "Visit Lumi Again 💗" starts over without reloading.

Music (*Touch My Body* by Mariah Carey, through YouTube's player) is **off by default**. Tap 🔇 in the top-right to turn it on.

## Run it on your computer

You need [Node.js](https://nodejs.org) 18 or newer.

```bash
cd lumi-src
npm install
npm run dev
```

Then open the address it prints (usually http://localhost:5173). To open it on your phone on the same Wi-Fi, run `npm run dev -- --host` and use the "Network" address.

## Build for the web

```bash
npm run build
```

The finished site is in `dist/`. Copy everything inside it to any static host. In this repo it lives in the `lumi/` folder, so GitHub Pages serves it.

## Change the words

Everything Lumi says, every answer and every reaction is in `src/data/script.js`.

## Project layout

```
src/
  App.jsx               scene order and shared state (colour, favourite flower, your garden)
  data/script.js        all of Lumi's lines, questions, answers and garden palettes
  components/
    Lumi.jsx            Lumi herself: 9 expressions, blinking, waving, dancing
    Garden.jsx          sky, sun, clouds, hills, swaying flowers, butterflies
    Flower.jsx          rose, sunflower, tulip, cherry blossom, daisy
    Butterfly.jsx       flapping butterfly
    Dialog.jsx          typing speech bubble, answer buttons, buttons
    Reward.jsx          the five animated wish gifts
    MiniGarden.jsx      the dream-garden plot and its decorations
    Effects.jsx         confetti, sparkles, floating hearts
    Music.jsx           hidden YouTube player + music button (off by default)
  scenes/
    Welcome.jsx  Question.jsx  GrowGame.jsx  ButterflyGame.jsx  BuildGame.jsx  Finale.jsx
```

Built with React, Vite and Framer Motion. Everything is drawn in SVG; there are no image files.
