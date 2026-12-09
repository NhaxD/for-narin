import { useEffect, useRef, useState } from 'react'

// Background song: "Touch My Body" by Mariah Carey, played through YouTube's embedded player
// (hidden). It starts OFF; the 🔇/🎵 button turns it on. Phones only allow sound after a tap,
// which the button is. If the first upload can't play here, the second one is tried.
const VIDEO_IDS = ['8gQA4-1G5tc', '9b8erWuBA44']

export default function Music() {
  const player = useRef(null)
  const [ready, setReady] = useState(false)
  const [on, setOn] = useState(false)
  const idx = useRef(0)

  useEffect(() => {
    const make = () => {
      if (player.current) return
      player.current = new window.YT.Player('lumi-yt', {
        videoId: VIDEO_IDS[0],
        playerVars: { playsinline: 1, rel: 0, controls: 0 },
        events: {
          onReady: () => setReady(true),
          onStateChange: e => { if (e.data === 0) player.current.playVideo() },
          onError: () => { idx.current++; if (idx.current < VIDEO_IDS.length) player.current.cueVideoById(VIDEO_IDS[idx.current]) },
        },
      })
    }
    if (window.YT && window.YT.Player) make()
    else {
      const prev = window.onYouTubeIframeAPIReady
      window.onYouTubeIframeAPIReady = () => { prev && prev(); make() }
      if (!document.getElementById('yt-api')) {
        const s = document.createElement('script'); s.id = 'yt-api'; s.src = 'https://www.youtube.com/iframe_api'; document.head.appendChild(s)
      }
    }
  }, [])

  const toggle = () => {
    const p = player.current
    if (!p || !p.playVideo) { setOn(v => !v); return }
    try {
      if (on) { p.pauseVideo(); setOn(false) } else { p.unMute(); p.setVolume(70); p.playVideo(); setOn(true) }
    } catch { setOn(false) }
  }

  return (
    <>
      <div className="yt-hide" aria-hidden="true"><div id="lumi-yt" /></div>
      <button className={'music' + (on ? ' on' : '')} onClick={toggle} aria-pressed={on} aria-label={on ? 'Turn music off' : 'Turn music on'} title={ready ? '' : 'loading music…'}>
        <span>{on ? '🎵' : '🔇'}</span><small>{on ? 'music on' : 'music off'}</small>
      </button>
    </>
  )
}
