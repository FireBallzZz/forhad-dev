import { projects } from "@/lib/content";
import { getProject, KIND_LABEL } from "@/lib/projects";
import { ogCard, ogSize } from "@/lib/og";

export const size = ogSize;
export const contentType = "image/png";
export const alt = "Case study";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getProject(slug)!;
  return ogCard({ eyebrow: `Case study · ${KIND_LABEL[p.kind]}`, title: p.title, subtitle: p.tagline, accent: p.accent });
}
