// Keep the date headings and links in index.md compatible with scripts/publish.py.
// Split only when rendering so each article has one link, even across a month boundary.
export function groupHomeArticles(source) {
  const recent = []
  const months = new Map()
  let date, month

  for (const line of source.trim().split(/\r?\n/)) {
    if (!line.trim() || line === '## トピック記事') continue
    const heading = /^### (\d{4}年\d{1,2}月)\d{1,2}日更新$/.exec(line)
    if (heading) {
      date = line
      month = heading[1]
      continue
    }
    if (!date || !line.startsWith('- [')) {
      throw new Error('ホームの記事一覧の形式を確認してください ' + line)
    }
    if (recent.length < 12) {
      recent.push({ date, line })
    } else {
      if (!months.has(month)) months.set(month, [])
      months.get(month).push({ date, line })
    }
  }

  function renderLinks(entries) {
    return entries.map(({ date, line }, i) =>
      entries[i - 1]?.date === date ? line : `\n${date}\n${line}`
    ).join('\n')
  }

  const sections = [
    '<details class="recent-articles" open>',
    `<summary>最近の記事（${recent.length}件）</summary>\n`,
    renderLinks(recent),
    '\n</details>\n'
  ]
  if (months.size) sections.push('## 過去の記事 {#articles}\n')
  for (const [month, entries] of months) {
    sections.push(`::: details ${month}`, renderLinks(entries), '\n:::\n')
  }
  return sections.join('\n')
}
