import { change, trend } from '../format'
import { useMarket } from '../market'

const SIGNS = { up: '▲', down: '▼', flat: '■' }

export function Change({ value }) {
  return <span className={`change ${trend(value)}`}><span aria-hidden="true">{SIGNS[trend(value)]}</span> {change(value)}</span>
}

export function Star({ coin }) {
  const { favorites, toggle } = useMarket()
  const on = favorites.includes(coin.id)
  return (
    <button type="button" className="star" aria-pressed={on} aria-label={`${coin.name} en favori`} title={on ? 'Retirer des favoris' : 'Ajouter aux favoris'} onClick={() => toggle(coin.id)}>
      {on ? '★' : '☆'}
    </button>
  )
}
