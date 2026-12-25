import { HashRouter, NavLink, Route, Routes } from 'react-router-dom'
import { MarketProvider, useMarket } from './market'
import Home from './pages/Home'
import List from './pages/List'
import Coin from './pages/Coin'

function Status() {
  const { coins, failed } = useMarket()
  if (failed) return <p className="status bad" role="status">{coins.length ? 'Les prix ne se mettent plus à jour. Nouvel essai dans une minute.' : 'Les prix ne se chargent pas. Vérifie ta connexion ; la page réessaie chaque minute.'}</p>
  if (!coins.length) return <p className="status" role="status">Chargement des prix…</p>
  const demo = coins.filter((c) => !c.live).length
  if (demo) return <p className="status bad" role="status">{demo === coins.length ? 'CoinGecko ne répond pas : les prix affichés sont des exemples, pas les vrais.' : `${demo} cryptos affichent un prix d'exemple, marqué « exemple ».`}</p>
  return null
}

function Menu() {
  const { favorites } = useMarket()
  return (
    <header>
      <NavLink to="/" className="brand">CryptoTrack</NavLink>
      <nav aria-label="Pages">
        <NavLink to="/liste">Marché</NavLink>
        <NavLink to="/favoris">Favoris{favorites.length > 0 && ` (${favorites.length})`}</NavLink>
      </nav>
    </header>
  )
}

export default function App() {
  return (
    <MarketProvider>
      <HashRouter>
        <Menu />
        <Status />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/liste" element={<List key="all" />} />
          <Route path="/favoris" element={<List key="favorites" onlyFavorites />} />
          <Route path="/crypto/:id" element={<Coin />} />
        </Routes>
        <footer>
          Prix : <a href="https://www.coingecko.com">CoinGecko</a>, en dollars américains. Rien ici n'est un conseil financier. <a href="/api/docs">Documentation de l'API</a>
        </footer>
      </HashRouter>
    </MarketProvider>
  )
}
