import { useState } from 'react'
import { Talk, Choices, Btn } from '../components/Dialog.jsx'
import { WELCOME, WELCOME_CHOICES } from '../data/script.js'

export default function Welcome({ setFace, setBusy, next }) {
  const [phase, setPhase] = useState('talk') // talk → pick → reply
  const [reply, setReply] = useState(null)
  const [ready, setReady] = useState(false)
  return (
    <>
      {phase !== 'reply' && <Talk lines={WELCOME} onLine={l => setFace(l.face)} onDone={() => { setPhase('pick'); setBusy(true) }} />}
      {phase === 'pick' && <Choices options={WELCOME_CHOICES} onPick={o => { setReply(o.reply); setPhase('reply'); setBusy(false) }} />}
      {phase === 'reply' && <Talk lines={reply} onLine={l => setFace(l.face)} onDone={() => setReady(true)} />}
      {phase === 'reply' && ready && <Btn onClick={next}>Into the garden! 🌷</Btn>}
    </>
  )
}
