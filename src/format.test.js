import test from 'node:test'
import assert from 'node:assert/strict'
import { cells, change, choose, height, price } from './format.js'

const flat = (text) => text.replace(/\s/g, ' ')

test('small prices keep their digits', () => {
  assert.equal(flat(price(0.00000325)), '0,00000325 $')
  assert.equal(flat(price(49739)), '49 739,00 $')
  assert.equal(flat(change(-4.049)), '-4,05 %')
})

test('search, category and sort work together', () => {
  const coin = (name, symbol, category, change_24h, market_cap_usd) => ({ name, symbol, category, change_24h, market_cap_usd })
  const coins = [coin('Ether', 'ETH', 'Layer 1', 1, 5), coin('Bitcoin', 'BTC', 'Layer 1', 3, 9), coin('Aave', 'AAVE', 'DeFi', -2, 1)]
  const names = (options) => choose(coins, options).map((c) => c.symbol)
  assert.deepEqual(names({}), ['BTC', 'ETH', 'AAVE'])
  assert.deepEqual(names({ search: ' eth ' }), ['ETH'])
  assert.deepEqual(names({ category: 'Layer 1', sort: 'down' }), ['ETH', 'BTC'])
  assert.deepEqual(names({ search: 'zzz' }), [])
})

test('the city has one cell per coin and the first is central', () => {
  const all = cells(6, 5)
  assert.equal(new Set(all.map((c) => `${c.x},${c.y}`)).size, 30)
  assert.equal(all[0].y, 2)
})

test('heights stay between the ground and the top', () => {
  assert.equal(height(100, [1, 10, 100]), 1)
  assert.ok(Math.abs(height(10, [1, 10, 100]) - .55) < 1e-9)
  assert.equal(height(0, [0, 10, 100]), .1)
  assert.equal(height(5, [5]), .1)
})
