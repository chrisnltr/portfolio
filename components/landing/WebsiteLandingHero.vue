<template>
  <section class="wl-hero" aria-labelledby="website-landing-hero-title">
    <div class="container-page wl-hero__inner">
      <div class="wl-hero__copy">
        <p class="wl-hero__kicker">
          Website erstellen lassen für Selbstständige und kleine Unternehmen
        </p>

        <h1 id="website-landing-hero-title" class="wl-hero__title">
          Eine Website, die Ihr Angebot auf den ersten Blick erklärt.
        </h1>

        <p class="wl-hero__body">
          Ich bin Chris Noltemeier, Webentwickler aus Bad Essen. Mit Ihnen
          kläre ich Struktur und Inhalte, gestalte ein eigenes Erscheinungsbild
          und setze die Website so um, dass Interessenten Sie auch am
          Smartphone schnell verstehen und erreichen.
        </p>

        <div class="wl-hero__actions">
          <NuxtLink
            :to="contactTo"
            class="btn-cta wl-hero__cta"
            @click="onPrimary"
          >
            Kostenloses Erstgespräch anfragen
          </NuxtLink>
          <a
            href="#website-projekte"
            class="wl-hero__secondary"
            @click="onSecondary"
          >
            Arbeiten ansehen
          </a>
        </div>

        <p class="wl-hero__note">
          Sie senden eine kurze, unverbindliche Anfrage. Danach melde ich mich
          persönlich und wir vereinbaren einen Termin für ein Gespräch von etwa
          15 Minuten.
        </p>
      </div>

      <figure class="wl-hero__visual">
        <div class="wl-hero__stage">
          <div class="wl-hero__browser">
            <div class="wl-hero__browser-bar" aria-hidden="true">
              <span class="wl-hero__dots"><i /><i /><i /></span>
              <span class="wl-hero__url">ls-aktivstall.de</span>
            </div>
            <img
              class="wl-hero__browser-img"
              :src="media.desktop.src"
              :srcset="media.desktop.srcset"
              :sizes="media.desktop.sizes"
              :alt="media.desktop.alt"
              :width="media.desktop.width"
              :height="media.desktop.height"
              fetchpriority="high"
              decoding="async"
            />
          </div>
          <div class="wl-hero__phone">
            <img
              class="wl-hero__phone-img"
              :src="media.mobile.src"
              :srcset="media.mobile.srcset"
              :sizes="media.mobile.sizes"
              :alt="media.mobile.alt"
              :width="media.mobile.width"
              :height="media.mobile.height"
              decoding="async"
            />
          </div>
        </div>
        <figcaption class="wl-hero__caption">
          {{ media.caption }}
        </figcaption>
      </figure>
    </div>
  </section>
</template>

<script setup lang="ts">
import { useAnalytics } from "~/composables/useAnalytics";
import { useWebsiteContactLink } from "~/composables/useWebsiteContactLink";
import { websiteLandingHeroMedia } from "~/data/websiteLanding";
import { trackWebsiteCta } from "~/utils/funnelTracking";

const { track } = useAnalytics();
const { contactTo } = useWebsiteContactLink();
const media = websiteLandingHeroMedia;

function onPrimary() {
  trackWebsiteCta(track, "hero");
}

function onSecondary() {
  track("cta_click", {
    location: "website-landing-hero-secondary",
    service: "projects",
  });
}
</script>

<style scoped>
.wl-hero {
  padding-top: calc(var(--header-height) + clamp(1.75rem, 4vw, 3.5rem));
  padding-bottom: clamp(2.5rem, 5vw, 4.5rem);
  background:
    linear-gradient(180deg, var(--color-surface) 0%, var(--color-bg) 100%);
  border-bottom: 1px solid var(--color-border);
}

.wl-hero__inner {
  display: grid;
  gap: clamp(2.25rem, 5vw, 4rem);
  align-items: center;
}

@media (min-width: 1120px) {
  .wl-hero__inner {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  }
}

.wl-hero__copy {
  max-width: 36rem;
}

.wl-hero__kicker {
  margin: 0 0 1rem;
  font-size: 0.95rem;
  font-weight: 600;
  line-height: 1.4;
  color: var(--color-accent-ink);
}

.wl-hero__title {
  margin: 0;
  font-family: var(--font-display);
  font-size: clamp(2.15rem, 4.2vw, 3.35rem);
  font-weight: 750;
  line-height: 1.04;
  letter-spacing: -0.04em;
  color: var(--color-text);
  text-wrap: balance;
}

.wl-hero__body {
  margin: 1.25rem 0 0;
  font-size: clamp(1.02rem, 1.4vw, 1.15rem);
  line-height: 1.6;
  color: var(--color-text-muted);
  max-width: 34rem;
}

.wl-hero__actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.75rem 1.5rem;
  margin-top: 1.75rem;
}

.wl-hero__cta {
  font-size: 1rem;
  padding-inline: 1.5rem;
}

.wl-hero__secondary {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  font-weight: 600;
  color: var(--color-text);
  text-decoration: underline;
  text-decoration-color: var(--color-border-strong);
  text-underline-offset: 0.3em;
  text-decoration-thickness: 1.5px;
}

.wl-hero__secondary:hover {
  text-decoration-color: var(--color-accent);
  color: var(--color-accent-ink);
}

.wl-hero__note {
  margin: 1rem 0 0;
  max-width: 30rem;
  font-size: 0.88rem;
  line-height: 1.55;
  color: var(--color-text-muted);
}

/* Visual: real released project on desktop + phone */
.wl-hero__visual {
  margin: 0;
  min-width: 0;
}

.wl-hero__stage {
  position: relative;
  padding-right: clamp(2.5rem, 9vw, 5.5rem);
  padding-bottom: clamp(1.5rem, 4vw, 2.5rem);
}

.wl-hero__browser {
  border-radius: 12px;
  overflow: hidden;
  background: #fff;
  border: 1px solid var(--color-border-strong);
  box-shadow:
    0 1px 2px rgba(18, 26, 38, 0.06),
    0 24px 48px -20px rgba(18, 26, 38, 0.28);
}

.wl-hero__browser-bar {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  height: 2rem;
  padding-inline: 0.75rem;
  background: #eef1f5;
  border-bottom: 1px solid var(--color-border);
}

.wl-hero__dots {
  display: inline-flex;
  gap: 0.3rem;
}

.wl-hero__dots i {
  width: 0.5rem;
  height: 0.5rem;
  border-radius: 50%;
  background: #cfd6df;
}

.wl-hero__url {
  flex: 1;
  max-width: 14rem;
  padding: 0.15rem 0.6rem;
  border-radius: 6px;
  background: #fff;
  font-size: 0.72rem;
  color: var(--color-text-muted);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.wl-hero__browser-img {
  display: block;
  width: 100%;
  height: auto;
  aspect-ratio: 16 / 10;
  object-fit: cover;
}

.wl-hero__phone {
  position: absolute;
  right: 0;
  bottom: 0;
  width: clamp(6.5rem, 24%, 10.5rem);
  padding: 0.35rem;
  border-radius: 1.4rem;
  background: #121a26;
  box-shadow: 0 24px 40px -18px rgba(18, 26, 38, 0.45);
}

.wl-hero__phone-img {
  display: block;
  width: 100%;
  height: auto;
  border-radius: 1.1rem;
}

.wl-hero__caption {
  margin-top: 0.9rem;
  font-size: 0.85rem;
  line-height: 1.5;
  color: var(--color-text-muted);
}

@media (max-width: 1119px) {
  .wl-hero__visual {
    max-width: 40rem;
  }
}

@media (max-width: 639px) {
  .wl-hero__actions {
    flex-direction: column;
    align-items: stretch;
  }

  .wl-hero__cta {
    width: 100%;
  }

  .wl-hero__secondary {
    justify-content: center;
  }
}
</style>
