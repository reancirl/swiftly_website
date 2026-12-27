import { ImageResponse } from "next/og";

export const alt =
  "Swiftlyph — At the forefront of technology, creating opportunities for the Glory of God.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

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
          background: "#FFFFFF",
          color: "#0F1A15",
          fontFamily: "Inter, system-ui, sans-serif",
          borderTop: "10px solid #006241",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <svg width={52} height={36} viewBox="-26 0 160 80">
              <polygon points="0,40 80,10 80,70 0,40" fill="#006241" />
              <polygon points="80,10 130,40 80,70" fill="#059669" />
              <polygon points="0,40 -25,15 -10,40 -25,65" fill="#006241" />
              <circle cx="105" cy="35" r="4.5" fill="#C9A227" />
            </svg>
            <span
              style={{
                fontWeight: 800,
                fontSize: 32,
                letterSpacing: "-0.03em",
                color: "#0F1A15",
                display: "flex",
              }}
            >
              swiftly
              <span style={{ color: "#059669" }}>ph</span>
            </span>
          </div>
          <span
            style={{
              fontSize: 18,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              color: "#006241",
              background: "#E4F7ED",
              padding: "8px 18px",
              borderRadius: "999px",
              display: "flex",
            }}
          >
            Small Crew · Big Builds · PH
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              fontSize: 70,
              fontWeight: 800,
              lineHeight: 1.06,
              letterSpacing: "-0.04em",
              color: "#0F1A15",
              maxWidth: 1020,
            }}
          >
            At the forefront of tech, creating opportunities.
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 24,
              fontSize: 24,
              color: "#4D5E56",
            }}
          >
            For the Glory of God · Products, tools &amp; software built in Iligan City, PH
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid #E2EBE6",
            paddingTop: "24px",
          }}
        >
          <div
            style={{
              display: "flex",
              fontFamily: "Georgia, serif",
              fontStyle: "italic",
              fontSize: 20,
              color: "#4D5E56",
            }}
          >
            “The least of you will become a thousand… I will do this swiftly.”
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 16,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "#C9A227",
              fontWeight: 600,
            }}
          >
            Isaiah 60:22
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
