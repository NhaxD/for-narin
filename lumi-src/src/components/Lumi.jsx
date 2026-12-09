import { motion, AnimatePresence } from 'framer-motion'

// Lumi is one SVG character. `face` picks her expression and body motion:
// happy · wave · laugh · surprised · thinking · excited · kiss · dance · shy
const INK = '#6b4250'
const HAIR = '#ffa9cc'
const HAIR_DARK = '#ff8dbb'
const SKIN = '#ffe8d8'
const DRESS = '#ffc6dd'

const LOOK = {
  happy:     { eyes: 'open',      mouth: 'smile', body: 'idle',  arms: 'down' },
  wave:      { eyes: 'open',      mouth: 'smile', body: 'idle',  arms: 'wave' },
  laugh:     { eyes: 'closed',    mouth: 'laugh', body: 'bounce', arms: 'down' },
  surprised: { eyes: 'surprised', mouth: 'o',     body: 'hop',   arms: 'up' },
  thinking:  { eyes: 'up',        mouth: 'small', body: 'tilt',  arms: 'chin' },
  excited:   { eyes: 'sparkle',   mouth: 'laugh', body: 'jump',  arms: 'up' },
  kiss:      { eyes: 'wink',      mouth: 'kiss',  body: 'idle',  arms: 'wave' },
  dance:     { eyes: 'closed',    mouth: 'laugh', body: 'dance', arms: 'dance' },
  shy:       { eyes: 'closed',    mouth: 'cat',   body: 'sway',  arms: 'shy' },
}

const BODY = {
  idle:   { animate: { y: [0, -4, 0] }, transition: { duration: 2.4, repeat: Infinity, ease: 'easeInOut' } },
  bounce: { animate: { y: [0, -9, 0] }, transition: { duration: 0.5, repeat: Infinity, ease: 'easeOut' } },
  hop:    { animate: { y: [0, -16, 0, -6, 0] }, transition: { duration: 0.9, ease: 'easeOut' } },
  tilt:   { animate: { rotate: [-4, -7, -4], y: 0 }, transition: { duration: 2.2, repeat: Infinity, ease: 'easeInOut' } },
  jump:   { animate: { y: [0, -22, 0] }, transition: { duration: 0.62, repeat: Infinity, ease: 'easeOut' } },
  dance:  { animate: { rotate: [-7, 7, -7], y: [0, -10, 0, -10, 0] }, transition: { duration: 1.1, repeat: Infinity, ease: 'easeInOut' } },
  sway:   { animate: { rotate: [-2.5, 2.5, -2.5], y: 0 }, transition: { duration: 2.2, repeat: Infinity, ease: 'easeInOut' } },
}

const ARMS = {
  down:  { l: { rotate: 14 }, r: { rotate: -14 } },
  wave:  { l: { rotate: 14 }, r: { rotate: [-150, -115, -150] }, rt: { duration: 0.6, repeat: Infinity } },
  up:    { l: { rotate: [150, 135, 150] }, r: { rotate: [-150, -135, -150] }, lt: { duration: 0.5, repeat: Infinity }, rt: { duration: 0.5, repeat: Infinity } },
  chin:  { l: { rotate: -20 }, r: { rotate: 158 } },
  dance: { l: { rotate: [30, 140, 30] }, r: { rotate: [-140, -30, -140] }, lt: { duration: 1.1, repeat: Infinity }, rt: { duration: 1.1, repeat: Infinity } },
  shy:   { l: { rotate: -32 }, r: { rotate: 32 } },
}

function Eye({ kind, side }) {
  const x = side < 0 ? 80 : 120, y = 104
  if (kind === 'closed' || (kind === 'wink' && side > 0))
    return <path d={`M${x - 8} ${y + 2} Q${x} ${y - 8} ${x + 8} ${y + 2}`} fill="none" stroke="#3d2630" strokeWidth="3.4" strokeLinecap="round" />
  const big = kind === 'surprised'
  const dx = kind === 'up' ? 2.5 : 0, dy = kind === 'up' ? -3 : 0
  return (
    <g>
      <ellipse cx={x + dx} cy={y + dy} rx={big ? 9 : 7.5} ry={big ? 10.5 : 9.5} fill="#3d2630" />
      <circle cx={x + dx - 2.6} cy={y + dy - 3.6} r={big ? 3.4 : 3} fill="#fff" />
      <circle cx={x + dx + 2.6} cy={y + dy + 3.2} r="1.5" fill="#fff" />
      {kind === 'sparkle' && <path d={`M${x + 3} ${y - 9} l1.6 3.4 3.4 1.6 -3.4 1.6 -1.6 3.4 -1.6 -3.4 -3.4 -1.6 3.4 -1.6z`} fill="#fff6a8" stroke="#ffcf3f" strokeWidth=".8" />}
    </g>
  )
}

function Mouth({ kind }) {
  const s = { fill: 'none', stroke: INK, strokeWidth: 3, strokeLinecap: 'round', strokeLinejoin: 'round' }
  switch (kind) {
    case 'laugh': return <g><path d="M88 123 Q100 142 112 123 Z" fill="#d94f6e" stroke={INK} strokeWidth="2.6" strokeLinejoin="round" /><path d="M94 132 Q100 128 106 132 Q100 138 94 132Z" fill="#ff9ab0" /></g>
    case 'o': return <ellipse cx="100" cy="128" rx="5.5" ry="7" fill="#d94f6e" stroke={INK} strokeWidth="2.4" />
    case 'small': return <path d="M95 128 Q100 126 105 127" {...s} />
    case 'kiss': return <path d="M98 121 q6 3 0 6 q6 3 0 6" {...s} />
    case 'cat': return <path d="M92 125 q4 5 8 0 q4 5 8 0" {...s} />
    default: return <path d="M91 124 Q100 134 109 124" {...s} />
  }
}

function FlowerClip({ x, y, c = '#ff6f9f' }) {
  return (
    <g>
      {[0, 72, 144, 216, 288].map(a => (
        <circle key={a} cx={x + Math.cos(a * Math.PI / 180) * 6} cy={y + Math.sin(a * Math.PI / 180) * 6} r="5" fill={c} stroke={INK} strokeWidth="1.4" />
      ))}
      <circle cx={x} cy={y} r="3.6" fill="#ffd84d" stroke={INK} strokeWidth="1.2" />
    </g>
  )
}

function Arm({ x, anim, t }) {
  return (
    <g transform={`translate(${x} 156)`}>
      <motion.g style={{ originX: 0.5, originY: 0.1 }} animate={anim} transition={t || { type: 'spring', stiffness: 140, damping: 12 }}>
        <rect x="-7.5" y="-6" width="15" height="44" rx="7.5" fill={DRESS} stroke={INK} strokeWidth="3" />
        <circle cx="0" cy="42" r="8.5" fill={SKIN} stroke={INK} strokeWidth="3" />
      </motion.g>
    </g>
  )
}

export default function Lumi({ face = 'happy', size = 260 }) {
  const look = LOOK[face] || LOOK.happy
  const body = BODY[look.body]
  const arms = ARMS[look.arms]
  const blinkable = ['open', 'sparkle', 'up'].includes(look.eyes)
  return (
    <div className="lumi" style={{ width: size * 200 / 280, height: size }}>
      <svg viewBox="0 0 200 280" width="100%" height="100%" role="img" aria-label={`Lumi looks ${face}`}>
        <ellipse cx="100" cy="266" rx="46" ry="8" fill="rgba(120,70,100,.14)" />
        <motion.g key={look.body} style={{ originX: 0.5, originY: 1 }} animate={body.animate} transition={body.transition}>
          {/* ponytails */}
          {[-1, 1].map(sd => (
            <motion.g key={sd} style={{ originX: sd < 0 ? 1 : 0, originY: 0 }} animate={{ rotate: [sd * 4, sd * -4, sd * 4] }} transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}>
              <path d={sd < 0 ? 'M52 78 C18 80 10 132 26 160 C34 140 44 120 58 100 Z' : 'M148 78 C182 80 190 132 174 160 C166 140 156 120 142 100 Z'} fill={HAIR} stroke={INK} strokeWidth="3" strokeLinejoin="round" />
            </motion.g>
          ))}
          {/* legs + shoes */}
          {[88, 112].map(lx => (
            <g key={lx}>
              <rect x={lx - 6} y="214" width="12" height="40" rx="6" fill={SKIN} stroke={INK} strokeWidth="3" />
              <ellipse cx={lx + (lx < 100 ? -3 : 3)} cy="256" rx="12" ry="7.5" fill="#ff7fab" stroke={INK} strokeWidth="3" />
              <circle cx={lx + (lx < 100 ? -3 : 3)} cy="252" r="2.2" fill="#fff" />
            </g>
          ))}
          {/* dress */}
          <path d="M78 146 L122 146 Q128 150 130 160 L146 222 Q100 236 54 222 L70 160 Q72 150 78 146 Z" fill={DRESS} stroke={INK} strokeWidth="3" strokeLinejoin="round" />
          <path d="M56 214 Q100 228 144 214" fill="none" stroke="#ff9cc2" strokeWidth="4" strokeDasharray="1 8" strokeLinecap="round" />
          {[[86, 182, '#ff8fb8'], [113, 196, '#fff'], [98, 210, '#ffd84d'], [120, 172, '#c79bff'], [76, 204, '#fff']].map(([fx, fy, c], i) => (
            <g key={i}>{[0, 72, 144, 216, 288].map(a => <circle key={a} cx={fx + Math.cos(a * Math.PI / 180) * 3.4} cy={fy + Math.sin(a * Math.PI / 180) * 3.4} r="2.8" fill={c} />)}<circle cx={fx} cy={fy} r="1.8" fill="#ffb703" /></g>
          ))}
          <path d="M84 146 Q100 160 116 146 Q108 154 100 154 Q92 154 84 146Z" fill="#fff" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
          <Arm x={76} anim={arms.l} t={arms.lt} />
          <Arm x={124} anim={arms.r} t={arms.rt} />
          {/* head */}
          <circle cx="100" cy="90" r="60" fill={HAIR} stroke={INK} strokeWidth="3" />
          <ellipse cx="100" cy="100" rx="51" ry="48" fill={SKIN} />
          <path d="M44 96 Q42 40 100 34 Q158 40 156 96 Q146 70 132 72 Q122 54 104 66 Q100 58 96 66 Q78 54 68 72 Q54 70 44 96 Z" fill={HAIR} stroke={INK} strokeWidth="3" strokeLinejoin="round" />
          <path d="M66 50 Q80 42 92 44" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity=".7" />
          <path d="M44 96 Q44 118 54 132" fill="none" stroke={HAIR_DARK} strokeWidth="6" strokeLinecap="round" />
          <path d="M156 96 Q156 118 146 132" fill="none" stroke={HAIR_DARK} strokeWidth="6" strokeLinecap="round" />
          <FlowerClip x={54} y={70} />
          <FlowerClip x={146} y={70} c="#c79bff" />
          {/* face */}
          <motion.g style={{ originY: 0.5 }} animate={blinkable ? { scaleY: [1, 1, 0.08, 1] } : { scaleY: 1 }} transition={blinkable ? { duration: 3.8, times: [0, 0.93, 0.965, 1], repeat: Infinity } : {}}>
            <Eye kind={look.eyes} side={-1} />
            <Eye kind={look.eyes} side={1} />
          </motion.g>
          <ellipse cx="70" cy="121" rx="10" ry="6" fill="#ff8fae" opacity={face === 'shy' ? 0.85 : 0.5} />
          <ellipse cx="130" cy="121" rx="10" ry="6" fill="#ff8fae" opacity={face === 'shy' ? 0.85 : 0.5} />
          <Mouth kind={look.mouth} />
        </motion.g>
        <AnimatePresence>
          {face === 'kiss' && (
            <motion.path key="kiss" d="M0 6 C-2 4 -12 -1 -10 -6 C-8 -11 -2 -10 0 -5 C2 -10 8 -11 10 -6 C12 -1 2 4 0 6Z" fill="#ff4f8b"
              initial={{ x: 128, y: 118, scale: 0, opacity: 0 }} animate={{ x: [128, 150, 168], y: [118, 84, 48], scale: [0, 1.4, 1.1], opacity: [0, 1, 0] }}
              transition={{ duration: 1.6, repeat: Infinity, repeatDelay: 0.4 }} />
          )}
          {face === 'thinking' && [0, 1, 2].map(i => (
            <motion.circle key={'t' + i} cx={156 + i * 10} cy={40 - i * 12} r={3 + i * 2} fill="#fff" stroke={INK} strokeWidth="2"
              initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 1, 0] }} transition={{ duration: 2, delay: i * 0.25, repeat: Infinity }} />
          ))}
          {face === 'excited' && [[30, 40], [172, 30], [180, 120], [20, 120]].map(([sx, sy], i) => (
            <motion.path key={'s' + i} d={`M${sx} ${sy - 8} l2.4 5.6 5.6 2.4 -5.6 2.4 -2.4 5.6 -2.4 -5.6 -5.6 -2.4 5.6 -2.4z`} fill="#ffe066"
              animate={{ scale: [0.4, 1.2, 0.4], opacity: [0.3, 1, 0.3] }} transition={{ duration: 0.9, delay: i * 0.2, repeat: Infinity }} style={{ originX: 0.5, originY: 0.5 }} />
          ))}
        </AnimatePresence>
      </svg>
    </div>
  )
}
