import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#0a0a0a",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#f5a524",
          fontSize: 128,
          fontWeight: 700,
          fontFamily: "ui-monospace, monospace",
          letterSpacing: "-0.04em",
        }}
      >
        §
      </div>
    ),
    { ...size }
  );
}
