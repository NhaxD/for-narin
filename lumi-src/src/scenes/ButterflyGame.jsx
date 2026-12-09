import { useEffect, useMemo, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { Talk, Btn } from '../components/Dialog.jsx'
import { ButterflyIcon } from '../components/Butterfly.jsx'
import { Sparkles, Confetti } from '../components/Effects.jsx'
import { CHEERS } from '../data/script.js'

const KINDS = [['#c79bff', '#ffd84d'], ['#7cc4ff', '#ffb6cf'], ['#ff8fb8', '#fff3a8'], ['#8fd48a', '#ffd84d'], ['#ffb347', '#c79bff']]
const GOAL = 5
const spot = () => ({ x: 8 + Math.random() * 78, y: 6 + Math.random() * 60 })
let uid = 0
const make = () => ({ id: ++uid, k: Math.floor(Math.random() * KINDS.length), ...spot() })

export default function ButterflyGame({ setFace, next }) {
  const [flies, setFlies] = useState(() => Array.from({ length: 4 }, make))
  const [got, setGot] = useState(0)
  const [sparks, setSparks] = useState([])
  const [ready, setReady] = useState(false)
  const box = useRef(null)
  useEffect(() => { // butterflies drift to a new spot every so often
    const t = setInterval(() => setFlies(f => f.map(b => (Math.random() < .7 ? { ...b, ...spot() } : b))), 1700)
    return () => clearInterval(t)
  }, [])
  const lines = useMemo(() => {
    if (got >= GOAL) return [{ text: 'You caught them ALL! 🦋 You have the gentlest hands in the whole garden!', face: 'dance' }]
    if (got === 0) return [{ text: 'Uh-oh, my butterflies are playing tag! 🦋 Can you catch 5 of them? Tap them gently!', face: 'excited' }]
    return [{ text: `${got} caught! ${CHEERS[(got - 1) % CHEERS.length]}`, face: got % 2 ? 'laugh' : 'happy' }]
  }, [got])
  const catchIt = (b, e) => {
    if (got >= GOAL) return
    const r = box.current.getBoundingClientRect()
    setSparks(s => [...s.slice(-5), { id: b.id, x: e.clientX - r.left, y: e.clientY - r.top, c: KINDS[b.k][0] }])
    setFlies(f => { const rest = f.filter(x => x.id !== b.id); return got + 1 < GOAL ? [...rest, make()] : rest })
    setGot(g => g + 1)
  }
  return (
    <>
      <div className="flyzone" ref={box}>
        {flies.map(b => (
          <motion.button key={b.id} className="fly" aria-label="Catch the butterfly" onPointerDown={e => catchIt(b, e)}
            initial={{ left: `${b.x}%`, top: `${b.y}%`, scale: 0 }} animate={{ left: `${b.x}%`, top: `${b.y}%`, scale: 1, rotate: [-10, 10, -10] }}
            transition={{ left: { duration: 1.7, ease: 'easeInOut' }, top: { duration: 1.7, ease: 'easeInOut' }, rotate: { duration: 1.2, repeat: Infinity }, scale: { type: 'spring' } }}>
            <ButterflyIcon size={62} color={KINDS[b.k][0]} color2={KINDS[b.k][1]} />
          </motion.button>
        ))}
        {sparks.map(s => <Sparkles key={s.id} x={s.x} y={s.y} color={s.c} />)}
      </div>
      <div className="count" aria-live="polite">{Array.from({ length: GOAL }, (_, i) => <span key={i} className={i < got ? 'on' : ''}>🦋</span>)}</div>
      {got >= GOAL && <Confetti burst={2} count={50} />}
      <Talk lines={lines} onLine={l => setFace(l.face)} onDone={() => got >= GOAL && setReady(true)} />
      {got >= GOAL && ready && <Btn onClick={next}>Next ➜</Btn>}
    </>
  )
}
