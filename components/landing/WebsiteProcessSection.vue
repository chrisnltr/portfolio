<template>
  <section
    id="ablauf"
    class="wl-section wl-proc"
    aria-labelledby="website-about-title"
  >
    <div class="container-page">
      <div class="wl-about">
        <div class="wl-about__mark" aria-hidden="true">CLN</div>
        <div class="wl-about__copy">
          <h2 id="website-about-title" class="wl-h2">Wer Ihre Website umsetzt</h2>
          <p class="wl-lead">
            Ich bin Chris Leon Noltemeier. Ich plane, gestalte und programmiere
            Ihre Website selbst. Vom ersten Gespräch bis zur Übergabe haben Sie
            einen festen Ansprechpartner: mich.
          </p>
          <dl class="wl-about__facts">
            <div v-for="fact in aboutFacts" :key="fact.id" class="wl-about__fact">
              <dt>{{ fact.term }}</dt>
              <dd>{{ fact.value }}</dd>
            </div>
          </dl>
          <NuxtLink to="/lebenslauf" class="wl-link">Lebenslauf ansehen</NuxtLink>
        </div>
      </div>

      <div class="wl-steps">
        <h2 id="website-process-title" class="wl-h2 wl-steps__title">
          So läuft die Zusammenarbeit
        </h2>
        <ol class="wl-steps__list" aria-labelledby="website-process-title">
          <li v-for="(item, index) in steps" :key="item.id" class="wl-steps__item">
            <span class="wl-steps__num" aria-hidden="true">{{ index + 1 }}</span>
            <h3 class="wl-steps__name">{{ item.title }}</h3>
            <p class="wl-steps__line">
              <span class="wl-steps__who">Sie:</span> {{ item.you }}
            </p>
            <p class="wl-steps__line">
              <span class="wl-steps__who">Ich:</span> {{ item.me }}
            </p>
          </li>
        </ol>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import {
  websiteLandingAboutFacts,
  websiteLandingProcessSteps,
} from "~/data/websiteLanding";

const aboutFacts = websiteLandingAboutFacts;
const steps = websiteLandingProcessSteps;
</script>

<style scoped>
.wl-about {
  display: grid;
  gap: 1.5rem 3rem;
  align-items: start;
}

@media (min-width: 900px) {
  .wl-about {
    grid-template-columns: auto minmax(0, 1fr);
  }
}

/* Typographic stand-in for a portrait (no approved photo yet). */
.wl-about__mark {
  display: grid;
  place-items: center;
  width: clamp(6.5rem, 16vw, 11rem);
  aspect-ratio: 1;
  border-radius: 50%;
  background: var(--color-text);
  color: #fff;
  font-family: var(--font-display);
  font-size: clamp(1.6rem, 4vw, 2.75rem);
  font-weight: 800;
  letter-spacing: 0.08em;
}

.wl-about__copy {
  max-width: 44rem;
}

.wl-about__facts {
  display: grid;
  gap: 0.6rem;
  margin: 1.5rem 0 0.5rem;
}

.wl-about__fact {
  display: grid;
  gap: 0.1rem 1.5rem;
}

@media (min-width: 640px) {
  .wl-about__fact {
    grid-template-columns: 8.5rem minmax(0, 1fr);
  }
}

.wl-about__fact dt {
  font-weight: 650;
  color: var(--color-text);
}

.wl-about__fact dd {
  margin: 0;
  color: var(--color-text-muted);
}

.wl-steps {
  margin-top: clamp(3.5rem, 7vw, 5.5rem);
}

.wl-steps__list {
  list-style: none;
  margin: clamp(1.5rem, 3vw, 2.25rem) 0 0;
  padding: 0;
  display: grid;
  gap: 1.75rem;
}

@media (min-width: 720px) {
  .wl-steps__list {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 2rem 2.5rem;
  }
}

@media (min-width: 1180px) {
  .wl-steps__list {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
}

.wl-steps__item {
  position: relative;
  padding-top: 0.25rem;
}

.wl-steps__num {
  display: inline-grid;
  place-items: center;
  width: 2rem;
  height: 2rem;
  border-radius: 50%;
  background: var(--color-accent);
  color: var(--color-on-accent);
  font-family: var(--font-display);
  font-size: 0.95rem;
  font-weight: 800;
}

.wl-steps__name {
  margin: 0.75rem 0 0.5rem;
  font-family: var(--font-display);
  font-size: 1.1rem;
  font-weight: 700;
  letter-spacing: -0.015em;
}

.wl-steps__line {
  margin: 0 0 0.45rem;
  font-size: 0.96rem;
  line-height: 1.6;
  color: var(--color-text-muted);
}

.wl-steps__who {
  font-weight: 650;
  color: var(--color-text);
}
</style>
