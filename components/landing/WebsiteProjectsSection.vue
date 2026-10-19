<template>
  <section
    id="website-projekte"
    class="wl-section wl-ref"
    aria-labelledby="website-ref-title"
  >
    <div class="container-page">
      <header class="wl-ref__head">
        <h2 id="website-ref-title" class="wl-h2">
          Ein Beispiel aus der Praxis: {{ reference.title }}
        </h2>
        <p class="wl-lead">
          {{ reference.subtitle }}, live unter {{ reference.externalLabel }}.
          So lief das Projekt ab.
        </p>
      </header>

      <ol class="wl-ref__steps">
        <li v-for="item in reference.steps" :key="item.id" class="wl-ref__step">
          <h3 class="wl-ref__step-title">{{ item.title }}</h3>
          <p class="wl-ref__step-text">{{ item.text }}</p>
        </li>
      </ol>

      <div class="wl-ref__links">
        <NuxtLink :to="reference.caseStudyPath" class="wl-link">
          Projekt im Detail ansehen
        </NuxtLink>
        <a
          :href="reference.externalUrl"
          class="wl-link"
          target="_blank"
          rel="noopener noreferrer"
          @click="onExternal"
        >
          {{ reference.externalLabel }} öffnen
          <span class="sr-only">(öffnet in neuem Tab)</span>
        </a>
      </div>

      <div class="wl-ref__transfer">
        <div>
          <h3 class="wl-ref__transfer-title">{{ reference.transferTitle }}</h3>
          <p class="wl-ref__transfer-text">{{ reference.transferText }}</p>
        </div>
        <NuxtLink :to="contactTo" class="btn-cta wl-ref__cta" @click="onCta">
          Kostenloses Erstgespräch anfragen
        </NuxtLink>
      </div>

      <div class="wl-ref__more">
        <h3 class="wl-ref__more-title">Weitere Arbeiten</h3>
        <ul class="wl-ref__more-list">
          <li v-for="item in moreWork" :key="item.id" class="wl-ref__more-item">
            <NuxtLink :to="item.path" class="wl-ref__more-link">
              <span class="wl-ref__more-name">{{ item.title }}</span>
              <span class="wl-ref__more-desc">{{ item.description }}</span>
              <span class="wl-ref__more-status">{{ item.status }}</span>
            </NuxtLink>
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { useAnalytics } from "~/composables/useAnalytics";
import { useWebsiteContactLink } from "~/composables/useWebsiteContactLink";
import {
  websiteLandingMoreWork,
  websiteLandingReference,
} from "~/data/websiteLanding";
import { trackWebsiteCta } from "~/utils/funnelTracking";

const { track } = useAnalytics();
const { contactTo } = useWebsiteContactLink();
const reference = websiteLandingReference;
const moreWork = websiteLandingMoreWork;

function onCta() {
  trackWebsiteCta(track, "projects");
}

function onExternal() {
  track("external_project_click", {
    project: reference.id,
    location: "website-landing-reference",
  });
}
</script>

<style scoped>
.wl-ref {
  padding-top: clamp(2.75rem, 5vw, 4.5rem);
}

.wl-ref__head {
  max-width: 44rem;
}

.wl-ref__steps {
  list-style: none;
  counter-reset: ref-step;
  margin: clamp(2rem, 4vw, 3rem) 0 0;
  padding: 0;
  display: grid;
  gap: 1.75rem;
}

@media (min-width: 900px) {
  .wl-ref__steps {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: clamp(1.5rem, 3vw, 2.75rem);
  }
}

.wl-ref__step {
  counter-increment: ref-step;
  position: relative;
  padding-top: 1.1rem;
  border-top: 2px solid var(--color-text);
}

.wl-ref__step:last-child {
  border-top-color: var(--color-accent);
}

.wl-ref__step-title {
  margin: 0;
  font-family: var(--font-display);
  font-size: 1.1rem;
  font-weight: 700;
  letter-spacing: -0.015em;
  color: var(--color-text);
}

.wl-ref__step-title::before {
  content: counter(ref-step) ". ";
  color: var(--color-text-subtle);
}

.wl-ref__step-text {
  margin: 0.55rem 0 0;
  font-size: 0.98rem;
  line-height: 1.65;
  color: var(--color-text-muted);
}

.wl-ref__links {
  display: flex;
  flex-wrap: wrap;
  gap: 0.25rem 1.75rem;
  margin-top: 1.5rem;
}

.wl-ref__transfer {
  display: grid;
  gap: 1.25rem;
  align-items: center;
  margin-top: clamp(2.5rem, 5vw, 3.5rem);
  padding: clamp(1.4rem, 3vw, 2rem);
  border-radius: var(--radius-lg);
  background: var(--color-surface);
  border: 1px solid var(--color-border);
}

@media (min-width: 900px) {
  .wl-ref__transfer {
    grid-template-columns: minmax(0, 1fr) auto;
    gap: 2.5rem;
  }
}

.wl-ref__transfer-title {
  margin: 0;
  font-family: var(--font-display);
  font-size: 1.2rem;
  font-weight: 700;
  letter-spacing: -0.02em;
}

.wl-ref__transfer-text {
  margin: 0.5rem 0 0;
  max-width: 44rem;
  line-height: 1.65;
  color: var(--color-text-muted);
}

@media (max-width: 639px) {
  .wl-ref__cta {
    width: 100%;
  }
}

.wl-ref__more {
  margin-top: clamp(2rem, 4vw, 2.75rem);
}

.wl-ref__more-title {
  margin: 0 0 0.5rem;
  font-size: 0.95rem;
  font-weight: 650;
  color: var(--color-text);
}

.wl-ref__more-list {
  list-style: none;
  margin: 0;
  padding: 0;
  border-top: 1px solid var(--color-border);
}

.wl-ref__more-item {
  border-bottom: 1px solid var(--color-border);
}

.wl-ref__more-link {
  display: grid;
  gap: 0.15rem 1.5rem;
  padding: 0.9rem 0.25rem;
  color: inherit;
  text-decoration: none;
}

@media (min-width: 720px) {
  .wl-ref__more-link {
    grid-template-columns: 11rem minmax(0, 1fr) auto;
    align-items: baseline;
  }
}

.wl-ref__more-link:hover .wl-ref__more-name {
  color: var(--color-accent-ink);
  text-decoration: underline;
  text-underline-offset: 0.2em;
}

.wl-ref__more-name {
  font-weight: 650;
  color: var(--color-text);
}

.wl-ref__more-desc {
  color: var(--color-text-muted);
  font-size: 0.95rem;
}

.wl-ref__more-status {
  font-size: 0.85rem;
  color: var(--color-text-muted);
}
</style>
