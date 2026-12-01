"use client";

import AttentionField from "../AttentionField";
import RequestFlowDemo from "./RequestFlowDemo";
import ScoreDemo from "./ScoreDemo";

export default function ProjectDemo({ slug, accent }: { slug: string; accent: string }) {
  if (slug === "classroom-attention") return <AttentionField />;
  if (slug === "voice-bridge") return <RequestFlowDemo accent={accent} />;
  if (slug === "cognitivedge") return <ScoreDemo accent={accent} />;
  return null;
}
