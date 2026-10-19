<template>
  <header
    class="fixed top-0 left-0 right-0 z-50 site-header"
    :class="{ 'is-scrolled': scrolled }"
  >
    <div class="container-page header-inner">
      <nav class="header-nav" :aria-label="messages.nav.ariaLabel">
        <NuxtLink to="/" class="brand-mark" @click="onBrandClick">
          <span class="brand-mark__sigil">{{ messages.nav.brandMark }}</span>
        </NuxtLink>

        <div v-if="isWebsiteLandingPage" class="header-desktop landing-nav">
          <a
            v-for="item in landingNavItems"
            :key="item.hash"
            :href="`#${item.hash}`"
            class="landing-nav__link"
          >
            {{ item.label }}
          </a>
          <NuxtLink :to="contactTo" class="nav-cta" @click="trackLandingContactNav">
            Erstgespräch anfragen
          </NuxtLink>
        </div>

        <div v-else class="header-desktop">
          <GooeyNav
            :items="gooeyNavItems"
            :active-index="activeGooeyIndex"
            :particle-count="8"
            :time-variance="200"
            color-scheme="blue"
            :aria-label="messages.nav.ariaLabel"
            @navigate="onGooeyNavigate"
          />
        </div>

        <NuxtLink
          v-if="isWebsiteLandingPage && !mobileMenuOpen"
          :to="contactTo"
          class="nav-cta header-quick-cta"
          @click="trackLandingContactNav"
        >
          Anfragen
        </NuxtLink>

        <button
          ref="menuToggleRef"
          type="button"
          class="header-menu-btn"
          :aria-expanded="mobileMenuOpen"
          aria-controls="mobile-nav"
          :aria-label="mobileMenuOpen ? messages.nav.menuClose : messages.nav.menuToggle"
          @click="toggleMobileMenu"
        >
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path
              v-if="!mobileMenuOpen"
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="1.75"
              d="M4 7h16M4 12h16M4 17h16"
            />
            <path
              v-else
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="1.75"
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>
      </nav>

      <div
        v-if="mobileMenuOpen"
        id="mobile-nav"
        ref="mobileNavRef"
        class="header-mobile"
      >
        <template v-if="isWebsiteLandingPage">
          <a
            v-for="item in landingNavItems"
            :key="item.hash"
            :href="`#${item.hash}`"
            class="nav-link header-mobile-link"
            @click="closeMobileMenu()"
          >
            {{ item.label }}
          </a>
        </template>
        <template v-else>
          <a
            v-for="item in navItems"
            :key="item.id"
            :href="sectionHref(item.hash)"
            class="nav-link header-mobile-link"
            :class="{ 'is-active': activeSection === item.hash }"
            @click="onMobileSectionNav($event, item.hash)"
          >
            {{ item.label }}
          </a>
        </template>

        <NuxtLink
          :to="contactTo"
          class="nav-cta header-mobile-cta"
          :class="{ 'is-active': isContactPage }"
          @click="
            trackLandingContactNav();
            closeMobileMenu();
          "
        >
          {{ isWebsiteLandingPage ? "Erstgespräch anfragen" : messages.nav.contact }}
        </NuxtLink>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from "vue";
import GooeyNav from "~/components/effects/GooeyNav.vue";
import { useAnalytics } from "~/composables/useAnalytics";
import { useI18n } from "~/composables/useI18n";
import {
  focusWithoutScroll,
  lockBodyScroll,
  unlockBodyScroll,
} from "~/composables/useScrollLock";
import { contactPath, mainNavItems, paths } from "~/data/navigation";
import { trackWebsiteCta } from "~/utils/funnelTracking";
import { websiteContactQuery } from "~/utils/marketingAttribution";

const mobileMenuOpen = ref(false);
const scrolled = ref(false);
const activeSection = ref("");
const scrollNavLock = ref<string | null>(null);
let scrollNavLockTimer: number | null = null;
const menuToggleRef = ref<HTMLButtonElement | null>(null);
const mobileNavRef = ref<HTMLElement | null>(null);
const route = useRoute();

const { messages } = useI18n();
const { track } = useAnalytics();

const isHomePage = computed(() => {
  const path = route.path.replace(/\/$/, "") || "/";
  return path === "/";
});

const isContactPage = computed(() => {
  const path = route.path.replace(/\/$/, "") || "/";
  return path === contactPath;
});

const isWebsiteLandingPage = computed(() => {
  const path = route.path.replace(/\/$/, "") || "/";
  return path === paths.websiteLanding;
});

/** From the website landing page, keep funnel preselect + Ads/UTM params. */
const contactTo = computed(() =>
  isWebsiteLandingPage.value
    ? {
        path: contactPath,
        query: websiteContactQuery(
          route.query as Record<string, string | string[] | undefined>,
        ),
      }
    : contactPath,
);

/** In-page sections of /website-erstellen-lassen (no "Startseite" highlight there). */
const landingNavItems = [
  { hash: "website-projekte", label: "Arbeiten" },
  { hash: "leistungen", label: "Leistungen & Kosten" },
  { hash: "ablauf", label: "Ablauf" },
  { hash: "faq", label: "Fragen" },
] as const;

const sectionHref = (hash: string) => {
  if (isHomePage.value) return `#${hash}`;
  return `/#${hash}`;
};

const navItems = computed(() =>
  mainNavItems.map((item) => ({
    id: item.id,
    hash: item.hash,
    label: messages.value.nav[item.id],
  })),
);

const gooeyNavItems = computed(() => [
  {
    id: "home",
    label: messages.value.nav.home,
    href: sectionHref("home"),
  },
  {
    id: "projects",
    label: messages.value.nav.projects,
    href: sectionHref("projects"),
  },
  {
    id: "contact",
    label: messages.value.nav.contact,
    href:
      typeof contactTo.value === "string"
        ? contactTo.value
        : `${contactTo.value.path}?${new URLSearchParams(
            contactTo.value.query,
          ).toString()}`,
    variant: "contact" as const,
  },
]);

const gooeyHashes = ["home", "projects", "contact"] as const;

const activeGooeyIndex = computed(() => {
  if (isContactPage.value) return 2;
  const current = activeSection.value || "home";
  const index = gooeyHashes.indexOf(current as (typeof gooeyHashes)[number]);
  return index >= 0 ? index : 0;
});

let contactNavTimer: number | null = null;

function trackLandingContactNav() {
  if (isWebsiteLandingPage.value) {
    trackWebsiteCta(track, "header");
  }
}

function onGooeyNavigate(index: number, event: MouseEvent) {
  const hash = gooeyHashes[index];
  if (hash === "contact") {
    event.preventDefault();
    closeMobileMenu();
    if (isContactPage.value) return;
    trackLandingContactNav();
    // Let the gooey pill + particles finish before leaving the page.
    if (contactNavTimer !== null) window.clearTimeout(contactNavTimer);
    contactNavTimer = window.setTimeout(() => {
      contactNavTimer = null;
      navigateTo(contactTo.value);
    }, 320);
    return;
  }
  if (contactNavTimer !== null) {
    window.clearTimeout(contactNavTimer);
    contactNavTimer = null;
  }
  onSectionNav(event, hash);
}

const trackedHashes = computed(() => mainNavItems.map((i) => i.hash));

const menuScrollLocked = ref(false);

const setBodyScrollLock = (locked: boolean) => {
  if (!import.meta.client) return;
  if (locked && !menuScrollLocked.value) {
    lockBodyScroll();
    menuScrollLocked.value = true;
    return;
  }
  if (!locked && menuScrollLocked.value) {
    unlockBodyScroll();
    menuScrollLocked.value = false;
  }
};

const toggleMobileMenu = () => {
  mobileMenuOpen.value = !mobileMenuOpen.value;
};

const closeMobileMenu = (returnFocus = false) => {
  if (!mobileMenuOpen.value) return;
  mobileMenuOpen.value = false;
  if (returnFocus) {
    nextTick(() => focusWithoutScroll(menuToggleRef.value));
  }
};

function setScrollNavLock(hash: string) {
  scrollNavLock.value = hash;
  if (scrollNavLockTimer !== null) window.clearTimeout(scrollNavLockTimer);
  scrollNavLockTimer = window.setTimeout(() => {
    scrollNavLock.value = null;
    scrollNavLockTimer = null;
    onScroll();
  }, 900);
}

function scrollToSection(hash: string) {
  if (!import.meta.client) return;

  activeSection.value = hash;
  setScrollNavLock(hash);

  if (hash === "home") {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
    return;
  }

  const el = document.getElementById(hash);
  if (!el) return;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  el.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
}

function onBrandClick(event: MouseEvent) {
  closeMobileMenu();
  if (!isHomePage.value) return;
  event.preventDefault();
  history.pushState(null, "", "/");
  scrollToSection("home");
}

function onSectionNav(event: MouseEvent, hash: string) {
  if (!isHomePage.value) return;
  event.preventDefault();
  history.pushState(null, "", hash === "home" ? "/" : `#${hash}`);
  scrollToSection(hash);
}

function onMobileSectionNav(event: MouseEvent, hash: string) {
  closeMobileMenu();
  onSectionNav(event, hash);
}

const focusableSelector =
  'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

const onKeydown = (event: KeyboardEvent) => {
  if (event.key === "Escape") {
    closeMobileMenu(true);
    return;
  }

  if (!mobileMenuOpen.value || event.key !== "Tab" || !mobileNavRef.value) return;

  const panel = mobileNavRef.value;
  const toggle = menuToggleRef.value;
  const focusables = [
    ...(toggle ? [toggle] : []),
    ...Array.from(panel.querySelectorAll<HTMLElement>(focusableSelector)),
  ];
  if (focusables.length === 0) return;

  const first = focusables[0];
  const last = focusables[focusables.length - 1];
  const active = document.activeElement as HTMLElement | null;

  if (event.shiftKey && active === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && active === last) {
    event.preventDefault();
    first.focus();
  }
};

const onScroll = () => {
  scrolled.value = window.scrollY > 8;
  if (!isHomePage.value) return;

  if (scrollNavLock.value) {
    activeSection.value = scrollNavLock.value;
    return;
  }

  const sections = trackedHashes.value;
  const probeY = Math.min(window.innerHeight * 0.32, 180);
  const home = document.getElementById("home");
  if (home && home.getBoundingClientRect().bottom > probeY + 80 && window.scrollY < 120) {
    activeSection.value = "home";
    return;
  }

  let current = "home";
  for (const id of sections) {
    const el = document.getElementById(id);
    if (!el) continue;
    if (el.getBoundingClientRect().top <= probeY) current = id;
  }
  activeSection.value = current;
};

watch(mobileMenuOpen, async (open) => {
  setBodyScrollLock(open);
  if (open) {
    await nextTick();
    focusWithoutScroll(mobileNavRef.value?.querySelector<HTMLElement>("a"));
  }
});

onMounted(() => {
  window.addEventListener("keydown", onKeydown);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
});

onUnmounted(() => {
  window.removeEventListener("keydown", onKeydown);
  window.removeEventListener("scroll", onScroll);
  if (scrollNavLockTimer !== null) window.clearTimeout(scrollNavLockTimer);
  if (contactNavTimer !== null) window.clearTimeout(contactNavTimer);
  setBodyScrollLock(false);
});
</script>

<style scoped>
.header-inner {
  min-height: var(--header-height);
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.header-nav {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  min-width: 0;
  min-height: calc(var(--header-height) - 1px);
}

.brand-mark {
  display: inline-flex;
  align-items: center;
  flex-shrink: 0;
  text-decoration: none;
  line-height: 1;
  padding: 0.35rem 0;
  border-radius: 4px;
  min-height: 2.75rem;
}

.brand-mark__sigil {
  font-family: var(--font-display);
  font-size: 1.25rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  color: var(--color-accent);
}

.brand-mark:hover .brand-mark__sigil {
  color: var(--color-accent-hover);
}

.header-desktop {
  display: none;
  align-items: center;
  gap: 1.75rem;
  min-width: 0;
}

.landing-nav {
  gap: 0.25rem;
}

.landing-nav__link {
  display: inline-flex;
  align-items: center;
  min-height: 2.75rem;
  padding: 0 0.7rem;
  border-radius: 999px;
  font-size: 0.92rem;
  font-weight: 550;
  color: var(--color-text-muted);
  text-decoration: none;
  white-space: nowrap;
}

.landing-nav__link:hover {
  color: var(--color-text);
  background: rgba(18, 26, 38, 0.05);
}

.landing-nav .nav-cta {
  margin-left: 0.6rem;
}

.header-quick-cta {
  margin-left: auto;
  height: 2.5rem;
  padding: 0 0.95rem;
  font-size: 0.88rem;
}

@media (max-width: 899px) {
  .landing-nav__link {
    padding: 0 0.5rem;
    font-size: 0.88rem;
  }
}

.header-menu-btn {
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 2.75rem;
  height: 2.75rem;
  min-width: 2.75rem;
  min-height: 2.75rem;
  padding: 0;
  border: 0;
  border-radius: 8px;
  background: transparent;
  color: var(--color-text-muted);
  cursor: pointer;
}

.header-menu-btn:hover {
  color: var(--color-text);
  background: rgba(18, 26, 38, 0.05);
}

.header-mobile {
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
  padding: 0.65rem 0 1rem;
  border-top: 1px solid var(--color-border);
}

@media (min-width: 768px) {
  .header-desktop {
    display: flex;
  }

  .header-menu-btn,
  .header-mobile,
  .header-quick-cta {
    display: none !important;
  }
}

@media (max-width: 767px) {
  .header-inner {
    min-height: var(--header-height);
  }

  .header-nav {
    min-height: var(--header-height);
  }

  .header-mobile {
    padding: 0.5rem 0 0.85rem;
  }

  .header-mobile-cta {
    min-height: 2.75rem;
    height: auto;
  }
}

.header-mobile-link {
  display: flex;
  align-items: center;
  min-height: 2.75rem;
  font-size: 1rem;
  padding-block: 0.55rem;
}

.header-mobile-link.is-active::after {
  display: none;
}

.header-mobile-cta {
  margin-top: 0.55rem;
  width: 100%;
}

.nav-cta {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 2.5rem;
  padding: 0 1.1rem;
  border-radius: 999px;
  background: linear-gradient(180deg, #3b72ff 0%, #2f66ff 55%, #2554db 100%);
  color: #ffffff;
  font-size: 0.9rem;
  font-weight: 650;
  text-decoration: none;
  line-height: 1;
  border: 1px solid rgba(47, 102, 255, 0.28);
  white-space: nowrap;
  cursor: pointer;
  box-shadow:
    0 1px 0 rgba(255, 255, 255, 0.22) inset,
    0 8px 20px rgba(47, 102, 255, 0.22);
  transition:
    background var(--duration-fast) var(--ease-out),
    box-shadow var(--duration-fast) var(--ease-out),
    transform var(--duration-fast) var(--ease-out);
}

.nav-cta:hover {
  background: linear-gradient(180deg, #4b7cff 0%, #3b72ff 55%, #2f66ff 100%);
  transform: translateY(-1px);
  box-shadow:
    0 1px 0 rgba(255, 255, 255, 0.24) inset,
    0 12px 26px rgba(47, 102, 255, 0.28);
}

.nav-cta:active {
  transform: translateY(0);
}

.nav-cta:focus-visible {
  outline: 2px solid #93b0ff;
  outline-offset: 2px;
}
</style>
