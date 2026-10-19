import { setResponseHeader } from "h3";
import { isNonProductionDeployment } from "~/utils/deploymentEnv";

/**
 * Preview deployments must never be indexed. Vercel adds this header only on
 * its generated preview URLs, not on custom aliases used for Turnstile tests.
 */
export default defineEventHandler((event) => {
  if (isNonProductionDeployment()) {
    setResponseHeader(event, "X-Robots-Tag", "noindex, nofollow");
  }
});
