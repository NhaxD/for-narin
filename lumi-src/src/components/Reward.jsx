import { motion } from 'framer-motion'
import { Bloom } from './Flower.jsx'
import { ButterflyShape } from './Butterfly.jsx'

const INK = '#6b4250'

function ForeverFlower() {
  return (
    <g>
      <motion.circle r="70" fill="#ffe1ee" animate={{ scale: [1, 1.15, 1], opacity: [.6, 1, .6] }} transition={{ duration: 1.6, repeat: Infinity }} />
      <path d="M0 40 Q6 70 0 100" stroke="#5fae5a" strokeWidth="6" fill="none" strokeLinecap="round" />
      <motion.g initial={{ scale: 0, rotate: -90 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: 'spring', stiffness: 90, damping: 8 }}>
        <motion.g animate={{ rotate: 360 }} transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}><Bloom type="blossom" color="#ff8fb8" r={46} /></motion.g>
      </motion.g>
    </g>
  )
}
function Bunny() {
  return (
    <motion.g animate={{ y: [0, -40, 0] }} transition={{ duration: .7, repeat: Infinity, ease: 'easeOut' }}>
      <ellipse cx="0" cy="60" rx="40" ry="34" fill="#fff" stroke={INK} strokeWidth="4" />
      {[-1, 1].map(s => <g key={s}><ellipse cx={s * 16} cy="-30" rx="11" ry="34" fill="#fff" stroke={INK} strokeWidth="4" transform={`rotate(${s * 12} ${s * 16} -30)`} /><ellipse cx={s * 16} cy="-28" rx="5" ry="22" fill="#ffc2d6" transform={`rotate(${s * 12} ${s * 16} -28)`} /></g>)}
      <circle cx="0" cy="14" r="36" fill="#fff" stroke={INK} strokeWidth="4" />
      <circle cx="-13" cy="10" r="5" fill="#3d2630" /><circle cx="13" cy="10" r="5" fill="#3d2630" />
      <circle cx="-14.5" cy="8.5" r="1.6" fill="#fff" /><circle cx="11.5" cy="8.5" r="1.6" fill="#fff" />
      <ellipse cx="-22" cy="22" rx="7" ry="4" fill="#ffb3c8" /><ellipse cx="22" cy="22" rx="7" ry="4" fill="#ffb3c8" />
      <path d="M-5 22 q5 5 10 0" fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <circle cx="-10" cy="-18" r="5" fill="#ff8fb8" /><circle cx="-2" cy="-22" r="5" fill="#ff8fb8" /><circle cx="-6" cy="-20" r="2.6" fill="#ffd84d" />
    </motion.g>
  )
}
function Castle() {
  const bands = ['#ff6f9f', '#ffb347', '#ffd84d', '#8fd48a', '#7cc4ff', '#b98cff']
  return (
    <g>
      {bands.map((c, i) => (
        <motion.path key={c} d={`M${-110 + i * 8} 60 A${110 - i * 8} ${110 - i * 8} 0 0 1 ${110 - i * 8} 60`} fill="none" stroke={c} strokeWidth="9"
          initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.2, delay: i * .12 }} />
      ))}
      <motion.g initial={{ y: 80, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ type: 'spring', delay: .4 }}>
        <rect x="-50" y="0" width="100" height="70" rx="6" fill="#ffd6e7" stroke={INK} strokeWidth="4" />
        {[-50, 30].map(x => <g key={x}><rect x={x - 6} y="-34" width="32" height="104" rx="5" fill="#e9d8ff" stroke={INK} strokeWidth="4" /><path d={`M${x - 10} -34 L${x + 10} -64 L${x + 30} -34 Z`} fill="#ff8fb8" stroke={INK} strokeWidth="4" strokeLinejoin="round" /></g>)}
        <path d="M-14 70 v-26 a14 14 0 0 1 28 0 v26" fill="#fff4b0" stroke={INK} strokeWidth="4" />
        <path d="M-16 -2 L0 -30 L16 -2 Z" fill="#ffd84d" stroke={INK} strokeWidth="4" strokeLinejoin="round" />
        <motion.path d="M0 -30 v-22 l16 6 -16 6" fill="#ff6f9f" stroke={INK} strokeWidth="3" animate={{ skewY: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 1 }} />
      </motion.g>
    </g>
  )
}
function Butterflies() {
  const cs = [['#c79bff', '#ffd84d'], ['#7cc4ff', '#ffb6cf'], ['#ff8fb8', '#fff3a8'], ['#8fd48a', '#ffd84d'], ['#ffb347', '#c79bff'], ['#ff6f9f', '#a9d8ff']]
  return (
    <g>
      {cs.map((c, i) => {
        const a = i / cs.length * Math.PI * 2
        return (
          <motion.g key={i} initial={{ x: 0, y: 0, scale: 0 }} animate={{ x: [0, Math.cos(a) * 90, Math.cos(a + 1) * 80], y: [0, Math.sin(a) * 70, Math.sin(a + 1) * 60], scale: [0, 1.6, 1.6] }}
            transition={{ duration: 2.4, repeat: Infinity, repeatType: 'mirror', delay: i * .1 }}>
            <ButterflyShape color={c[0]} color2={c[1]} s={1} />
          </motion.g>
        )
      })}
    </g>
  )
}
function Star() {
  return (
    <g>
      {Array.from({ length: 10 }, (_, i) => (
        <motion.circle key={i} r="4" fill="#fff6a8" animate={{ x: Math.cos(i * .628) * 90, y: Math.sin(i * .628) * 90, opacity: [1, 0] }} transition={{ duration: 1.4, repeat: Infinity, delay: i * .1 }} />
      ))}
      <motion.g animate={{ rotate: [0, 10, -10, 0], scale: [1, 1.1, 1] }} transition={{ duration: 1.6, repeat: Infinity }}>
        <path d="M0 -70 L20 -22 L72 -20 L32 12 L46 64 L0 34 L-46 64 L-32 12 L-72 -20 L-20 -22 Z" fill="#ffe066" stroke={INK} strokeWidth="5" strokeLinejoin="round" />
        <path d="M-14 0 q4 -5 8 0 M6 0 q4 -5 8 0 M-8 14 q8 8 16 0" fill="none" stroke={INK} strokeWidth="3.4" strokeLinecap="round" />
        <ellipse cx="-24" cy="12" rx="7" ry="4" fill="#ffb3a0" /><ellipse cx="24" cy="12" rx="7" ry="4" fill="#ffb3a0" />
      </motion.g>
    </g>
  )
}

const ART = { forever: ForeverFlower, bunny: Bunny, castle: Castle, butterflies: Butterflies, star: Star }

export default function Reward({ id }) {
  const Art = ART[id] || Star
  return (
    <motion.div className="reward" initial={{ scale: .3, opacity: 0, rotate: -8 }} animate={{ scale: 1, opacity: 1, rotate: 0 }} transition={{ type: 'spring', stiffness: 160, damping: 12 }}>
      <svg viewBox="-130 -110 260 220" width="100%" height="100%" aria-label="Your magical gift"><Art /></svg>
    </motion.div>
  )
}
