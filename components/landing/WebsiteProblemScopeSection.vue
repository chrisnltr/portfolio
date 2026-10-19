<template>
  <section
    id="leistungen"
    class="wl-section wl-scope"
    aria-labelledby="website-scope-title"
  >
    <div class="container-page">
      <div class="wl-scope__grid">
        <header class="wl-scope__head">
          <h2 id="website-scope-title" class="wl-h2">Was Sie bekommen</h2>
          <p class="wl-lead">
            Darauf ist jedes Website-Projekt bei mir ausgerichtet. Was darüber
            hinaus sinnvoll ist, klären wir im Gespräch.
          </p>
        </header>

        <dl class="wl-scope__list">
          <div v-for="item in deliverables" :key="item.id" class="wl-scope__item">
            <dt class="wl-scope__term">{{ item.title }}</dt>
            <dd class="wl-scope__desc">{{ item.text }}</dd>
          </div>
        </dl>
      </div>

      <section class="wl-costs" aria-labelledby="website-costs-title">
        <h3 id="website-costs-title" class="wl-costs__title">
          Wovon die Kosten abhängen
        </h3>
        <div class="wl-costs__cols">
          <div v-for="group in costGroups" :key="group.id" class="wl-costs__col">
            <h4 class="wl-costs__col-title">{{ group.title }}</h4>
            <ul class="wl-costs__items">
              <li v-for="entry in group.items" :key="entry">{{ entry }}</li>
            </ul>
          </div>
        </div>
        <div class="wl-costs__foot">
          <p class="wl-costs__note">{{ costNote }}</p>
          <NuxtLink :to="contactTo" class="btn-cta wl-costs__cta" @click="onCta">
            Kostenloses Erstgespräch anfragen
          </NuxtLink>
        </div>
      </section>
    </div>
  </section>
</template>

<script setup lang="ts">
import { useAnalytics } from "~/composables/useAnalytics";
import { useWebsiteContactLink } from "~/composables/useWebsiteContactLink";
import {
  websiteLandingCostGroups,
  websiteLandingCostNote,
  websiteLandingDeliverables,
} from "~/data/websiteLanding";
import { trackWebsiteCta } from "~/utils/funnelTracking";

const { track } = useAnalytics();
const { contactTo } = useWebsiteContactLink();
const deliverables = websiteLandingDeliverables;
const costGroups = websiteLandingCostGroups;
const costNote = websiteLandingCostNote;

function onCta() {
  trackWebsiteCta(track, "pricing");
}
</script>

<style scoped>
.wl-scope {
  background: var(--color-surface);
  border-block: 1px solid var(--color-border);
}

.wl-scope__grid {
  display: grid;
  gap: 2rem;
}

@media (min-width: 960px) {
  .wl-scope__grid {
    grid-template-columns: minmax(0, 0.8fr) minmax(0, 1.2fr);
    gap: clamp(2.5rem, 5vw, 5rem);
    align-items: start;
  }

  .wl-scope__head {
    position: sticky;
    top: calc(var(--header-height) + 2rem);
  }
}

.wl-scope__list {
  margin: 0;
  border-top: 1px solid var(--color-border-strong);
}

.wl-scope__item {
  display: grid;
  gap: 0.3rem 2rem;
  padding: 1.15rem 0;
  border-bottom: 1px solid var(--color-border);
}

@media (min-width: 640px) {
  .wl-scope__item {
    grid-template-columns: 13rem minmax(0, 1fr);
  }
}

.wl-scope__term {
  font-family: var(--font-display);
  font-size: 1.05rem;
  font-weight: 700;
  letter-spacing: -0.015em;
  color: var(--color-text);
}

.wl-scope__desc {
  margin: 0;
  line-height: 1.65;
  color: var(--color-text-muted);
}

.wl-costs {
  margin-top: clamp(3rem, 6vw, 4.5rem);
  padding: clamp(1.5rem, 3.5vw, 2.5rem);
  border-radius: var(--radius-lg);
  background: var(--color-bg);
  border: 1px solid var(--color-border);
}

.wl-costs__title {
  margin: 0;
  font-family: var(--font-display);
  font-size: clamp(1.3rem, 2.2vw, 1.6rem);
  font-weight: 750;
  letter-spacing: -0.03em;
}

.wl-costs__cols {
  display: grid;
  gap: 1.5rem;
  margin-top: 1.5rem;
}

@media (min-width: 820px) {
  .wl-costs__cols {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 2rem;
  }

  .wl-costs__col + .wl-costs__col {
    border-left: 1px solid var(--color-border-strong);
    padding-left: 2rem;
  }
}

.wl-costs__col-title {
  margin: 0 0 0.6rem;
  font-size: 0.98rem;
  font-weight: 700;
  color: var(--color-text);
}

.wl-costs__items {
  list-style: disc;
  margin: 0;
  padding-left: 1.1rem;
  display: grid;
  gap: 0.4rem;
  color: var(--color-text-muted);
  line-height: 1.5;
}

.wl-costs__items li::marker {
  color: var(--color-accent);
}

.wl-costs__foot {
  display: grid;
  gap: 1.25rem;
  align-items: center;
  margin-top: 1.75rem;
  padding-top: 1.5rem;
  border-top: 1px solid var(--color-border-strong);
}

@media (min-width: 900px) {
  .wl-costs__foot {
    grid-template-columns: minmax(0, 1fr) auto;
    gap: 2.5rem;
  }
}

.wl-costs__note {
  margin: 0;
  max-width: 46rem;
  line-height: 1.65;
  color: var(--color-text);
}

@media (max-width: 639px) {
  .wl-costs__cta {
    width: 100%;
  }
}
</style>
