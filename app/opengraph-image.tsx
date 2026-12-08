import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/configuration/site";

export const alt = `${siteConfig.name} — ${siteConfig.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Social sharing image, generated at build time — no external assets needed. */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "linear-gradient(135deg, #05070F 0%, #0B1122 55%, #1B1446 100%)",
          color: "#EEF1F8",
          fontFamily: "Georgia, serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              width: 72,
              height: 72,
              borderRadius: 999,
              border: "2px solid #8FB3FF",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 30,
              color: "#8FB3FF",
            }}
          >
            MJ
          </div>
          <div style={{ fontSize: 34, letterSpacing: 1 }}>{siteConfig.name}</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 76, lineHeight: 1.05, maxWidth: 940 }}>Creative Digital Solutions for Businesses Ready to Grow.</div>
          <div style={{ marginTop: 28, fontSize: 26, color: "#8FB3FF", letterSpacing: 4, textTransform: "uppercase" }}>
            {siteConfig.tagline}
          </div>
        </div>
      </div>
    ),
    size,
  );
}
