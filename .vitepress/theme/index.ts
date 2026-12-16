// https://vitepress.dev/guide/custom-theme
import { h } from 'vue'
import type { Theme } from 'vitepress'
import DefaultTheme from 'vitepress/theme'
import ArticleHeart from './components/ArticleHeart.vue'
import './style.css'

export default {
  extends: DefaultTheme,
  Layout: () => {
    return h(DefaultTheme.Layout, null, {
      // https://vitepress.dev/guide/extending-default-theme#layout-slots
    })
  },
  enhanceApp({ app }) {
    app.component('ArticleHeart', ArticleHeart)
    if (typeof document !== 'undefined') {
      document.addEventListener('click', event => {
        const link = (event.target as Element)?.closest?.('a')
        if (link?.hash === '#recent') {
          document.querySelector<HTMLDetailsElement>('details#recent')?.setAttribute('open', '')
        }
      }, true)
    }
  }
} satisfies Theme
