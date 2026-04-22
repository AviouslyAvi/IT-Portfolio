import { ImageResponse } from "next/og";

export const alt = "Avi Ben-Abram — Systems, Signal, Sound";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#0a0a0a",
          color: "#f5f5f5",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          fontFamily: "ui-sans-serif, system-ui, sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontFamily: "ui-monospace, monospace",
            fontSize: 18,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: "#737373",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <span style={{ color: "#f5a524" }}>§</span>
            <span>imavious</span>
          </div>
          <span>it.imavious.org</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
          <div
            style={{
              fontSize: 112,
              lineHeight: 0.95,
              letterSpacing: "-0.035em",
              fontWeight: 600,
              color: "#f5f5f5",
              display: "flex",
            }}
          >
            Avi Ben-Abram
          </div>
          <div
            style={{
              fontSize: 40,
              lineHeight: 1.1,
              letterSpacing: "-0.02em",
              color: "#a3a3a3",
              display: "flex",
              maxWidth: 900,
            }}
          >
            Systems · Signal · Sound
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            fontFamily: "ui-monospace, monospace",
            fontSize: 16,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: "#737373",
          }}
        >
          <div style={{ display: "flex", gap: 32 }}>
            <span>IT Sysadmin</span>
            <span style={{ color: "#262626" }}>/</span>
            <span>Baltimore</span>
            <span style={{ color: "#262626" }}>/</span>
            <span>Home-lab</span>
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              color: "#f5a524",
            }}
          >
            <div
              style={{
                width: 8,
                height: 8,
                background: "#f5a524",
                borderRadius: 999,
              }}
            />
            <span>v1</span>
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
