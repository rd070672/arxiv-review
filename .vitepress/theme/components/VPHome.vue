<script setup lang="ts">
import { VPHomeHero } from 'vitepress/theme'
</script>

<template>
  <main class="VPHome">
    <div class="home-hero-background">
      <VPHomeHero />
    </div>
    <div class="home-articles vp-doc">
      <Content />
    </div>
  </main>
</template>

<style scoped>
.home-hero-background {
  min-height: clamp(740px, 100svh, 848px);
  background:
    linear-gradient(180deg, rgb(0 0 0 / 24%), transparent 35%, transparent 55%, #101010),
    linear-gradient(90deg, rgb(0 0 0 / 50%), transparent 65%),
    #101010 url('../images/back.jpg') 60% 80% / cover;
}
@media (max-width: 959px) {
  .home-hero-background {
    min-height: clamp(520px, 72svh, 740px);
    background-position: center, center, 66% center;
  }
}
@media (max-width: 639px) {
  .home-hero-background {
    /* Keep the bright center below the buttons on short screens. */
    background-size: auto, auto, auto max(700px, 113%);
    background-position: center, center, 66% top;
  }
}
.home-hero-background :deep(.VPHomeHero) {
  --vp-button-brand-bg: #2449bd;
  --vp-button-brand-hover-bg: #3058d1;
  --vp-button-brand-active-bg: #19399f;
  --vp-button-brand-text: white;
  --vp-button-brand-hover-text: white;
  --vp-button-brand-active-text: white;
  --vp-button-alt-bg: #353535;
  --vp-button-alt-hover-bg: #484848;
  --vp-button-alt-active-bg: #282828;
  --vp-button-alt-text: white;
  --vp-button-alt-hover-text: white;
  --vp-button-alt-active-text: white;
  padding-top: calc(var(--vp-nav-height) + var(--vp-layout-top-height, 0px) + clamp(44px, 6vw, 80px));
  padding-bottom: clamp(32px, 4vw, 52px);
}
.home-hero-background :deep(.heading .text) {
  margin-top: 1lh;
}
.home-hero-background :deep(.heading),
.home-hero-background :deep(.tagline) {
  color: white;
  text-shadow: 0 1px 6px rgb(0 0 0 / 45%);
}
@media (max-width: 479px) {
  .home-hero-background :deep(.tagline) { font-size: min(18px, 5.1vw); }
  .home-hero-background :deep(.actions) {
    display: grid;
    grid-template-columns: 1fr .68fr 1.08fr;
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
  --vp-c-text-2: #eaeaea;
  --vp-c-brand-1: white;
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
.home-articles :deep(.recent-articles .field-badge) {
  color: var(--vp-c-text-1);
  background: var(--vp-c-default-soft);
  border-color: var(--vp-c-divider);
}
.home-articles :deep(.more-articles) {
  clear: both;
  margin-top: 16px;
}
.home-articles :deep(.more-articles > summary) {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  min-height: 44px;
  border-radius: 8px;
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
  font-size: .95rem;
  font-weight: 600;
  cursor: pointer;
  list-style: none;
}
.home-articles :deep(.more-articles > summary:hover) {
  color: var(--vp-c-brand-2);
}
.home-articles :deep(.more-articles > summary::-webkit-details-marker),
.home-articles :deep(.more-articles:not([open]) > summary span:last-child),
.home-articles :deep(.more-articles[open] > summary span:first-child) {
  display: none;
}
.home-articles :deep(.more-articles > summary::after) {
  content: '';
  width: 8px;
  height: 8px;
  border: solid currentColor;
  border-width: 0 2px 2px 0;
  transform: translateY(-2px) rotate(45deg);
}
.home-articles :deep(.more-articles[open] > summary::after) {
  transform: translateY(2px) rotate(225deg);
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
