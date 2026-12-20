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
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#111113",
          color: "#FFFFFF",
          borderRadius: "38px",
          fontSize: "78px",
          fontWeight: 800,
          letterSpacing: "-0.06em",
          position: "relative",
        }}
      >
        <span>BC</span>
        <div
          style={{
            position: "absolute",
            right: "28px",
            bottom: "28px",
            width: "18px",
            height: "18px",
            borderRadius: "5px",
            background: "#3B82F6",
          }}
        />
      </div>
    ),
    { ...size }
  );
}
