import { useMemo, useState } from 'react'
import { Talk, Choices, Btn } from '../components/Dialog.jsx'
import Reward from '../components/Reward.jsx'

// One question at a time: Lumi asks, the answers pop in, Lumi reacts.
// `onAnswer` lets the app react too (repaint the garden, plant her favourite flower, give a gift).
export default function Question({ q, setFace, setBusy, onAnswer, next, nextLabel = "Let's keep going! ✨", reward }) {
  const [picked, setPicked] = useState(null)
  const [ready, setReady] = useState(false)
  const [asked, setAsked] = useState(false)
  const ask = useMemo(() => [q.ask], [q])
  const reply = useMemo(() => picked ? [{ text: picked.reply, face: picked.face }] : null, [picked])
  return (
    <>
      {picked && reward && <Reward id={picked.id} />}
      {!picked && <Talk lines={ask} onLine={l => setFace(l.face)} onDone={() => { setAsked(true); setBusy(true) }} />}
      {!picked && asked && <Choices options={q.options} onPick={o => { setPicked(o); setBusy(!!reward); onAnswer && onAnswer(o) }} />}
      {picked && <Talk lines={reply} onLine={l => setFace(l.face)} onDone={() => setReady(true)} />}
      {picked && ready && <Btn onClick={next}>{nextLabel}</Btn>}
    </>
  )
}
