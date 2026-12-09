// Everything Lumi says lives here, so it's easy to change the words without touching the code.

export const PALETTES = {
  pink:    { name: 'Pink',     petals: ['#ff8fb8', '#ffb6cf', '#ff6f9f'], sky: ['#ffd6e8', '#fff1f7'], hill: '#c9ecb8' },
  purple:  { name: 'Purple',   petals: ['#b98cff', '#d6b8ff', '#9b6bff'], sky: ['#e6d8ff', '#f8f1ff'], hill: '#c4e8bd' },
  yellow:  { name: 'Yellow',   petals: ['#ffd84d', '#ffe58a', '#ffb703'], sky: ['#fff0c4', '#fffaf0'], hill: '#cdeeb0' },
  blue:    { name: 'Blue',     petals: ['#7cc4ff', '#a9d8ff', '#4ea8ff'], sky: ['#d6ecff', '#f2f9ff'], hill: '#bfe9c0' },
  rainbow: { name: 'Rainbow!', petals: ['#ff6f9f', '#ffb347', '#ffd84d', '#8fd48a', '#7cc4ff', '#b98cff'], sky: ['#ffe0f0', '#eef6ff'], hill: '#c9ecb8' },
}

export const WELCOME = [
  { text: 'Hi, little sunshine! 🌸', face: 'wave' },
  { text: "I'm Lumi! I've been waiting for a special friend to visit my garden!", face: 'excited' },
  { text: 'Would you like to explore my magical flower garden with me?', face: 'happy' },
]

export const WELCOME_CHOICES = [
  { id: 'go', label: "Yes! Let's go! 🌷", reply: [{ text: "Yaaay! Hold my hand, let's go! 🌷", face: 'excited' }] },
  { id: 'secret', label: 'Tell me a little secret first! 💗', reply: [
    { text: 'Okay… come closer… 🤫', face: 'shy' },
    { text: "You're my favourite visitor EVER. Shhh, don't tell the bunnies! 💗", face: 'kiss' },
    { text: "Now let's go explore! 🌷", face: 'excited' },
  ] },
]

export const QUESTIONS = {
  flower: {
    ask: { text: 'If you could have a magical flower garden, which flowers would you grow?', face: 'thinking' },
    options: [
      { id: 'rose', label: '🌹 Roses', reply: 'Roses! So soft and so lovely, just like your heart! 🌹', face: 'kiss' },
      { id: 'sunflower', label: '🌻 Sunflowers', reply: "Wowww! Sunflowers! They're so sunny and happy, just like you!", face: 'laugh' },
      { id: 'tulip', label: '🌷 Tulips', reply: 'Tulips! They look like tiny teacups for fairies! 🌷', face: 'excited' },
      { id: 'blossom', label: '🌸 Cherry blossoms', reply: 'Cherry blossoms! They make the whole sky go pink and dreamy! 🌸', face: 'surprised' },
      { id: 'daisy', label: '🌼 Daisies', reply: "Daisies! Simple, sweet and always smiling. Great pick! 🌼", face: 'happy' },
    ],
  },
  color: {
    ask: { text: 'If you could paint the whole garden, what color would you choose? 🎨', face: 'thinking' },
    options: [
      { id: 'pink', label: '💗 Pink', reply: 'Pink everywhere! My garden is blushing! 💗', face: 'shy' },
      { id: 'purple', label: '💜 Purple', reply: 'Ooooh, purple! Now it feels like a fairy kingdom! 💜', face: 'surprised' },
      { id: 'yellow', label: '💛 Yellow', reply: "Yellow! It's like the sun came down to play! 💛", face: 'laugh' },
      { id: 'blue', label: '💙 Blue', reply: 'Blue! So calm and dreamy, like a sky full of flowers! 💙', face: 'happy' },
      { id: 'rainbow', label: '🌈 Rainbow!', reply: 'RAINBOW!! Every color at once! You think big, I love it! 🌈', face: 'excited' },
    ],
  },
  smile: {
    ask: { text: 'What makes you smile the most? 😊', face: 'thinking' },
    options: [
      { id: 'friends', label: '🤸 Playing with friends', reply: 'Playing with friends is the best! And now you have one more friend: me! 🤸', face: 'laugh' },
      { id: 'snacks', label: '🍓 Eating yummy snacks', reply: 'Yum yum! Strawberries, cookies, bubble tea… now I\'m hungry too! 🍓', face: 'laugh' },
      { id: 'flowers', label: '🌸 Seeing beautiful flowers', reply: "Me too!! That's why I live in a garden! We're the same! 🌸", face: 'excited' },
      { id: 'hugs', label: '🤗 Hugging someone I love', reply: 'Awww, hugs are magic! Here is a big one from me! 🤗', face: 'kiss' },
      { id: 'animals', label: '🐰 Watching cute animals', reply: 'Cute animals make everything better! My bunny friends say hi! 🐰', face: 'happy' },
    ],
  },
  wish: {
    ask: { text: 'If I could give you one magical gift, what would you choose? ✨', face: 'thinking' },
    options: [
      { id: 'forever', label: '🌺 A flower that never stops blooming', reply: 'Here it is! It will bloom for you forever and ever! 🌺', face: 'excited' },
      { id: 'bunny', label: '🐰 A tiny magical bunny', reply: 'Meet your tiny magical bunny! It does happy hops! 🐰', face: 'laugh' },
      { id: 'castle', label: '🏰 A rainbow castle', reply: 'Ta-daaa! A rainbow castle just for you, princess! 🏰', face: 'surprised' },
      { id: 'butterflies', label: '🦋 A garden full of butterflies', reply: 'Look up! A whole garden full of butterflies! 🦋', face: 'excited' },
      { id: 'star', label: '⭐ A star that grants happy wishes', reply: 'Your very own wishing star! Make a happy wish! ⭐', face: 'kiss' },
    ],
  },
}

export const CHEERS = [
  "You're doing amazing! ✨",
  'Your garden is becoming so beautiful! 🌷',
  "Can I tell you a little secret? You're special! 💗",
  'I love exploring with you! 🦋',
  'You made my little garden brighter today! ☀️',
]

export const FINALE = [
  { text: 'Guess what? I have a little surprise for you! 🎁', face: 'excited' },
  { text: 'You made my garden bloom with happiness! 🌸', face: 'dance' },
  { text: 'Thank you for spending time with me, my little sunshine! 💗', face: 'kiss' },
  { text: 'Remember, just like flowers, you grow in your own beautiful way. Keep smiling! 🌸', face: 'wave' },
]
