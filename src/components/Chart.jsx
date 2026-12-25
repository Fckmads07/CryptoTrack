import { useId, useState } from 'react'
import { price } from '../format'

const W = 720, H = 260, TOP = 26, BOTTOM = 26
const DAY = new Intl.DateTimeFormat('fr-CA', { weekday: 'long', hour: 'numeric' })

/** Seven days of prices, one line. The pointer or the arrow keys read each point. */
export default function Chart({ coin }) {
  const id = useId()
  const [at, setAt] = useState(null)
  const values = coin.history
  if (values.length < 2) return <p>Le graphique des sept jours n'est pas disponible pour l'instant.</p>

  const low = Math.min(...values), high = Math.max(...values)
  const x = (i) => i / (values.length - 1) * W
  const y = (v) => (high === low ? H / 2 : TOP + (high - v) / (high - low) * (H - TOP - BOTTOM))
  const line = values.map((v, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)} ${y(v).toFixed(1)}`).join('')
  const end = Date.parse(coin.updated_at)
  const when = (i) => DAY.format(end - (values.length - 1 - i) / (values.length - 1) * 7 * 864e5)
  const shown = at ?? values.length - 1
  const clamp = (i) => Math.max(0, Math.min(values.length - 1, i))

  function onKeyDown(event) {
    const by = { ArrowLeft: -1, ArrowRight: 1 }[event.key]
    if (!by) return
    event.preventDefault()
    setAt(clamp(shown + by))
  }

  return (
    <figure className="chart">
      <figcaption id={id}>Sept derniers jours</figcaption>
      <p className="reading" aria-live="polite"><strong>{price(values[shown])}</strong> {at === null ? 'maintenant' : when(shown)}</p>
      <div className="plot">
        <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" role="img" tabIndex={0} aria-labelledby={id}
          aria-description={`Entre ${price(low)} et ${price(high)}. Les flèches lisent chaque point.`}
          onPointerMove={(event) => {
            const box = event.currentTarget.getBoundingClientRect()
            setAt(clamp(Math.round((event.clientX - box.left) / box.width * (values.length - 1))))
          }} onPointerLeave={() => setAt(null)} onBlur={() => setAt(null)} onKeyDown={onKeyDown}>
          <path d={`${line}L${W} ${H}L0 ${H}Z`} className="area" />
          <path d={line} className="line" />
          {at !== null && <line x1={x(at)} x2={x(at)} y1="0" y2={H} className="cross" />}
        </svg>
        <span className="dot" style={{ left: `${x(shown) / W * 100}%`, top: `${y(values[shown]) / H * 100}%` }} />
      </div>
      <div className="ends"><span>Plus bas : {price(low)}</span><span>Plus haut : {price(high)}</span></div>
    </figure>
  )
}
