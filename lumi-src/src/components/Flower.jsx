import { motion } from 'framer-motion'

const INK = '#6b4250'
const deg = a => a * Math.PI / 180

// Just the flower head, centred on (0,0), about `r` wide.
export function Bloom({ type = 'tulip', color = '#ff8fb8', r = 14 }) {
  const sw = Math.max(1.2, r * 0.09)
  switch (type) {
    case 'rose':
      return (
        <g>
          <circle r={r} fill={color} stroke={INK} strokeWidth={sw} />
          <path d={`M${-r * .55} ${r * .1} Q${-r * .4} ${-r * .7} ${r * .2} ${-r * .55} Q${r * .75} ${-r * .3} ${r * .45} ${r * .3} Q${r * .1} ${r * .6} ${-r * .25} ${r * .25} Q${-r * .35} ${-r * .2} ${r * .1} ${-r * .2}`}
            fill="none" stroke={INK} strokeWidth={sw * .8} strokeLinecap="round" opacity=".55" />
        </g>
      )
    case 'sunflower':
      return (
        <g>
          {Array.from({ length: 12 }, (_, i) => (
            <ellipse key={i} cx={Math.cos(deg(i * 30)) * r * .72} cy={Math.sin(deg(i * 30)) * r * .72} rx={r * .38} ry={r * .2}
              transform={`rotate(${i * 30} ${Math.cos(deg(i * 30)) * r * .72} ${Math.sin(deg(i * 30)) * r * .72})`} fill={color} stroke={INK} strokeWidth={sw * .7} />
          ))}
          <circle r={r * .48} fill="#8a5a3c" stroke={INK} strokeWidth={sw} />
          {[[-.15, -.1], [.12, -.18], [.05, .14], [-.18, .15], [.2, .08]].map(([a, b], i) => <circle key={i} cx={a * r} cy={b * r} r={r * .05} fill="#5b3b2b" />)}
        </g>
      )
    case 'blossom':
      return (
        <g>
          {[0, 72, 144, 216, 288].map(a => (
            <circle key={a} cx={Math.cos(deg(a - 90)) * r * .55} cy={Math.sin(deg(a - 90)) * r * .55} r={r * .48} fill={color} stroke={INK} strokeWidth={sw * .8} />
          ))}
          <circle r={r * .3} fill="#fff4f8" stroke={INK} strokeWidth={sw * .7} />
          <circle r={r * .12} fill="#ff6f9f" />
        </g>
      )
    case 'daisy':
      return (
        <g>
          {Array.from({ length: 10 }, (_, i) => (
            <ellipse key={i} cx={Math.cos(deg(i * 36)) * r * .6} cy={Math.sin(deg(i * 36)) * r * .6} rx={r * .42} ry={r * .18}
              transform={`rotate(${i * 36} ${Math.cos(deg(i * 36)) * r * .6} ${Math.sin(deg(i * 36)) * r * .6})`} fill={color} stroke={INK} strokeWidth={sw * .7} />
          ))}
          <circle r={r * .34} fill="#ffd84d" stroke={INK} strokeWidth={sw} />
        </g>
      )
    default: // tulip
      return (
        <path d={`M${-r * .8} ${-r * .5} L${-r * .4} ${-r * .05} L0 ${-r * .7} L${r * .4} ${-r * .05} L${r * .8} ${-r * .5} Q${r * .9} ${r * .8} 0 ${r * .85} Q${-r * .9} ${r * .8} ${-r * .8} ${-r * .5} Z`}
          fill={color} stroke={INK} strokeWidth={sw} strokeLinejoin="round" />
      )
  }
}

// A whole flower standing on the ground at (x, y), gently swaying.
export default function Flower({ x = 0, y = 0, type, color, h = 60, r = 14, sway = true, delay = 0, grow = true }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <motion.g style={{ originX: 0.5, originY: 1 }}
        initial={grow ? { scale: 0 } : false}
        animate={sway ? { scale: 1, rotate: [-4, 4, -4] } : { scale: 1 }}
        transition={{ scale: { type: 'spring', stiffness: 120, damping: 10, delay }, rotate: { duration: 3 + (delay % 1.5), repeat: Infinity, ease: 'easeInOut', delay } }}>
        <path d={`M0 0 Q${h * .08} ${-h * .5} 0 ${-h}`} fill="none" stroke="#5fae5a" strokeWidth={Math.max(2, r * .2)} strokeLinecap="round" />
        <ellipse cx={h * .12} cy={-h * .42} rx={r * .55} ry={r * .25} fill="#8fd48a" stroke={INK} strokeWidth="1.2" transform={`rotate(-30 ${h * .12} ${-h * .42})`} />
        <g transform={`translate(0 ${-h})`}><Bloom type={type} color={color} r={r} /></g>
      </motion.g>
    </g>
  )
}

// Small standalone icon for buttons.
export function FlowerIcon({ type, color, size = 34 }) {
  return (
    <svg viewBox="-20 -20 40 40" width={size} height={size} aria-hidden="true"><Bloom type={type} color={color} r={14} /></svg>
  )
}
