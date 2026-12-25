import { useState } from 'react'
import { Link } from 'react-router-dom'
import City from '../components/City'
import { Change } from '../components/Bits'
import { big, choose, price } from '../format'
import { useMarket } from '../market'

export default function Home() {
  const { coins } = useMarket()
  const [id, setId] = useState(null)
  const sorted = choose(coins, {})
  const focus = coins.find((c) => c.id === id) ?? sorted[0]

  return (
    <main className="home">
      <div>
        <h1>Le marché crypto est une ville</h1>
        <p>Chaque tour est une crypto. Plus elle est haute, plus la crypto vaut cher au total (échelle logarithmique). Verte, elle a monté depuis 24 heures ; corail, elle a baissé.</p>
        {focus && (
          <div className="focus">
            <h2>{focus.name}</h2>
            <p className="price">{price(focus.price_usd)}</p>
            <p><Change value={focus.change_24h} /> en 24 heures</p>
            <p>{big(focus.market_cap_usd)} $ au total</p>
          </div>
        )}
        <p><Link className="go" to="/liste">Voir tout le marché</Link></p>
      </div>
      {coins.length > 0 && <City coins={sorted} focus={focus} onFocus={(coin) => setId(coin.id)} />}
    </main>
  )
}
