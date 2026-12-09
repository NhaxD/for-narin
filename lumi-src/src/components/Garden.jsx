import { useMemo } from 'react'
import { motion } from 'framer-motion'
import Flower from './Flower.jsx'
import { ButterflyShape } from './Butterfly.jsx'
import { PALETTES } from '../data/script.js'

const TYPES = ['tulip', 'daisy', 'blossom', 'rose', 'sunflower']
function seeded(n) { let s = n; return () => (s = (s * 16807) % 2147483647) / 2147483647 }

function Cloud({ y, s, dur, delay }) {
  return (
    <motion.g initial={{ x: -140 }} animate={{ x: 540 }} transition={{ duration: dur, repeat: Infinity, ease: 'linear', delay }}>
      <g transform={`translate(0 ${y}) scale(${s})`} opacity=".95">
        <circle cx="-26" cy="4" r="20" fill="#fff" /><circle cx="0" cy="-8" r="26" fill="#fff" /><circle cx="28" cy="4" r="20" fill="#fff" />
        <rect x="-46" y="2" width="92" height="22" rx="11" fill="#fff" />
        <path d="M-14 6 q4 4 8 0 M6 6 q4 4 8 0" fill="none" stroke="#6b4250" strokeWidth="2" strokeLinecap="round" />
        <ellipse cx="-20" cy="13" rx="5" ry="2.6" fill="#ffb3c8" /><ellipse cx="20" cy="13" rx="5" ry="2.6" fill="#ffb3c8" />
      </g>
    </motion.g>
  )
}

const FLIGHTS = [
  { x: [40, 140, 260, 360, 240, 90, 40], y: [300, 240, 300, 220, 160, 210, 300], c: ['#c79bff', '#ffd84d'], d: 16 },
  { x: [350, 250, 120, 30, 150, 300, 350], y: [420, 360, 410, 330, 280, 340, 420], c: ['#7cc4ff', '#ffb6cf'], d: 19 },
  { x: [200, 320, 380, 220, 60, 120, 200], y: [200, 150, 260, 330, 250, 170, 200], c: ['#ff8fb8', '#fff3a8'], d: 22 },
]

export default function Garden({ palette = 'pink', fav = 'tulip', bloomAll = false, extraButterflies = false }) {
  const P = PALETTES[palette]
  const flowers = useMemo(() => {
    const r = seeded(7), out = []
    for (let i = 0; i < 9; i++) out.push({ x: 20 + i * 45 + r() * 20, y: 585 + r() * 12, h: 28 + r() * 14, rr: 8, t: r() < .45 ? fav : TYPES[Math.floor(r() * 5)], c: Math.floor(r() * 6), d: r() * 1.2 })
    for (let i = 0; i < 8; i++) out.push({ x: 15 + i * 54 + r() * 16, y: 700 + r() * 40, h: 46 + r() * 20, rr: 13, t: r() < .5 ? fav : TYPES[Math.floor(r() * 5)], c: Math.floor(r() * 6), d: r() * 1.4 })
    return out
  }, [fav])
  const extra = useMemo(() => {
    const r = seeded(31), out = []
    for (let i = 0; i < 22; i++) out.push({ x: r() * 400, y: 620 + r() * 170, h: 30 + r() * 30, rr: 9 + r() * 6, t: TYPES[Math.floor(r() * 5)], c: Math.floor(r() * 6), d: .2 + r() * 2.2 })
    return out
  }, [])
  const col = i => P.petals[i % P.petals.length]
  return (
    <svg className="garden" viewBox="0 0 400 800" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <motion.stop offset="0" stopColor={P.sky[0]} animate={{ stopColor: P.sky[0] }} transition={{ duration: 1.2 }} />
          <motion.stop offset="1" stopColor={P.sky[1]} animate={{ stopColor: P.sky[1] }} transition={{ duration: 1.2 }} />
        </linearGradient>
        <radialGradient id="sunglow"><stop offset="0" stopColor="#fff6c8" stopOpacity=".9" /><stop offset="1" stopColor="#fff6c8" stopOpacity="0" /></radialGradient>
      </defs>
      <rect width="400" height="800" fill="url(#sky)" />
      {/* gentle sunlight */}
      <motion.circle cx="330" cy="110" r="120" fill="url(#sunglow)" animate={{ scale: [1, 1.08, 1] }} transition={{ duration: 4, repeat: Infinity }} style={{ originX: 0.5, originY: 0.5 }} />
      {[0, 1, 2].map(i => (
        <motion.polygon key={i} points={`${300 - i * 60},110 ${360 - i * 60},110 ${120 - i * 80},800 ${0 - i * 80},800`} fill="#fffbe6"
          animate={{ opacity: [0.06, 0.16, 0.06] }} transition={{ duration: 5 + i, repeat: Infinity, delay: i }} />
      ))}
      <g transform="translate(330 110)">
        <motion.g animate={{ rotate: 360 }} transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}>
          {Array.from({ length: 12 }, (_, i) => <rect key={i} x="-3" y="-58" width="6" height="16" rx="3" fill="#ffe27a" transform={`rotate(${i * 30})`} />)}
        </motion.g>
        <circle r="36" fill="#fff0a0" stroke="#ffd34d" strokeWidth="4" />
        <path d="M-12 -2 q4 -5 8 0 M4 -2 q4 -5 8 0 M-8 9 q8 8 16 0" fill="none" stroke="#c98a2a" strokeWidth="2.6" strokeLinecap="round" />
        <ellipse cx="-19" cy="8" rx="6" ry="3.4" fill="#ffb3a0" /><ellipse cx="19" cy="8" rx="6" ry="3.4" fill="#ffb3a0" />
      </g>
      <Cloud y={70} s={0.9} dur={60} delay={-20} />
      <Cloud y={170} s={0.7} dur={75} delay={-50} />
      <Cloud y={260} s={0.55} dur={90} delay={-10} />
      {Array.from({ length: 10 }, (_, i) => (
        <motion.path key={i} d="M0 -7 l1.8 5.2 5.2 1.8 -5.2 1.8 -1.8 5.2 -1.8 -5.2 -5.2 -1.8 5.2 -1.8z" fill="#fff"
          transform={`translate(${(i * 83) % 380 + 10} ${(i * 57) % 360 + 40})`}
          animate={{ opacity: [0, 1, 0], scale: [0.4, 1, 0.4] }} transition={{ duration: 2.4, delay: i * 0.37, repeat: Infinity }} style={{ originX: 0.5, originY: 0.5 }} />
      ))}
      {/* hills */}
      <motion.path d="M-20 600 Q90 540 200 575 T420 560 L420 800 L-20 800 Z" animate={{ fill: P.hill }} transition={{ duration: 1.2 }} opacity=".75" />
      <motion.path d="M-20 680 Q110 610 230 650 T420 640 L420 800 L-20 800 Z" animate={{ fill: P.hill }} transition={{ duration: 1.2 }} />
      <path d="M-20 680 Q110 610 230 650 T420 640" fill="none" stroke="#fff" strokeWidth="3" opacity=".5" />
      {flowers.map((f, i) => <Flower key={i + palette + fav} x={f.x} y={f.y} h={f.h} r={f.rr} type={f.t} color={col(f.c)} delay={f.d} />)}
      {bloomAll && extra.map((f, i) => <Flower key={'e' + i} x={f.x} y={f.y} h={f.h} r={f.rr} type={f.t} color={col(f.c)} delay={f.d} />)}
      {/* butterflies */}
      {(extraButterflies ? [...FLIGHTS, ...FLIGHTS.map((f, i) => ({ ...f, d: f.d * .8, x: f.x.map(v => 400 - v), c: [f.c[1], f.c[0]] }))] : FLIGHTS).map((f, i) => (
        <motion.g key={i} animate={{ x: f.x, y: f.y }} transition={{ duration: f.d, repeat: Infinity, ease: 'easeInOut' }}>
          <ButterflyShape color={f.c[0]} color2={f.c[1]} s={0.8} />
        </motion.g>
      ))}
    </svg>
  )
}
