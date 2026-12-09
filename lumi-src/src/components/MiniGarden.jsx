import { motion, AnimatePresence } from 'framer-motion'
import Flower from './Flower.jsx'
import { ButterflyShape } from './Butterfly.jsx'

const INK = '#6b4250'

export function Deco({ kind, color = '#ff8fb8', s = 1 }) {
  switch (kind) {
    case 'mushroom': return (
      <g transform={`scale(${s})`}><rect x="-6" y="-14" width="12" height="16" rx="5" fill="#fff4e6" stroke={INK} strokeWidth="2" />
        <path d="M-16 -12 Q0 -34 16 -12 Z" fill={color} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
        <circle cx="-6" cy="-19" r="2.6" fill="#fff" /><circle cx="5" cy="-22" r="2" fill="#fff" /></g>)
    case 'star': return (
      <motion.g animate={{ rotate: [0, 15, -15, 0] }} transition={{ duration: 2, repeat: Infinity }}>
        <path transform={`scale(${s}) translate(0 -24)`} d="M0 -12 L3.5 -4 L12 -3.6 L5.5 2 L7.6 10.6 L0 6 L-7.6 10.6 L-5.5 2 L-12 -3.6 L-3.5 -4 Z" fill="#ffe066" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      </motion.g>)
    case 'rainbow': return (
      <g transform={`scale(${s})`}>{['#ff6f9f', '#ffd84d', '#8fd48a', '#7cc4ff'].map((c, i) => <path key={c} d={`M${-26 + i * 5} 0 A${26 - i * 5} ${26 - i * 5} 0 0 1 ${26 - i * 5} 0`} fill="none" stroke={c} strokeWidth="5" />)}</g>)
    case 'bunny': return (
      <motion.g animate={{ y: [0, -8, 0] }} transition={{ duration: .8, repeat: Infinity }}>
        <g transform={`scale(${s * .45}) translate(0 -40)`}>
          <ellipse cx="0" cy="30" rx="22" ry="18" fill="#fff" stroke={INK} strokeWidth="4" />
          <ellipse cx="-9" cy="-14" rx="6" ry="18" fill="#fff" stroke={INK} strokeWidth="4" /><ellipse cx="9" cy="-14" rx="6" ry="18" fill="#fff" stroke={INK} strokeWidth="4" />
          <circle cx="0" cy="6" r="18" fill="#fff" stroke={INK} strokeWidth="4" /><circle cx="-6" cy="4" r="2.6" fill="#3d2630" /><circle cx="6" cy="4" r="2.6" fill="#3d2630" />
          <ellipse cx="-11" cy="11" rx="4" ry="2.4" fill="#ffb3c8" /><ellipse cx="11" cy="11" rx="4" ry="2.4" fill="#ffb3c8" />
        </g>
      </motion.g>)
    case 'butterfly': return <motion.g animate={{ y: [-30, -38, -30] }} transition={{ duration: 1.6, repeat: Infinity }}><ButterflyShape color={color} color2="#ffd84d" s={s * .8} /></motion.g>
    default: return null
  }
}

// The little garden plot she builds. Tapping it calls onTap with the spot (in plot units).
export default function MiniGarden({ items, onTap, small }) {
  const tap = e => {
    if (!onTap) return
    const svg = e.currentTarget, pt = svg.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY
    const p = pt.matrixTransform(svg.getScreenCTM().inverse()); onTap(Math.max(14, Math.min(306, p.x)), Math.max(70, Math.min(176, p.y)))
  }
  return (
    <svg className={'plot' + (small ? ' small' : '')} viewBox="0 0 320 190" onPointerDown={tap} aria-label="Your dream garden">
      <defs><linearGradient id="plotsky" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#e9f6ff" /><stop offset="1" stopColor="#fff3f8" /></linearGradient></defs>
      <rect x="2" y="2" width="316" height="186" rx="22" fill="url(#plotsky)" stroke="#ffc2d6" strokeWidth="4" />
      <path d="M4 70 Q80 54 160 66 T316 62 L316 166 Q316 186 296 186 L24 186 Q4 186 4 166 Z" fill="#bfe9b0" />
      {[30, 90, 150, 210, 270].map(x => <path key={x} d={`M${x} 176 q3 -8 6 0 M${x + 20} 120 q3 -8 6 0`} stroke="#8fd48a" strokeWidth="2" fill="none" />)}
      <AnimatePresence>
        {[...items].sort((a, b) => a.y - b.y).map(it => (
          <motion.g key={it.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, scale: 0 }}>
            {it.kind === 'flower'
              ? <Flower x={it.x} y={it.y} type={it.type} color={it.color} h={34 + (it.y - 70) * .12} r={9 + (it.y - 70) * .035} delay={0} />
              : <g transform={`translate(${it.x} ${it.y})`}><motion.g initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 200, damping: 10 }}><Deco kind={it.kind} color={it.color} s={.9 + (it.y - 70) * .004} /></motion.g></g>}
          </motion.g>
        ))}
      </AnimatePresence>
      {!items.length && onTap && <text x="160" y="130" textAnchor="middle" className="svgtip">pick something below, then tap here!</text>}
    </svg>
  )
}
