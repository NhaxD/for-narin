import { motion } from 'framer-motion'

const INK = '#6b4250'

// A butterfly centred on (0,0); its wings flap forever.
export function ButterflyShape({ color = '#c79bff', color2 = '#ffd84d', s = 1, speed = 0.28 }) {
  return (
    <g transform={`scale(${s})`}>
      {[-1, 1].map(sd => (
        <motion.g key={sd} style={{ originX: sd < 0 ? 1 : 0, originY: 0.5 }} animate={{ scaleX: [1, 0.25, 1] }} transition={{ duration: speed, repeat: Infinity, ease: 'easeInOut' }}>
          <path d={`M0 -2 C${sd * 6} -16 ${sd * 22} -18 ${sd * 20} -4 C${sd * 19} 2 ${sd * 8} 2 0 0 Z`} fill={color} stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
          <path d={`M0 1 C${sd * 6} 2 ${sd * 16} 6 ${sd * 13} 13 C${sd * 9} 17 ${sd * 3} 10 0 2 Z`} fill={color2} stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
          <circle cx={sd * 12} cy="-8" r="2.4" fill="#fff" opacity=".85" />
        </motion.g>
      ))}
      <ellipse rx="2.4" ry="9" cy="2" fill={INK} />
      <path d="M-1 -6 Q-4 -13 -7 -14 M1 -6 Q4 -13 7 -14" fill="none" stroke={INK} strokeWidth="1.3" strokeLinecap="round" />
    </g>
  )
}

export function ButterflyIcon({ size = 34, color, color2 }) {
  return <svg viewBox="-24 -20 48 40" width={size} height={size} aria-hidden="true"><ButterflyShape color={color} color2={color2} /></svg>
}
