import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { Talk, Btn } from '../components/Dialog.jsx'
import MiniGarden, { Deco } from '../components/MiniGarden.jsx'
import { FlowerIcon } from '../components/Flower.jsx'
import { CHEERS } from '../data/script.js'

const TOOLS = [
  { id: 'tulip', kind: 'flower' }, { id: 'rose', kind: 'flower' }, { id: 'sunflower', kind: 'flower' }, { id: 'blossom', kind: 'flower' }, { id: 'daisy', kind: 'flower' },
  { id: 'butterfly', kind: 'butterfly' }, { id: 'mushroom', kind: 'mushroom' }, { id: 'star', kind: 'star' }, { id: 'rainbow', kind: 'rainbow' }, { id: 'bunny', kind: 'bunny' },
]
const COLORS = ['#ff8fb8', '#ff6f6f', '#ffb347', '#ffd84d', '#8fd48a', '#7cc4ff', '#b98cff', '#ffffff']
let uid = 0

export default function BuildGame({ items, setItems, setFace, next }) {
  const [tool, setTool] = useState(TOOLS[0])
  const [color, setColor] = useState(COLORS[0])
  const lines = useMemo(() => {
    const n = items.length
    if (n === 0) return [{ text: "Last game! 🌷 Let's build YOUR dream garden. Pick a flower or a friend, choose a color, then tap the garden to put it there!", face: 'excited' }]
    if (n % 3 === 0) return [{ text: CHEERS[(n / 3 - 1) % CHEERS.length], face: n % 2 ? 'laugh' : 'kiss' }]
    if (n === 1) return [{ text: 'Ooh, so pretty! Add more! 🌼', face: 'surprised' }]
    return null
  }, [items.length])
  const [lastLines, setLastLines] = useState(lines)
  if (lines && lines !== lastLines) setLastLines(lines)
  const place = (x, y) => setItems(a => [...a, { id: ++uid, kind: tool.kind, type: tool.id, color, x, y }])
  return (
    <>
      <MiniGarden items={items} onTap={place} />
      <div className="tools" role="group" aria-label="Things to add">
        {TOOLS.map(t => (
          <motion.button key={t.id} className={'tool' + (tool.id === t.id ? ' sel' : '')} onClick={() => setTool(t)} whileTap={{ scale: .88 }} aria-label={t.id} aria-pressed={tool.id === t.id}>
            {t.kind === 'flower' ? <FlowerIcon type={t.id} color={color} size={30} /> :
              <svg viewBox="-24 -44 48 50" width="30" height="30" aria-hidden="true"><g transform={t.kind === 'rainbow' || t.kind === 'mushroom' ? 'translate(0 -6)' : ''}><Deco kind={t.kind} color={color} s={1} /></g></svg>}
          </motion.button>
        ))}
      </div>
      <div className="swatches small" role="group" aria-label="Colors">
        {COLORS.map(c => <motion.button key={c} aria-label={'color ' + c} className={c === color ? 'sel' : ''} style={{ background: c }} onClick={() => setColor(c)} whileTap={{ scale: .85 }} />)}
      </div>
      <Talk lines={lastLines} onLine={l => setFace(l.face)} />
      <div className="row">
        <Btn ghost onClick={() => setItems([])}>Start over 🔄</Btn>
        {items.length >= 3 && <Btn onClick={next}>It's perfect! 💗</Btn>}
      </div>
    </>
  )
}
