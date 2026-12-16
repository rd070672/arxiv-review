<script setup lang="ts">
import { VPHomeHero, VPHomeFeatures } from 'vitepress/theme'
</script>

<template>
  <main class="VPHome">
    <div class="home-hero-background">
      <VPHomeHero />
      <VPHomeFeatures />
    </div>
    <div class="home-articles vp-doc">
      <Content />
    </div>
  </main>
</template>

<style scoped>
.home-hero-background {
  background: url('../images/back.jpg') left 80% / cover;
  padding-bottom: 48px;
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
}
.home-hero-background :deep(.heading .text) {
  margin-top: 1lh;
}
.home-hero-background :deep(.heading),
.home-hero-background :deep(.tagline) {
  color: white;
  text-shadow: 0 1px 6px rgb(0 0 0 / 45%);
  text-wrap: balance;
}
.home-hero-background :deep(.VPFeature) {
  background-color: rgb(246 246 247 / 93%);
}
.dark .home-hero-background :deep(.VPFeature) {
  background-color: rgb(27 27 31 / 93%);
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
.home-hero-background :deep(.VPFeature .title) {
  text-wrap: balance;
  word-break: auto-phrase;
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
