import { ImageResponse } from "next/og";
import { profile } from "./content";

export const ogSize = { width: 1200, height: 630 };

/** Shared link-preview card used by the home page and every case study. */
export function ogCard({ eyebrow, title, subtitle, accent = "#38bdf8" }: { eyebrow: string; title: string; subtitle: string; accent?: string }) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#0a0c11",
          color: "#eef0f5",
          padding: "72px 80px",
          backgroundImage:
            "linear-gradient(to right, rgba(238,240,245,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(238,240,245,0.05) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 26, color: "#a3a9b8" }}>
          <div style={{ width: 14, height: 14, borderRadius: 7, background: accent }} />
          {eyebrow}
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 76, fontWeight: 700, letterSpacing: -2.5, lineHeight: 1.04, maxWidth: 1000 }}>{title}</div>
          <div style={{ marginTop: 24, fontSize: 32, color: "#a3a9b8", maxWidth: 980 }}>{subtitle}</div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 26, color: "#7a8296" }}>
          <span>{profile.name}</span>
          <span style={{ color: accent }}>{profile.role}</span>
        </div>
      </div>
    ),
    ogSize
  );
}
