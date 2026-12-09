import { useMemo } from 'react'
import { motion } from 'framer-motion'

const COLORS = ['#ff6f9f', '#ffd84d', '#7cc4ff', '#b98cff', '#8fd48a', '#ffb347']

// Confetti that bursts from the middle and floats down. Change `burst` to fire again.
export function Confetti({ burst = 0, count = 70 }) {
  const bits = useMemo(() => Array.from({ length: count }, (_, i) => ({
    x: (Math.random() - .5) * 120, y: -30 - Math.random() * 40, r: Math.random() * 720 - 360,
    c: COLORS[i % COLORS.length], d: Math.random() * .3, w: 6 + Math.random() * 6, round: Math.random() < .3,
  })), [burst, count]) // eslint-disable-line
  return (
    <div className="confetti" aria-hidden="true">
      {bits.map((b, i) => (
        <motion.i key={burst + '-' + i} style={{ background: b.c, width: b.w, height: b.round ? b.w : b.w * .6, borderRadius: b.round ? '50%' : 2 }}
          initial={{ x: '50vw', y: '45vh', opacity: 1, rotate: 0 }}
          animate={{ x: [`50vw`, `calc(50vw + ${b.x}vw)`], y: ['45vh', `${45 + b.y}vh`, '110vh'], rotate: b.r, opacity: [1, 1, .9] }}
          transition={{ duration: 3.2 + Math.random(), delay: b.d, ease: ['easeOut', 'easeIn'], times: [0, .3, 1] }} />
      ))}
    </div>
  )
}

// Little sparkle burst at a point (in px, relative to the parent).
export function Sparkles({ x, y, color = '#ffd84d' }) {
  return (
    <div className="spark" style={{ left: x, top: y }} aria-hidden="true">
      {Array.from({ length: 8 }, (_, i) => {
        const a = i * Math.PI / 4
        return (
          <motion.svg key={i} viewBox="-8 -8 16 16" width="16" height="16" initial={{ x: -8, y: -8, scale: 0, opacity: 1 }}
            animate={{ x: Math.cos(a) * 46 - 8, y: Math.sin(a) * 46 - 8, scale: [0, 1.3, 0], opacity: [1, 1, 0] }} transition={{ duration: .75 }}>
            <path d="M0 -7 l1.8 5.2 5.2 1.8 -5.2 1.8 -1.8 5.2 -1.8 -5.2 -5.2 -1.8 5.2 -1.8z" fill={i % 2 ? color : '#fff'} stroke="#ffb703" strokeWidth=".6" />
          </motion.svg>
        )
      })}
    </div>
  )
}

// Floating hearts that drift up across the screen.
export function HeartRain({ count = 14 }) {
  const hs = useMemo(() => Array.from({ length: count }, () => ({ x: Math.random() * 100, d: Math.random() * 4, s: 14 + Math.random() * 18, t: 5 + Math.random() * 4 })), [count])
  return (
    <div className="hearts" aria-hidden="true">
      {hs.map((h, i) => (
        <motion.span key={i} style={{ left: h.x + 'vw', fontSize: h.s }} initial={{ y: '105vh', opacity: 0 }}
          animate={{ y: '-10vh', opacity: [0, 1, 1, 0], x: [0, 12, -12, 0] }} transition={{ duration: h.t, delay: h.d, repeat: Infinity, ease: 'linear' }}>💗</motion.span>
      ))}
    </div>
  )
}
