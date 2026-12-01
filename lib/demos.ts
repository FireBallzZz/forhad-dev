/** Slugs that have a live, interactive demo (usable from server and client). */
export const DEMO_SLUGS = ["classroom-attention", "voice-bridge", "cognitivedge"] as const;

export function hasDemo(slug: string) {
  return (DEMO_SLUGS as readonly string[]).includes(slug);
}
