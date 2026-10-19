/**
 * True on Vercel preview/development deployments (including custom
 * *.vercel.app aliases). Production and local runs (no VERCEL_ENV) are false.
 */
export function isNonProductionDeployment(
  vercelEnv: string | undefined = process.env.VERCEL_ENV,
): boolean {
  return Boolean(vercelEnv) && vercelEnv !== "production";
}
