export function publicOrigin(environment: string | undefined, configured: string | undefined) {
  if (environment !== "production" || !configured) return null;
  try {
    const url = new URL(configured);
    return url.protocol === "https:" && url.origin === configured ? url.origin : null;
  } catch {
    return null;
  }
}
export const origin = publicOrigin(process.env.VERCEL_ENV, process.env.SITE_ORIGIN);
