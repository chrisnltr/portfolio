<template>
  <section
    id="software"
    class="wl-section wl-sw"
    aria-labelledby="website-software-title"
  >
    <div class="container-page wl-sw__grid">
      <div class="wl-sw__copy">
        <p class="wl-sw__context">Ergänzend zur Website</p>
        <h2 id="website-software-title" class="wl-h2">
          Wenn Ihre Website mehr können soll
        </h2>
        <p class="wl-lead">
          Manche Abläufe passen in kein Kontaktformular. Dann entwickle ich
          individuelle Funktionen, angebunden an Ihre Website oder als eigene
          Anwendung.
        </p>

        <h3 class="wl-sw__subhead">Möglich sind zum Beispiel</h3>
        <ul class="wl-sw__list">
          <li v-for="item in software.possibilities" :key="item">{{ item }}</li>
        </ul>

        <h3 class="wl-sw__subhead">Bereits umgesetzt</h3>
        <ul class="wl-sw__refs">
          <li v-for="item in software.references" :key="item.id" class="wl-sw__ref">
            <NuxtLink :to="item.path" class="wl-sw__ref-name">{{ item.title }}</NuxtLink>
            <span class="wl-sw__ref-context">{{ item.context }}</span>
            <span class="wl-sw__ref-features">{{ item.features }}</span>
          </li>
        </ul>

        <NuxtLink
          :to="softwareContactTo"
          class="wl-sw__cta"
          @click="onCta"
        >
          Software-Projekt anfragen
        </NuxtLink>
      </div>

      <figure class="wl-sw__figure">
        <div class="wl-sw__frame">
          <img
            :src="software.image.src"
            :srcset="software.image.srcset"
            :sizes="software.image.sizes"
            :alt="software.image.alt"
            :width="software.image.width"
            :height="software.image.height"
            loading="lazy"
            decoding="async"
          />
        </div>
        <figcaption class="wl-sw__caption">{{ software.imageCaption }}</figcaption>
      </figure>
    </div>
  </section>
</template>

<script setup lang="ts">
import { useAnalytics } from "~/composables/useAnalytics";
import { useWebsiteContactLink } from "~/composables/useWebsiteContactLink";
import { websiteLandingSoftware } from "~/data/websiteLanding";
import { trackWebsiteCta } from "~/utils/funnelTracking";

const { track } = useAnalytics();
const { softwareContactTo } = useWebsiteContactLink();
const software = websiteLandingSoftware;

function onCta() {
  trackWebsiteCta(track, "software", "software");
}
</script>

<style scoped>
.wl-sw {
  background: var(--color-accent-surface);
}

.wl-sw__grid {
  display: grid;
  gap: clamp(2rem, 4vw, 3rem);
  align-items: center;
}

@media (min-width: 1024px) {
  .wl-sw__grid {
    grid-template-columns: minmax(0, 0.95fr) minmax(0, 1.05fr);
    gap: clamp(3rem, 5vw, 5rem);
  }
}

.wl-sw__context {
  margin: 0 0 0.75rem;
  font-size: 0.95rem;
  font-weight: 600;
  color: var(--color-accent-ink);
}

.wl-sw__subhead {
  margin: 1.75rem 0 0.6rem;
  font-size: 0.98rem;
  font-weight: 700;
  color: var(--color-text);
}

.wl-sw__list {
  list-style: disc;
  margin: 0;
  padding-left: 1.1rem;
  display: grid;
  gap: 0.35rem;
  line-height: 1.55;
  color: var(--color-text-muted);
}

.wl-sw__list li::marker {
  color: var(--color-accent);
}

.wl-sw__refs {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 0.9rem;
}

.wl-sw__ref {
  display: grid;
  gap: 0.1rem;
  padding-left: 0.9rem;
  border-left: 2px solid var(--color-accent);
}

.wl-sw__ref-name {
  font-weight: 700;
  color: var(--color-text);
  text-decoration: underline;
  text-decoration-color: rgba(18, 26, 38, 0.25);
  text-underline-offset: 0.2em;
  width: fit-content;
}

.wl-sw__ref-name:hover {
  color: var(--color-accent-ink);
  text-decoration-color: currentColor;
}

.wl-sw__ref-context {
  font-size: 0.88rem;
  font-weight: 600;
  color: var(--color-text);
}

.wl-sw__ref-features {
  font-size: 0.93rem;
  line-height: 1.55;
  color: var(--color-text-muted);
}

.wl-sw__cta {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 48px;
  margin-top: 1.75rem;
  padding: 0.7rem 1.35rem;
  border-radius: 999px;
  border: 1.5px solid var(--color-accent-ink);
  background: #fff;
  color: var(--color-accent-ink);
  font-weight: 650;
  text-decoration: none;
  transition:
    background-color var(--duration) var(--ease-out),
    color var(--duration) var(--ease-out);
}

.wl-sw__cta:hover {
  background: var(--color-accent-ink);
  color: #fff;
}

.wl-sw__figure {
  margin: 0;
  min-width: 0;
  max-width: 32rem;
  justify-self: center;
}

.wl-sw__frame {
  border-radius: 12px;
  overflow: hidden;
  background: #fff;
  border: 1px solid var(--color-border-strong);
  box-shadow: 0 24px 48px -24px rgba(18, 26, 38, 0.3);
}

.wl-sw__frame img {
  display: block;
  width: 100%;
  height: auto;
}

.wl-sw__caption {
  margin-top: 0.8rem;
  font-size: 0.85rem;
  line-height: 1.5;
  color: var(--color-text-muted);
}

@media (max-width: 639px) {
  .wl-sw__cta {
    width: 100%;
  }
}
</style>
