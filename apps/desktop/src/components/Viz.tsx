import { useEffect, useRef } from 'react'

const BARS = 56

export default function Viz({ live, onTap }: { live: boolean; onTap?: () => void }) {
  const barsRef = useRef<SVGSVGElement>(null)
  const liveRef = useRef(live)
  liveRef.current = live
  useEffect(() => {
    let raf = 0
    const loop = (now: number) => {
      const svg = barsRef.current
      if (svg) {
        const lines = svg.querySelectorAll('line')
        const time = now / 1000
        const recording = liveRef.current
        for (let i = 0; i < lines.length; i++) {
          const angle = (i / lines.length) * Math.PI * 2
          const wave = Math.abs(Math.sin(time * (recording ? 5.2 : 1.6) + i * 0.55) * 0.62 + Math.sin(time * (recording ? 3.3 : 1.05) + i * 1.31) * 0.38)
          const len = recording ? 8 + wave * 30 : 6 + wave * 9
          const r0 = 63
          const r1 = r0 + len
          const line = lines[i]
          line.setAttribute('x1', (95 + Math.cos(angle) * r0).toFixed(1))
          line.setAttribute('y1', (95 + Math.sin(angle) * r0).toFixed(1))
          line.setAttribute('x2', (95 + Math.cos(angle) * r1).toFixed(1))
          line.setAttribute('y2', (95 + Math.sin(angle) * r1).toFixed(1))
        }
      }
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(raf)
  }, [])
  return (
    <div className={live ? 'viz live' : 'viz'} onClick={onTap} role="button" tabIndex={0}
      onKeyDown={event => { if (event.key === 'Enter' && onTap) onTap() }}>
      <svg className="ring" viewBox="0 0 190 190" aria-hidden="true">
        <defs><linearGradient id="viz-rg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#2f6bff" /><stop offset="1" stopColor="#9adcff" stopOpacity=".15" />
        </linearGradient></defs>
        <circle cx="95" cy="95" r="90" fill="none" stroke="url(#viz-rg)" strokeWidth="3" strokeDasharray="80 485" strokeLinecap="round" />
      </svg>
      <svg ref={barsRef} className="bars" viewBox="0 0 190 190" aria-hidden="true">
        <defs><linearGradient id="viz-vg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8fd4ff" /><stop offset="1" stopColor="#2f6bff" />
        </linearGradient></defs>
        {Array.from({ length: BARS }).map((_, i) => <line key={i} x1="95" y1="40" x2="95" y2="50" stroke="url(#viz-vg)" strokeWidth="4" strokeLinecap="round" />)}
      </svg>
      <div className="pulse" /><div className="pulse p2" />
      <div className="core">{live
        ? <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="7" y="7" width="10" height="10" rx="2.5" /></svg>
        : <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><rect x="9" y="2" width="6" height="12" rx="3" /><path d="M5 10a7 7 0 0014 0M12 19v3" /></svg>}</div>
    </div>
  )
}
