import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Garden from './components/Garden.jsx'
import Lumi from './components/Lumi.jsx'
import Music from './components/Music.jsx'
import Welcome from './scenes/Welcome.jsx'
import Question from './scenes/Question.jsx'
import GrowGame from './scenes/GrowGame.jsx'
import ButterflyGame from './scenes/ButterflyGame.jsx'
import BuildGame from './scenes/BuildGame.jsx'
import Finale from './scenes/Finale.jsx'
import { QUESTIONS } from './data/script.js'

// The whole adventure, in order. Each scene calls next() when it's finished.
const SCENES = ['welcome', 'flower', 'color', 'grow', 'smile', 'butterflies', 'wish', 'build', 'finale']
const GAMES = { grow: 1, butterflies: 1, build: 1 }

function useHeight() {
  const [h, setH] = useState(() => window.innerHeight)
  useEffect(() => { const f = () => setH(window.innerHeight); window.addEventListener('resize', f); return () => window.removeEventListener('resize', f) }, [])
  return h
}

export default function App() {
  const [round, setRound] = useState(0)
  const [idx, setIdx] = useState(0)
  const [face, setFace] = useState('wave')
  const [busy, setBusy] = useState(false)
  const [palette, setPalette] = useState('pink')
  const [fav, setFav] = useState('tulip')
  const [wish, setWish] = useState(null)
  const [items, setItems] = useState([])
  const H = useHeight()
  const scene = SCENES[idx]
  const next = () => { setBusy(false); setIdx(i => Math.min(i + 1, SCENES.length - 1)) }
  const restart = () => { setPalette('pink'); setFav('tulip'); setWish(null); setItems([]); setBusy(false); setFace('wave'); setIdx(0); setRound(r => r + 1) }

  const game = !!GAMES[scene]
  const lumiSize = Math.round(Math.min(330, Math.max(150, H * (scene === 'finale' ? .3 : game ? .2 : busy ? .25 : .36))))
  const common = { setFace, setBusy, next }

  let body
  switch (scene) {
    case 'welcome': body = <Welcome {...common} />; break
    case 'flower': body = <Question {...common} q={QUESTIONS.flower} onAnswer={o => setFav(o.id)} />; break
    case 'color': body = <Question {...common} q={QUESTIONS.color} onAnswer={o => setPalette(o.id)} nextLabel="Time for a game! 🌱" />; break
    case 'grow': body = <GrowGame fav={fav} setFace={setFace} onGrown={() => {}} next={next} />; break
    case 'smile': body = <Question {...common} q={QUESTIONS.smile} nextLabel="Another game! 🦋" />; break
    case 'butterflies': body = <ButterflyGame setFace={setFace} next={next} />; break
    case 'wish': body = <Question {...common} q={QUESTIONS.wish} reward onAnswer={o => setWish(o.id)} nextLabel="Thank you, Lumi! 💗" />; break
    case 'build': body = <BuildGame items={items} setItems={setItems} setFace={setFace} next={next} />; break
    default: body = <Finale items={items} setFace={setFace} restart={restart} />
  }

  return (
    <div className={'app scene-' + scene}>
      <Garden palette={palette} fav={fav} bloomAll={scene === 'finale'} extraButterflies={wish === 'butterflies' || scene === 'finale'} />
      <Music />
      <div className="dots" aria-label={`Step ${idx + 1} of ${SCENES.length}`}>
        {SCENES.map((s, i) => <span key={s} className={i < idx ? 'done' : i === idx ? 'now' : ''} />)}
      </div>
      <div className="stage">
        <motion.div className={'lumi-wrap' + (game ? ' side' : '')} layout transition={{ type: 'spring', stiffness: 120, damping: 18 }}>
          <Lumi face={scene === 'finale' && face === 'happy' ? 'dance' : face} size={lumiSize} />
        </motion.div>
        <div className="panel">
          <AnimatePresence mode="wait">
            <motion.div key={scene + round} className="scene" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: .35 }}>
              {body}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}
