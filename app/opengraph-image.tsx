import { profile } from "@/lib/content";
import { ogCard, ogSize } from "@/lib/og";

export const size = ogSize;
export const contentType = "image/png";
export const alt = `${profile.name} — ${profile.role}`;

export default function Image() {
  return ogCard({ eyebrow: `${profile.role} · ${profile.location}`, title: profile.name, subtitle: profile.headline });
}
