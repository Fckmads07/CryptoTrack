import { createContext, useContext, useEffect, useState } from 'react'

const Market = createContext(null)
const KEY = 'crypto-favorites'

function savedFavorites() {
  try {
    // L'ancienne version gardait la crypto entière, avec son vieux prix.
    const saved = JSON.parse(localStorage.getItem(KEY)) ?? []
    return saved.map((item) => (typeof item === 'string' ? item : item?.id)).filter(Boolean)
  } catch {
    return []
  }
}

export function MarketProvider({ children }) {
  const [coins, setCoins] = useState([])
  const [failed, setFailed] = useState(false)
  const [favorites, setFavorites] = useState(savedFavorites)

  useEffect(() => {
    let gone = false
    async function load() {
      if (document.hidden) return
      try {
        const response = await fetch('/api/items')
        if (!response.ok) throw new Error(`HTTP ${response.status}`)
        const data = await response.json()
        if (gone) return
        setCoins(data)
        setFailed(false)
      } catch {
        if (!gone) setFailed(true)
      }
    }
    load()
    const timer = setInterval(load, 60_000)
    document.addEventListener('visibilitychange', load)
    return () => {
      gone = true
      clearInterval(timer)
      document.removeEventListener('visibilitychange', load)
    }
  }, [])

  useEffect(() => {
    try { localStorage.setItem(KEY, JSON.stringify(favorites)) } catch { /* navigation privée : les favoris durent le temps de la visite */ }
  }, [favorites])

  const toggle = (id) => setFavorites((all) => (all.includes(id) ? all.filter((f) => f !== id) : [...all, id]))
  return <Market value={{ coins, failed, favorites, toggle }}>{children}</Market>
}

// eslint-disable-next-line react-refresh/only-export-components
export const useMarket = () => useContext(Market)
