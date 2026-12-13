import { ImageResponse } from "next/og";

/** Social preview cards (1200×630) in the site's dark grayscale palette. */
export const ogSize = { width: 1200, height: 630 };

type Card = {
  topLeft: string;
  topRight: string;
  /** Green dot before topRight, as on the homepage availability badge. */
  live?: boolean;
  title: string;
  subtitle: string;
  footer: string;
};

export function ogCard({ topLeft, topRight, live, title, subtitle, footer }: Card) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "#0a0a0a",
          color: "#ededed",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 24, color: "#a3a3a3" }}>
          <span>{topLeft}</span>
          <span style={{ display: "flex", alignItems: "center", gap: 12 }}>
            {live && <span style={{ width: 12, height: 12, borderRadius: 6, background: "#4ade80" }} />}
            {topRight}
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 76, letterSpacing: -2, lineHeight: 1.05 }}>{title}</div>
          <div style={{ marginTop: 24, fontSize: 32, lineHeight: 1.35, color: "#a3a3a3", maxWidth: 980 }}>
            {subtitle}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            paddingTop: 28,
            borderTop: "1px solid #262626",
            fontSize: 22,
            color: "#757575",
          }}
        >
          {footer}
        </div>
      </div>
    ),
    ogSize,
  );
}
