<template>
  <section
    :id="sectionId"
    ref="root"
    class="section-pad services"
  >
    <div class="container-page">
      <header class="services__header reveal">
        <p class="section-label">{{ resolvedEyebrow }}</p>
        <h2 class="services__title">
          <span class="services__title-lead">{{ resolvedTitle }}</span>
          <span class="services__title-accent">{{ resolvedTitleAccent }}</span>
          <span class="services__title-tail">{{ resolvedTitleAfter }}</span>
        </h2>
        <p class="services__lead">{{ resolvedSubtitle }}</p>
      </header>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed } from "vue";
import { useI18n } from "~/composables/useI18n";
import { useRevealGroup } from "~/composables/useReveal";

const props = withDefaults(
  defineProps<{
    sectionId?: string;
    eyebrow?: string;
    title?: string;
    titleAccent?: string;
    titleAfter?: string;
    subtitle?: string;
  }>(),
  {
    sectionId: "services",
  },
);

const { messages } = useI18n();
const { root } = useRevealGroup();

const resolvedEyebrow = computed(
  () => props.eyebrow ?? messages.value.services.eyebrow,
);
const resolvedTitle = computed(
  () => props.title ?? messages.value.services.title,
);
const resolvedTitleAccent = computed(
  () => props.titleAccent ?? messages.value.services.titleAccent,
);
const resolvedTitleAfter = computed(
  () => props.titleAfter ?? messages.value.services.titleAfter,
);
const resolvedSubtitle = computed(
  () => props.subtitle ?? messages.value.services.subtitle,
);
</script>

<style scoped>
.services.section-pad {
  background: transparent;
  padding-block: var(--section-space) clamp(1.5rem, 3vw, 2.25rem);
}

.services__header {
  text-align: center;
  max-width: min(48rem, 100%);
  margin-inline: auto;
  margin-bottom: clamp(2rem, 4vw, 2.75rem);
}

.services__title {
  margin: 0 auto;
  max-width: min(48rem, 100%);
  font-family: var(--font-display);
  font-size: clamp(1.85rem, 3.4vw, 2.65rem);
  font-weight: 750;
  letter-spacing: -0.03em;
  line-height: 1.1;
  color: var(--color-text);
}

.services__title-accent {
  color: var(--color-accent);
}

@media (min-width: 640px) {
  .services__title-accent {
    white-space: nowrap;
  }
}

@media (min-width: 900px) {
  .services__title-lead {
    display: block;
  }
}

.services__lead {
  margin: 0.85rem auto 0;
  max-width: var(--measure);
  font-size: 1.05rem;
  line-height: 1.65;
  color: var(--color-text-muted);
  text-wrap: pretty;
}

@media (max-width: 767px) {
  .services__title {
    font-size: clamp(1.625rem, 7vw, 1.875rem);
    line-height: 1.2;
  }

  .services__lead {
    margin-top: 0.7rem;
    font-size: 1rem;
  }
}
</style>
