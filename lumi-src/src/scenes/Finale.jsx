import { useState } from 'react'
import { motion } from 'framer-motion'
import { Talk, Btn } from '../components/Dialog.jsx'
import MiniGarden from '../components/MiniGarden.jsx'
import { Confetti, HeartRain } from '../components/Effects.jsx'
import { FINALE } from '../data/script.js'

export default function Finale({ items, setFace, restart }) {
  const [ready, setReady] = useState(false)
  const [burst, setBurst] = useState(1)
  return (
    <>
      <Confetti burst={burst} count={90} />
      <HeartRain />
      {items.length > 0 && (
        <motion.div className="frame" initial={{ y: 30, opacity: 0, rotate: -3 }} animate={{ y: 0, opacity: 1, rotate: -2 }} transition={{ delay: .4, type: 'spring' }}>
          <MiniGarden items={items} small /><span>your dream garden 🌷</span>
        </motion.div>
      )}
      <Talk lines={FINALE} onLine={(l, i) => { setFace(l.face); if (i > 0) setBurst(b => b + 1) }} onDone={() => setReady(true)} />
      {ready && <Btn onClick={restart}>Visit Lumi Again 💗</Btn>}
    </>
  )
}
