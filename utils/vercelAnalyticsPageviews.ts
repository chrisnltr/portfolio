export type VercelPageviewLocation = {
  path: string;
  fullPath: string;
  params: Record<string, string | string[]>;
};

/** Query keys that may reach Vercel Analytics (campaign context, no identifiers). */
const VERCEL_ALLOWED_QUERY_KEYS = new Set([
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
  "projekt",
]);

/**
 * Strip click IDs (gclid, gbraid, wbraid, fbclid …), unknown query keys and
 * the hash from URLs sent to Vercel Analytics. Returns the input unchanged if
 * it cannot be parsed, so analytics never breaks navigation.
 */
export function sanitizeVercelUrl(url: string): string {
  try {
    const parsed = new URL(url);
    const kept = new URLSearchParams();
    parsed.searchParams.forEach((value, key) => {
      if (VERCEL_ALLOWED_QUERY_KEYS.has(key.toLowerCase())) kept.append(key, value);
    });
    const query = kept.toString();
    return `${parsed.origin}${parsed.pathname}${query ? `?${query}` : ""}`;
  } catch {
    return url;
  }
}

/** Dedupe key: path + query; in-page anchor jumps (#hash) are not new pageviews. */
export function pageviewKey(fullPath: string): string {
  const hashIndex = fullPath.indexOf("#");
  return hashIndex >= 0 ? fullPath.slice(0, hashIndex) : fullPath;
}

type VercelPageviewDependencies = {
  inject: () => void;
  sendPageview: (location: VercelPageviewLocation) => void;
};

/**
 * Coordinates consent, Nuxt hydration and router navigation for Vercel views.
 * The controller deliberately owns no Vue lifecycle hooks, which keeps the
 * exactly-once rules testable and prevents component remounts from adding
 * another router listener.
 */
export function createVercelPageviewController(
  dependencies: VercelPageviewDependencies,
) {
  let nuxtReady = false;
  let consentHydrated = false;
  let statisticsAllowed = false;
  let analyticsInjected = false;
  let lastTrackedFullPath: string | null = null;

  function isAllowed(): boolean {
    return consentHydrated && statisticsAllowed;
  }

  function ensureInjected(): void {
    if (analyticsInjected) return;
    dependencies.inject();
    analyticsInjected = true;
  }

  function sendOnceForLocation(location: VercelPageviewLocation): void {
    if (!nuxtReady || !isAllowed()) return;
    const key = pageviewKey(location.fullPath);
    if (lastTrackedFullPath === key) return;
    ensureInjected();
    dependencies.sendPageview(location);
    lastTrackedFullPath = key;
  }

  return {
    setConsent(
      hydrated: boolean,
      statistics: boolean,
      currentLocation: VercelPageviewLocation,
    ): void {
      const wasAllowed = isAllowed();
      consentHydrated = hydrated;
      statisticsAllowed = statistics;

      if (!isAllowed()) {
        // useConsent removes the script/queue on revocation. Reset our local
        // state as well so a later opt-in can initialize analytics again.
        if (wasAllowed || !statistics) {
          analyticsInjected = false;
          lastTrackedFullPath = null;
        }
        return;
      }

      // Initialize the queue immediately after consent so custom events cannot
      // race the script. The first pageview still waits for Nuxt hydration.
      ensureInjected();
      if (!wasAllowed) lastTrackedFullPath = null;
      sendOnceForLocation(currentLocation);
    },

    markNuxtReady(currentLocation: VercelPageviewLocation): void {
      nuxtReady = true;
      sendOnceForLocation(currentLocation);
    },

    navigationCompleted(location: VercelPageviewLocation): void {
      sendOnceForLocation(location);
    },
  };
}
