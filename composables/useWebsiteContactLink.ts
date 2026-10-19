import { computed } from "vue";
import { contactPath } from "~/data/navigation";
import {
  softwareContactQuery,
  websiteContactQuery,
} from "~/utils/marketingAttribution";

/**
 * NuxtLink target for the website landing → contact funnel transition.
 * Preserves allowlisted gclid/gbraid/wbraid/UTM params from the current route.
 */
export function useWebsiteContactLink() {
  const route = useRoute();
  const query = () =>
    route.query as Record<string, string | string[] | undefined>;

  const contactTo = computed(() => ({
    path: contactPath,
    query: websiteContactQuery(query()),
  }));

  /** Same funnel with "Software" preselected (`?projekt=software`). */
  const softwareContactTo = computed(() => ({
    path: contactPath,
    query: softwareContactQuery(query()),
  }));

  return { contactTo, softwareContactTo, contactPath };
}
