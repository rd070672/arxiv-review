<script setup lang="ts">
import { useData, withBase } from 'vitepress'
import { VPHomeHero } from 'vitepress/theme'

const { frontmatter } = useData()
</script>

<template>
  <main class="VPHome">
    <div class="home-hero-background">
      <VPHomeHero />
      <nav class="field-grid dark" aria-label="分野別記事">
        <a
          v-for="field in frontmatter.homeFields"
          :key="field.id"
          class="field-card"
          :class="'field-' + field.id"
          :href="withBase('/fields/' + field.id)"
          :aria-label="field.name + 'の記事を見る'"
        >
          <h2>{{ field.name }}</h2>
          <p>{{ field.description }}</p>
          <span class="field-action">
            記事を見る
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M3 12h17m-6-6 6 6-6 6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </span>
        </a>
      </nav>
    </div>
    <div class="home-articles vp-doc">
      <Content />
    </div>
  </main>
</template>

<style scoped>
.home-hero-background {
  position: relative;
  isolation: isolate;
  background-color: #061020;
  padding-bottom: 40px;
}
.home-hero-background::before {
  content: '';
  position: absolute;
  inset: 0 0 auto;
  z-index: -1;
  height: min(100%, clamp(570px, 47vw, 740px));
  background:
    linear-gradient(180deg, rgb(2 8 20 / 24%), transparent 35%, transparent 55%, #061020),
    linear-gradient(90deg, rgb(2 8 20 / 50%), transparent 65%),
    url('../images/back.jpg') center 80% / cover;
}
.home-hero-background :deep(.VPHomeHero) {
  --vp-button-brand-bg: #5065db;
  --vp-button-brand-hover-bg: #4054c5;
  --vp-button-brand-active-bg: #3346b1;
  --vp-button-alt-bg: #32353e;
  --vp-button-alt-hover-bg: #444852;
  --vp-button-alt-active-bg: #252830;
  --vp-button-alt-text: white;
  --vp-button-alt-hover-text: white;
  --vp-button-alt-active-text: white;
  padding-top: calc(var(--vp-nav-height) + var(--vp-layout-top-height, 0px) + clamp(44px, 6vw, 80px));
  padding-bottom: clamp(32px, 4vw, 52px);
}
.home-hero-background :deep(.heading),
.home-hero-background :deep(.tagline) {
  color: white;
  text-shadow: 0 1px 6px rgb(0 0 0 / 45%);
}
.field-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 14px;
  margin: 0 auto;
  width: min(1152px, 100% - 48px);
}
.field-card {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 20px 22px;
  border: 1px solid rgb(255 255 255 / 12%);
  border-radius: 13px;
  background: rgb(23 26 35 / 94%);
  transition: border-color .18s, transform .18s, background-color .18s;
}
.field-card h2 {
  display: flex;
  align-items: center;
  gap: 10px;
  color: #f7f8fd;
  font-size: 17px;
  line-height: 1.5;
  font-weight: 650;
}
.field-card h2::before {
  content: '';
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: var(--field);
}
.field-card p {
  color: #c2c8d6;
  font-size: 14px;
  line-height: 1.75;
  line-break: strict;
  text-wrap: pretty;
}
.field-action {
  display: inline-flex;
  align-items: center;
  align-self: flex-start;
  gap: 7px;
  margin-top: auto;
  padding-top: 4px;
  font-size: 14px;
  font-weight: 600;
  color: var(--field);
}
.field-card:is(:hover, :focus-visible) {
  background: #202431;
  border-color: var(--field);
}
.field-card:focus-visible {
  outline: 2px solid var(--field);
  outline-offset: 3px;
}
@media (prefers-reduced-motion: no-preference) {
  .field-card:is(:hover, :focus-visible) { transform: translateY(-3px); }
}
@media (min-width: 640px) {
  .field-grid { width: min(1152px, 100% - 96px); grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
@media (min-width: 960px) {
  .field-grid { width: min(1152px, 100% - 128px); grid-template-columns: repeat(4, minmax(0, 1fr)); }
}
@media (max-width: 479px) {
  .home-hero-background :deep(.tagline) { font-size: min(18px, 5.1vw); }
  .home-hero-background :deep(.actions) {
    display: grid;
    grid-template-columns: 1fr 1.24fr .68fr 1.08fr;
    gap: 6px;
    margin: 0;
  }
  .home-hero-background :deep(.action) { padding: 0; }
  .home-hero-background :deep(.VPButton.medium) {
    width: 100%;
    padding-inline: 0;
    font-size: clamp(13px, 3.6vw, 14px);
  }
}
:global(.VPNavBar.home.top:not(.screen-open) :is(.VPNavBarTitle, .VPNavBarMenuLink, .VPNavBarHamburger, .VPSocialLink, .VPFlyout > button)) {
  --vp-c-text-1: white;
  --vp-c-text-2: #e5ebf3;
  --vp-c-brand-1: #bcf9ed;
}
@media (max-width: 767px) {
  :global(.VPNavBar.home.top:not(.screen-open) .DocSearch-Button) {
    --vp-c-text-1: white;
  }
}
.home-articles {
  max-width: 1056px;
  margin: 0 auto;
  padding: 8px 24px 56px;
  line-break: strict;
}
.home-articles :deep(h2),
.home-articles :deep(.recent-articles > summary) {
  border-top: none;
  border-bottom: 2px solid var(--vp-c-brand-1);
  margin: 32px 0 0;
  padding: 0 0 10px;
  font-size: 1.25rem;
}
.home-articles :deep(h3) {
  margin: 20px 0 2px;
  color: var(--vp-c-text-2);
  font-size: .85rem;
  font-weight: 500;
  line-height: 1.6;
  font-variant-numeric: tabular-nums;
}
.home-articles :deep(ul) {
  margin: 0;
  padding: 0;
  list-style: none;
}
.home-articles :deep(li) { margin: 0; }
.home-articles :deep(li a) {
  display: block;
  padding: 8px 0;
  color: var(--vp-c-text-1);
  line-height: 1.8;
  text-wrap: pretty;
  text-decoration: none;
}
.home-articles :deep(li a:hover),
.home-articles :deep(li a:focus-visible) {
  color: var(--vp-c-brand-1);
  text-decoration: underline;
  text-underline-offset: .25em;
}
.home-articles :deep(details.custom-block) {
  margin: 0;
  padding: 0;
  border: 0;
  border-bottom: 1px solid var(--vp-c-divider);
  border-radius: 0;
  background: none;
  font-size: 1rem;
}
.home-articles :deep(details.custom-block summary) {
  margin: 0;
  padding: 14px 0;
  color: var(--vp-c-brand-1);
  font-size: 1rem;
}
.home-articles :deep(.recent-articles > summary) {
  cursor: pointer;
  font-weight: 600;
  line-height: 1.6;
}
.home-articles :deep(.recent-articles > summary::marker) {
  color: var(--vp-c-brand-1);
}
.home-articles :deep(.recent-articles > summary:hover) {
  color: var(--vp-c-brand-1);
}
.home-articles :deep(details.custom-block[open]) { padding-bottom: 16px; }
@media (min-width: 760px) {
  .home-articles :deep(h3) {
    float: left;
    clear: left;
    margin: 0;
    padding-top: 16px;
  }
  .home-articles :deep(ul) {
    padding: 8px 0 8px 164px;
    border-bottom: 1px solid var(--vp-c-divider);
  }
  .home-articles :deep(ul:last-child) { border-bottom: none; }
  .home-articles :deep(li a) { padding: 5px 0; }
}
</style>
