import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Change, Star } from '../components/Bits'
import { big, choose, price } from '../format'
import { useMarket } from '../market'

export default function List({ onlyFavorites = false }) {
  const { coins, favorites } = useMarket()
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('')
  const [sort, setSort] = useState('cap')

  const mine = onlyFavorites ? coins.filter((c) => favorites.includes(c.id)) : coins
  const categories = [...new Set(mine.map((c) => c.category))].sort()
  const shown = choose(mine, { search, category: categories.includes(category) ? category : '', sort })

  return (
    <main>
      <h1>{onlyFavorites ? 'Favoris' : 'Marché'}</h1>
      {onlyFavorites && !favorites.length
        ? <p>Tu n'as pas encore de favori. Clique sur l'étoile d'une crypto dans <Link to="/liste">le marché</Link>.</p>
        : coins.length > 0 && (
          <>
            <div className="filters">
              <label>Chercher <input type="search" value={search} placeholder="Nom ou symbole" onChange={(e) => setSearch(e.target.value)} /></label>
              <label>Catégorie
                <select value={category} onChange={(e) => setCategory(e.target.value)}>
                  <option value="">Toutes</option>
                  {categories.map((name) => <option key={name}>{name}</option>)}
                </select>
              </label>
              <label>Trier par
                <select value={sort} onChange={(e) => setSort(e.target.value)}>
                  <option value="cap">Valeur totale</option>
                  <option value="price">Prix</option>
                  <option value="up">Plus fortes hausses</option>
                  <option value="down">Plus fortes baisses</option>
                  <option value="name">Nom</option>
                </select>
              </label>
            </div>
            <table>
              <thead><tr><th scope="col"><span className="hidden">Favori</span></th><th scope="col">Crypto</th><th scope="col">Prix</th><th scope="col">24 heures</th><th scope="col" className="wide">7 jours</th><th scope="col" className="wide">Valeur totale</th></tr></thead>
              <tbody>
                {shown.map((coin) => (
                  <tr key={coin.id}>
                    <td><Star coin={coin} /></td>
                    <th scope="row"><Link to={`/crypto/${coin.id}`}><img src={coin.image} alt="" width="28" height="28" loading="lazy" /><span>{coin.name} <small>{coin.symbol}{!coin.live && ', exemple'}</small></span></Link></th>
                    <td>{price(coin.price_usd)}</td>
                    <td><Change value={coin.change_24h} /></td>
                    <td className="wide"><Change value={coin.change_7d} /></td>
                    <td className="wide">{big(coin.market_cap_usd)} $</td>
                  </tr>
                ))}
              </tbody>
            </table>
            {shown.length === 0 && <p role="status">Aucune crypto ne correspond. Efface la recherche ou change de catégorie.</p>}
          </>
        )}
    </main>
  )
}
