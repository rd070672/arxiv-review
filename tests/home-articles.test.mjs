import assert from 'node:assert/strict'
import { test } from 'node:test'
import { groupHomeArticles } from '../.vitepress/home-articles.mjs'

const links = Array.from({ length: 14 }, (_, i) => `- [記事${i + 1}](topic/${i + 1})`)

test('the first 12 links start open, and each older link appears once under its month', () => {
  const source = [
    '## トピック記事',
    '### 2027年1月1日更新', ...links.slice(0, 2),
    '### 2026年12月15日更新', ...links.slice(2, 13),
    '### 2026年6月9日更新', links[13]
  ].join('\r\n')
  const result = groupHomeArticles(source)
  const [recent, older] = result.split('</details>')
  assert.match(recent, /<details class="recent-articles" open>/)
  assert.match(recent, /最近の記事（12件）/)
  assert.deepEqual(recent.match(/^- .+$/gm), links.slice(0, 12))
  assert.deepEqual(older.match(/^- .+$/gm), links.slice(12))
  assert.match(older, /2026年12月\s+### 2026年12月15日更新/)
  assert.match(older, /2026年6月\s+### 2026年6月9日更新/)
})

test('a new link displaces the oldest visible link without changing its date', () => {
  const date = '### 2026年6月1日更新'
  const page = ['## トピック記事', date, ...links.slice(0, 12)].join('\n')
  assert.doesNotMatch(groupHomeArticles(page), /過去の記事/)
  const updated = groupHomeArticles(page.replace(date, `### 2026年6月2日更新\n- [新着](topic/new)\n\n${date}`))
  assert.match(updated, /2026年6月\s+### 2026年6月1日更新\n- \[記事12\]/)
  assert.equal(updated.match(/^- .+$/gm).length, 13)
})
