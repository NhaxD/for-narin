import { useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Talk, Btn } from '../components/Dialog.jsx'
import { Bloom } from '../components/Flower.jsx'
import { Confetti } from '../components/Effects.jsx'

const INK = '#6b4250'
const COLORS = [['#ff8fb8', 'Pink'], ['#b98cff', 'Purple'], ['#ffd84d', 'Yellow'], ['#7cc4ff', 'Blue'], ['#ff6f6f', 'Red']]
const LINES = {
  seed: [{ text: "Game time! 🌱 Look, a tiny magic seed! Can you tap it to plant it?", face: 'excited' }],
  water: [{ text: "Yay, it's planted! Now it's thirsty. Tap the watering can to give it water! 💧", face: 'happy' }],
  water2: [{ text: "Look, it's growing! A little more water, please! 💧", face: 'surprised' }],
  water3: [{ text: "You're doing amazing! ✨ One more splash!", face: 'laugh' }],
  color: [{ text: "There's a bud! 🌱 What color should your flower be?", face: 'thinking' }],
  bloom: [{ text: "WOWWW! You grew a flower! It's the most beautiful one in my garden! 🌸", face: 'excited' }],
}

export default function GrowGame({ fav, setFace, onGrown, next }) {
  const [stage, setStage] = useState('seed')
  const [water, setWater] = useState(0)
  const [pour, setPour] = useState(0)
  const [color, setColor] = useState(null)
  const [ready, setReady] = useState(false)
  const lines = useMemo(() => stage === 'water' ? (water === 0 ? LINES.water : water === 1 ? LINES.water2 : LINES.water3) : LINES[stage], [stage, water])
  const h = stage === 'seed' ? 0 : stage === 'water' ? 14 + water * 22 : 80
  const doWater = () => {
    if (stage !== 'water') return
    setPour(p => p + 1)
    setTimeout(() => { const w = water + 1; setWater(w); if (w >= 3) setStage('color') }, 650)
  }
  return (
    <>
      <div className="play grow">
        <svg viewBox="0 0 320 190" width="100%" height="100%" aria-label="Your flower pot">
          {/* pot */}
          <path d="M120 150 L200 150 L190 186 L130 186 Z" fill="#ff9e7a" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
          <rect x="112" y="140" width="96" height="16" rx="6" fill="#ffb596" stroke={INK} strokeWidth="3" />
          <ellipse cx="160" cy="142" rx="44" ry="6" fill="#8a5a3c" />
          {/* seed */}
          {stage === 'seed' && (
            <motion.g style={{ cursor: 'pointer' }} onClick={() => setStage('water')} animate={{ rotate: [-8, 8, -8], y: [0, -3, 0] }} transition={{ duration: 1, repeat: Infinity }}>
              <ellipse cx="160" cy="132" rx="9" ry="12" fill="#c98a4a" stroke={INK} strokeWidth="2.6" />
              <path d="M156 126 q3 -2 6 1" stroke="#fff" strokeWidth="2" fill="none" opacity=".7" />
              <circle cx="160" cy="132" r="30" fill="transparent" />
            </motion.g>
          )}
          {/* stem & leaves */}
          {stage !== 'seed' && (
            <motion.g initial={false} animate={{ scaleY: 1 }}>
              <motion.path d="M160 142 Q164 110 160 62" fill="none" stroke="#5fae5a" strokeWidth="6" strokeLinecap="round"
                initial={{ pathLength: 0 }} animate={{ pathLength: Math.min(1, h / 80) }} transition={{ type: 'spring', stiffness: 60, damping: 12 }} />
              {water >= 1 && <motion.ellipse cx="174" cy="118" rx="14" ry="6" fill="#8fd48a" stroke={INK} strokeWidth="2" transform="rotate(-25 174 118)" initial={{ scale: 0 }} animate={{ scale: 1 }} style={{ originX: 0, originY: .5 }} />}
              {water >= 2 && <motion.ellipse cx="146" cy="100" rx="14" ry="6" fill="#8fd48a" stroke={INK} strokeWidth="2" transform="rotate(25 146 100)" initial={{ scale: 0 }} animate={{ scale: 1 }} style={{ originX: 1, originY: .5 }} />}
              {(stage === 'color') && <motion.ellipse cx="160" cy="58" rx="9" ry="13" fill="#8fd48a" stroke={INK} strokeWidth="2.4" initial={{ scale: 0 }} animate={{ scale: 1 }} />}
              {stage === 'bloom' && (
                <motion.g initial={{ scale: 0, rotate: -120 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: 'spring', stiffness: 90, damping: 9 }} style={{ originX: .5, originY: .5 }}>
                  <g transform="translate(160 56)"><Bloom type={fav} color={color} r={34} /></g>
                </motion.g>
              )}
            </motion.g>
          )}
          {/* watering can */}
          {stage === 'water' && (
            <g>
              <motion.g style={{ cursor: 'pointer' }} onClick={doWater} key={pour} animate={pour ? { rotate: [0, -35, -35, 0] } : { y: [0, -4, 0] }}
                transition={pour ? { duration: .9 } : { duration: 1.2, repeat: Infinity }} >
                <g transform="translate(250 70)">
                  <rect x="-26" y="-18" width="44" height="40" rx="10" fill="#7cc4ff" stroke={INK} strokeWidth="3" />
                  <path d="M-26 -6 L-56 -26 L-60 -20 L-30 6 Z" fill="#7cc4ff" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
                  <path d="M18 -12 Q36 0 18 14" fill="none" stroke={INK} strokeWidth="4" />
                  <circle cx="-4" cy="2" r="6" fill="#fff" opacity=".6" />
                  <rect x="-60" y="-40" width="110" height="90" fill="transparent" />
                </g>
              </motion.g>
              <AnimatePresence>{pour > 0 && [0, 1, 2, 3, 4].map(i => (
                <motion.ellipse key={pour + '-' + i} cx={196 - i * 5} cy="60" rx="3" ry="5" fill="#7cc4ff" initial={{ y: 0, opacity: 0 }} animate={{ y: 70, opacity: [0, 1, 0] }}
                  transition={{ duration: .6, delay: .25 + i * .07 }} />
              ))}</AnimatePresence>
              <text x="250" y="132" textAnchor="middle" className="svgtip">tap me! 💧 {water}/3</text>
            </g>
          )}
          {stage === 'seed' && <text x="160" y="104" textAnchor="middle" className="svgtip">tap the seed!</text>}
        </svg>
      </div>
      {stage === 'bloom' && <Confetti burst={1} count={50} />}
      <Talk lines={lines} onLine={l => setFace(l.face)} onDone={() => stage === 'bloom' && setReady(true)} />
      {stage === 'color' && (
        <div className="swatches" role="group" aria-label="Pick a color">
          {COLORS.map(([c, n]) => (
            <motion.button key={c} aria-label={n} style={{ background: c }} whileTap={{ scale: .85 }} whileHover={{ scale: 1.1 }}
              onClick={() => { setColor(c); setStage('bloom'); onGrown(c) }} />
          ))}
        </div>
      )}
      {stage === 'bloom' && ready && <Btn onClick={next}>Next adventure ➜</Btn>}
    </>
  )
}
