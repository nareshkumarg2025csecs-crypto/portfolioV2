import { ImageResponse } from "next/og";

export const alt = "Naresh Kumar G — Decrypted Portfolio";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#F3EFE6",
          color: "#16151A",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px",
          position: "relative",
          fontFamily: "sans-serif",
        }}
      >
        {/* Viewfinder corner brackets */}
        <div
          style={{
            position: "absolute",
            top: 32,
            left: 32,
            width: 44,
            height: 44,
            borderTop: "4px solid #D9432B",
            borderLeft: "4px solid #D9432B",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: 32,
            right: 32,
            width: 44,
            height: 44,
            borderTop: "4px solid #D9432B",
            borderRight: "4px solid #D9432B",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: 32,
            left: 32,
            width: 44,
            height: 44,
            borderBottom: "4px solid #D9432B",
            borderLeft: "4px solid #D9432B",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: 32,
            right: 32,
            width: 44,
            height: 44,
            borderBottom: "4px solid #D9432B",
            borderRight: "4px solid #D9432B",
          }}
        />

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 22,
            letterSpacing: "0.14em",
            textTransform: "uppercase",
          }}
        >
          <span>Full Stack Developer &amp; Cybersecurity Student</span>
          <span style={{ color: "#D9432B" }}>FOCUS LOCKED</span>
        </div>

        <div
          style={{
            display: "flex",
            fontSize: 108,
            fontWeight: 800,
            letterSpacing: "-0.04em",
            lineHeight: 0.9,
          }}
        >
          NARESH KUMAR G
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "2px solid #16151A",
            paddingTop: 24,
            fontSize: 22,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
          }}
        >
          <span>Chennai, India</span>
          <span>Decrypted Portfolio</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
