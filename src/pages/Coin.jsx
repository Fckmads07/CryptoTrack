import { Link, useParams } from 'react-router-dom'
import Chart from '../components/Chart'
import { Change, Star } from '../components/Bits'
import { big, price } from '../format'
import { useMarket } from '../market'

export default function Coin() {
  const { id } = useParams()
  const { coins } = useMarket()
  const coin = coins.find((c) => c.id === id)
  if (!coins.length) return <main />
  if (!coin) return <main><h1>Crypto introuvable</h1><p>Elle n'est pas dans la liste. <Link to="/liste">Voir le marché</Link></p></main>

  const facts = [
    ['Valeur totale', `${big(coin.market_cap_usd)} $`],
    ['Échangé en 24 heures', `${big(coin.volume_24h_usd)} $`],
    ['Record', price(coin.ath_usd)],
    ['En circulation', `${big(coin.circulating_supply)} ${coin.symbol}`],
    ['Maximum prévu', coin.max_supply ? `${big(coin.max_supply)} ${coin.symbol}` : 'Aucun'],
    ['Catégorie', coin.category],
  ]
  return (
    <main className="coin">
      <p><Link to="/liste">Retour au marché</Link></p>
      <div className="title">
        <img src={coin.image} alt="" width="56" height="56" />
        <h1>{coin.name} <small>{coin.symbol}</small></h1>
        <Star coin={coin} />
      </div>
      <p className="price">{price(coin.price_usd)}{!coin.live && ' (exemple)'}</p>
      <p><Change value={coin.change_24h} /> en 24 heures, <Change value={coin.change_7d} /> en 7 jours</p>
      <Chart coin={coin} />
      <dl>{facts.map(([name, value]) => <div key={name}><dt>{name}</dt><dd>{value}</dd></div>)}</dl>
      <p className="about">{coin.description}</p>
    </main>
  )
}
