const dollars = new Intl.NumberFormat('fr-CA', { style: 'currency', currency: 'USD', currencyDisplay: 'narrowSymbol' })
const tiny = new Intl.NumberFormat('fr-CA', { style: 'currency', currency: 'USD', currencyDisplay: 'narrowSymbol', maximumSignificantDigits: 4 })
const short = new Intl.NumberFormat('fr-CA', { notation: 'compact', compactDisplay: 'long', maximumFractionDigits: 1 })
const percent = new Intl.NumberFormat('fr-CA', { style: 'percent', minimumFractionDigits: 2, signDisplay: 'exceptZero' })

export const price = (value) => (value !== 0 && Math.abs(value) < 1 ? tiny : dollars).format(value)
export const big = (value) => short.format(value)
export const change = (value) => percent.format(value / 100)
export const trend = (value) => (value > 0 ? 'up' : value < 0 ? 'down' : 'flat')

const plain = (text) => text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()

const SORTS = {
  cap: (a, b) => b.market_cap_usd - a.market_cap_usd,
  price: (a, b) => b.price_usd - a.price_usd,
  up: (a, b) => b.change_24h - a.change_24h,
  down: (a, b) => a.change_24h - b.change_24h,
  name: (a, b) => a.name.localeCompare(b.name),
}

export function choose(coins, { search = '', category = '', sort = 'cap' }) {
  const wanted = plain(search.trim())
  return coins
    .filter((c) => (!category || c.category === category) && (plain(c.name).includes(wanted) || plain(c.symbol).includes(wanted)))
    .sort(SORTS[sort])
}

/** Cells of the city from the middle outwards, so the biggest coins stand in the centre. */
export function cells(columns, rows) {
  const all = []
  for (let y = 0; y < rows; y++) for (let x = 0; x < columns; x++) all.push({ x, y, far: Math.hypot(x - (columns - 1) / 2, y - (rows - 1) / 2) })
  return all.sort((a, b) => a.far - b.far || a.y - b.y || a.x - b.x)
}

/** From 0 to 1, on a logarithmic scale: Bitcoin is worth thousands of times the smallest coin here. */
export function height(value, all) {
  const logs = all.filter((v) => v > 0).map(Math.log10)
  const low = Math.min(...logs), high = Math.max(...logs)
  if (!(value > 0) || high === low) return .1
  return .1 + .9 * (Math.log10(value) - low) / (high - low)
}
