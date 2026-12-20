import { ImageResponse } from "next/og";

export const alt = "Basavaraj Anil Chougale — Developer & YouTube Creator";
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
          background: "#FAFAFB",
          color: "#09090B",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
            <div
              style={{
                width: "44px",
                height: "44px",
                borderRadius: "10px",
                background: "#2563EB",
                color: "#FFFFFF",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontWeight: 700,
                fontSize: "20px",
              }}
            >
              BC
            </div>
            <span style={{ fontSize: "22px", fontWeight: 600 }}>
              Basavaraj Anil Chougale
            </span>
          </div>
          <span
            style={{
              fontSize: "18px",
              color: "#2563EB",
              fontWeight: 600,
            }}
          >
            Portfolio · 2026
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: "72px",
              lineHeight: 1.02,
              letterSpacing: "-0.04em",
              fontWeight: 800,
            }}
          >
            Developer &amp; YouTube Creator.
          </div>
          <div style={{ fontSize: "26px", color: "#52525B" }}>
            Java · Python · IBM Data Analytics &amp; AI · Basava Career Edu · Basava Tech
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            borderTop: "1px solid #E4E4E7",
            paddingTop: "22px",
            fontSize: "20px",
            color: "#71717A",
          }}
        >
          <span>KLE&apos;s SSMS BCA College, Athani</span>
          <span>Belagavi, Karnataka</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
