import { readFileSync } from 'node:fs'
import { entriesFromHome } from '../.vitepress/home-articles.mjs'

// Only the favorites page needs the full catalog. Links always come from the site.
export default {
  watch: ['./index.md'],
  load() {
    const source = readFileSync('src/index.md', 'utf8').split('## トピック記事').at(-1)
    return entriesFromHome(source).map(({ slug, title, field }) => ({
      slug, title, field: field.name
    }))
  }
}
