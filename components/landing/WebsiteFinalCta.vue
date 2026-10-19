<template>
  <section
    id="abschluss"
    class="wl-final"
    aria-labelledby="website-final-cta-title"
  >
    <div class="container-page">
      <div class="wl-final__panel">
        <h2 id="website-final-cta-title" class="wl-final__title">
          Erzählen Sie mir kurz von Ihrem Vorhaben.
        </h2>
        <p class="wl-final__lead">
          Ein paar Sätze reichen. Ich melde mich persönlich, wir stimmen einen
          Termin für das Gespräch ab, und danach entscheiden Sie in Ruhe.
        </p>

        <div class="wl-final__actions">
          <NuxtLink
            :to="contactTo"
            class="wl-final__cta"
            @click="onPrimary"
          >
            Kostenloses Erstgespräch anfragen
          </NuxtLink>
          <p class="wl-final__alt">
            Lieber direkt per E-Mail:
            <a :href="`mailto:${email}`" class="wl-final__mail" @click="onEmail">{{ email }}</a>
          </p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { useAnalytics } from "~/composables/useAnalytics";
import { useWebsiteContactLink } from "~/composables/useWebsiteContactLink";
import { profile } from "~/data/profile";
import { trackWebsiteCta } from "~/utils/funnelTracking";

const { track } = useAnalytics();
const { contactTo } = useWebsiteContactLink();
const email = profile.email;

function onPrimary() {
  trackWebsiteCta(track, "final");
}

function onEmail() {
  track("email_click", { location: "website-landing-final" });
}
</script>

<style scoped>
.wl-final {
  padding-block: clamp(1rem, 3vw, 2rem) clamp(3rem, 6vw, 5rem);
}

.wl-final__panel {
  border-radius: var(--radius-lg);
  padding: clamp(1.75rem, 4.5vw, 3.5rem);
  background: var(--color-text);
  color: #f3f6fb;
}

.wl-final__title {
  margin: 0;
  max-width: 34rem;
  font-family: var(--font-display);
  font-size: clamp(1.7rem, 3.4vw, 2.6rem);
  font-weight: 750;
  line-height: 1.1;
  letter-spacing: -0.035em;
  color: #fff;
  text-wrap: balance;
}

.wl-final__lead {
  margin: 1rem 0 0;
  max-width: 38rem;
  font-size: 1.05rem;
  line-height: 1.65;
  color: #c9d3e3;
}

.wl-final__actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 1rem 2rem;
  margin-top: 1.75rem;
}

.wl-final__cta {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 48px;
  padding: 0.78rem 1.5rem;
  border-radius: 999px;
  background: #fff;
  color: var(--color-text);
  font-weight: 700;
  text-decoration: none;
  transition: background-color var(--duration) var(--ease-out);
}

.wl-final__cta:hover {
  background: #e7eefc;
}

.wl-final__cta:focus-visible,
.wl-final__mail:focus-visible {
  outline: 2px solid #fff;
  outline-offset: 3px;
}

.wl-final__alt {
  margin: 0;
  font-size: 0.95rem;
  color: #c9d3e3;
}

.wl-final__mail {
  color: #fff;
  font-weight: 600;
  text-decoration: underline;
  text-underline-offset: 0.2em;
  overflow-wrap: anywhere;
}

@media (max-width: 639px) {
  .wl-final__actions {
    flex-direction: column;
    align-items: stretch;
  }

  .wl-final__cta {
    width: 100%;
  }
}
</style>
