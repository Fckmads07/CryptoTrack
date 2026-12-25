import { useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { cells, height, trend } from '../format'
import './City.css'

const COLUMNS = 6
const GRID = cells(COLUMNS, 5)

/** One tower per coin: its height is the market cap, its colour the last 24 hours. */
export default function City({ coins, focus, onFocus }) {
  const [angle, setAngle] = useState(-38)
  const drag = useRef(null)
  const navigate = useNavigate()
  const caps = coins.map((c) => c.market_cap_usd)

  function move(event) {
    if (!drag.current) return
    if (Math.abs(event.clientX - drag.current.x) > 6 && !drag.current.moved) {
      drag.current.moved = true
      event.currentTarget.setPointerCapture(event.pointerId)
    }
    if (drag.current.moved) setAngle(drag.current.angle - (event.clientX - drag.current.x) / 3)
  }

  return (
    <div className="city" onPointerDown={(event) => { drag.current = { x: event.clientX, angle, moved: false } }}
      onPointerMove={move} onPointerUp={() => { drag.current = null }} onPointerCancel={() => { drag.current = null }}>
      <div className="ground" style={{ transform: `rotateX(58deg) rotateZ(${angle}deg)` }}>
        {coins.slice(0, GRID.length).map((coin, i) => (
          <button key={coin.id} type="button" className={`tower ${trend(coin.change_24h)}`} data-focus={coin.id === focus?.id || undefined}
            style={{ '--x': GRID[i].x, '--y': GRID[i].y, '--h': height(coin.market_cap_usd, caps), '--wait': `${GRID[i].far * 110}ms` }}
            aria-label={coin.name} onPointerEnter={() => onFocus(coin)} onFocus={() => onFocus(coin)} onClick={() => navigate(`/crypto/${coin.id}`)}>
            <i /><i /><i /><i /><b style={{ rotate: `${-angle}deg` }}>{coin.symbol}</b>
          </button>
        ))}
      </div>
    </div>
  )
}
