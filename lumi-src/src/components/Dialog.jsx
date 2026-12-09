import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

// Lumi's speech bubble: types the text out letter by letter. Tapping finishes the line,
// tapping again goes to the next line. When the last line is shown, `onDone` fires once.
export function Talk({ lines, onLine, onDone, auto = false }) {
  const [i, setI] = useState(0)
  const [n, setN] = useState(0)
  const done = useRef(false)
  const line = lines[Math.min(i, lines.length - 1)]
  const full = n >= line.text.length
  useEffect(() => { setI(0); setN(0); done.current = false }, [lines])
  useEffect(() => { onLine && onLine(line, i) }, [i, lines]) // eslint-disable-line
  useEffect(() => {
    if (full) {
      if (i === lines.length - 1 && !done.current) { done.current = true; onDone && onDone() }
      if (auto && i < lines.length - 1) { const t = setTimeout(() => { setI(i + 1); setN(0) }, 1400); return () => clearTimeout(t) }
      return
    }
    const t = setTimeout(() => setN(v => v + 1), 26)
    return () => clearTimeout(t)
  }, [n, full, i, lines, auto]) // eslint-disable-line
  const tap = () => { if (!full) setN(line.text.length); else if (i < lines.length - 1) { setI(i + 1); setN(0) } }
  const more = full && i < lines.length - 1
  return (
    <motion.button className="bubble" onClick={tap} layout aria-live="polite"
      initial={{ opacity: 0, y: 10, scale: .96 }} animate={{ opacity: 1, y: 0, scale: 1 }}>
      <span className="who">Lumi</span>
      <span className="say">{line.text.slice(0, n)}<span className="ghost">{line.text.slice(n)}</span></span>
      <AnimatePresence>{more && <motion.span className="next" initial={{ opacity: 0 }} animate={{ opacity: 1, y: [0, 4, 0] }} transition={{ y: { repeat: Infinity, duration: .8 } }}>tap ▸</motion.span>}</AnimatePresence>
    </motion.button>
  )
}

// A column of big friendly answer buttons.
export function Choices({ options, onPick, cols = 1 }) {
  return (
    <div className={'choices' + (cols > 1 ? ' grid' : '')}>
      {options.map((o, k) => (
        <motion.button key={o.id} className="choice" onClick={() => onPick(o)}
          initial={{ opacity: 0, y: 14, scale: .9 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ delay: .08 * k, type: 'spring', stiffness: 260, damping: 18 }}
          whileHover={{ scale: 1.04, rotate: -1 }} whileTap={{ scale: .94 }}>
          {o.icon}{o.label}
        </motion.button>
      ))}
    </div>
  )
}

export function Btn({ children, onClick, ghost }) {
  return (
    <motion.button className={'btn' + (ghost ? ' ghost' : '')} onClick={onClick} initial={{ opacity: 0, scale: .8 }} animate={{ opacity: 1, scale: 1 }}
      whileHover={{ scale: 1.05 }} whileTap={{ scale: .93 }}>{children}</motion.button>
  )
}
