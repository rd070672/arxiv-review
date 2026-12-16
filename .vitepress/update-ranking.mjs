import { writeFileSync } from 'node:fs'
import catalog from '../src/articles.data.mjs'
import { collect } from './ranking.mjs'

const articles = catalog.load()
console.log('Reading shared likes for', articles.length, 'articles')
let snapshot
try {
  snapshot = await collect(articles)
} catch (error) {
  // Never publish a partial ranking or mark the last snapshot as fresh.
  console.warn('::warning::' + error.message + '. Keeping the last complete ranking.')
  try {
    const response = await fetch('https://bussei.jp/ranking.json', { signal: AbortSignal.timeout(10000) })
    if (!response.ok) throw new Error('HTTP ' + response.status)
    const previous = await response.json()
    if (!Number.isFinite(Date.parse(previous.updatedAt)) || !previous.counts ||
        !Object.values(previous.counts).every(n => Number.isSafeInteger(n) && n > 0)) {
      throw new Error('Invalid saved ranking')
    }
    snapshot = previous
  } catch (fallbackError) {
    console.warn('::warning::Using bundled ranking. ' + fallbackError.message)
  }
}
if (snapshot) {
  writeFileSync('src/public/ranking.json', JSON.stringify(snapshot, null, 2) + '\n')
  console.log(snapshot.updatedAt, Object.keys(snapshot.counts).length, 'articles with likes')
}
