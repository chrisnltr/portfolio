import { computeRoute, inject, pageview } from "@vercel/analytics";
import { watch } from "vue";
import { useConsent } from "~/composables/useConsent";
import {
  createVercelPageviewController,
  sanitizeVercelUrl,
  type VercelPageviewLocation,
} from "~/utils/vercelAnalyticsPageviews";

const INSTALL_KEY = Symbol.for("portfolio.vercel-analytics-pageviews");

function toPageviewLocation(route: {
  path: string;
  fullPath: string;
  params: Record<string, string | string[]>;
}): VercelPageviewLocation {
  return {
    path: route.path,
    fullPath: route.fullPath,
    params: route.params,
  };
}

export default defineNuxtPlugin((nuxtApp) => {
  const appWithTrackingState = nuxtApp as typeof nuxtApp & {
    [INSTALL_KEY]?: true;
  };
  if (appWithTrackingState[INSTALL_KEY]) return;
  appWithTrackingState[INSTALL_KEY] = true;

  const router = useRouter();
  const { hydrated, hasStatisticsConsent } = useConsent();
  const currentLocation = () =>
    toPageviewLocation(
      router.currentRoute.value as typeof router.currentRoute.value & {
        params: Record<string, string | string[]>;
      },
    );

  const controller = createVercelPageviewController({
    inject: () => {
      inject({
        framework: "nuxt",
        disableAutoTrack: true,
        // No click IDs or other query identifiers in pageview/event URLs.
        beforeSend: (event) => ({ ...event, url: sanitizeVercelUrl(event.url) }),
      });
    },
    sendPageview: (location) => {
      pageview({
        route: computeRoute(location.path, location.params),
        path: location.path,
      });
    },
  });

  watch(
    [hydrated, hasStatisticsConsent],
    ([isHydrated, statistics]) => {
      controller.setConsent(isHydrated, statistics, currentLocation());
    },
    { immediate: true, flush: "sync" },
  );

  router.afterEach((to, _from, failure) => {
    if (failure) return;
    controller.navigationCompleted(
      toPageviewLocation(
        to as typeof to & {
          params: Record<string, string | string[]>;
        },
      ),
    );
  });

  onNuxtReady(() => {
    controller.markNuxtReady(currentLocation());
  });
});
