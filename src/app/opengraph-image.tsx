import { ImageResponse } from "next/og";

export const alt = "Basavaraj Chougale — Systems Builder & Visual Storyteller";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px",
          background: "#F5F2EB",
          color: "#111110",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderBottom: "1px solid rgba(17,17,16,0.16)",
            paddingBottom: "20px",
            fontSize: "20px",
            letterSpacing: "0.14em",
            textTransform: "uppercase",
          }}
        >
          <span>BASAVARAJ CHOUGALE</span>
          <span style={{ color: "#D6361A" }}>PAPER ↔ SCREEN</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: "80px",
              lineHeight: 0.96,
              letterSpacing: "-0.04em",
              fontWeight: 600,
            }}
          >
            BCA Student, Developer &amp; Creator.
          </div>
          <div
            style={{
              fontSize: "26px",
              color: "#52504B",
            }}
          >
            Java · Python · IBM Data Analytics &amp; AI · Basava Career Edu
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(17,17,16,0.16)",
            paddingTop: "20px",
            fontSize: "20px",
            color: "#52504B",
          }}
        >
          <span>Two worlds, one standard.</span>
          <span>Portfolio 2026</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
