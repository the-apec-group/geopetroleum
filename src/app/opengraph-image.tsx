import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Geo Petroleum - Environmental & Petroleum Solutions";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          backgroundColor: "#111111", // Dark background
          position: "relative",
          fontFamily: "sans-serif",
          padding: "60px 80px",
          color: "white",
        }}
      >
        {/* Faint Grid Background */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
            zIndex: 0,
          }}
        />

        <div style={{ display: "flex", flexDirection: "column", zIndex: 1, width: "100%", height: "100%", position: "relative" }}>
          
          {/* Top small text */}
          <div
            style={{
              fontSize: "18px",
              fontWeight: 700,
              letterSpacing: "0.2em",
              color: "#a0a0a0",
              marginTop: "40px",
              marginBottom: "50px",
            }}
          >
            ENVIRONMENTAL & PETROLEUM SOLUTIONS
          </div>

          {/* Main Title Block */}
          <div style={{ display: "flex", flexDirection: "column", marginBottom: "60px" }}>
            <h1
              style={{
                fontSize: "72px",
                fontWeight: 900,
                margin: 0,
                lineHeight: 1.1,
                letterSpacing: "-0.02em",
                color: "white",
              }}
            >
              ONE STOP SHOP
            </h1>
            <h1
              style={{
                fontSize: "72px",
                fontWeight: 900,
                margin: 0,
                lineHeight: 1.1,
                letterSpacing: "-0.02em",
                color: "#00a651", // Geo Petroleum Green
              }}
            >
              ENVIRONMENTAL COMPLIANCE
            </h1>
          </div>

          {/* Location & Divider line */}
          <div style={{ display: "flex", flexDirection: "column", marginBottom: "auto", width: "700px" }}>
            <div style={{ display: "flex", gap: "80px", marginBottom: "15px" }}>
              <span style={{ fontSize: "22px", fontWeight: 700, letterSpacing: "0.1em", color: "#e0e0e0" }}>
                HOUSTON, TX
              </span>
              <span style={{ fontSize: "22px", fontWeight: 700, letterSpacing: "0.1em", color: "#e0e0e0" }}>
                SOUTHEAST USA
              </span>
            </div>
            {/* The line with ticks */}
            <div style={{ display: "flex", position: "relative", width: "100%", height: "20px" }}>
              <div style={{ position: "absolute", left: 0, right: 0, top: "10px", height: "2px", backgroundColor: "#00a651" }} />
              <div style={{ position: "absolute", left: 0, top: "2px", bottom: "2px", width: "2px", backgroundColor: "#00a651" }} />
              <div style={{ position: "absolute", right: 0, top: "2px", bottom: "2px", width: "2px", backgroundColor: "#00a651" }} />
            </div>
          </div>

          {/* Bottom Left Branding */}
          <div style={{ display: "flex", flexDirection: "column", marginTop: "auto", paddingBottom: "20px" }}>
            <div style={{ fontSize: "36px", fontWeight: 800, letterSpacing: "0.05em", color: "white", marginBottom: "10px" }}>
              GEO PETROLEUM
            </div>
            <div style={{ fontSize: "20px", fontWeight: 500, color: "#888888", letterSpacing: "0.02em" }}>
              Risk Assessment • Compliance • Tank Manufacturing • Canopy Imaging
            </div>
          </div>

          {/* Right Wireframe Graphic */}
          <div
            style={{
              position: "absolute",
              right: 20,
              top: 150,
              width: "350px",
              height: "400px",
              display: "flex",
              opacity: 0.2, // Subtle wireframe
            }}
          >
            {/* SVG Wireframe of an industrial fuel tank */}
            <svg width="100%" height="100%" viewBox="0 0 400 500" fill="none" xmlns="http://www.w3.org/2000/svg">
              {/* Ground line */}
              <line x1="20" y1="450" x2="380" y2="450" stroke="white" strokeWidth="4" />
              {/* Tank body */}
              <rect x="80" y="100" width="240" height="350" rx="20" stroke="white" strokeWidth="4" />
              {/* Tank top cap */}
              <path d="M 80 120 Q 200 40 320 120" stroke="white" strokeWidth="4" />
              {/* Level indicator */}
              <rect x="340" y="150" width="10" height="250" stroke="white" strokeWidth="4" />
              <line x1="330" y1="200" x2="350" y2="200" stroke="white" strokeWidth="4" />
              <line x1="330" y1="250" x2="350" y2="250" stroke="white" strokeWidth="4" />
              <line x1="330" y1="300" x2="350" y2="300" stroke="white" strokeWidth="4" />
              <line x1="330" y1="350" x2="350" y2="350" stroke="white" strokeWidth="4" />
              {/* Piping */}
              <path d="M 120 100 L 120 50 L 50 50 L 50 450" stroke="white" strokeWidth="4" />
              <path d="M 280 100 L 280 70 L 360 70 L 360 450" stroke="white" strokeWidth="4" />
              {/* Base supports */}
              <rect x="100" y="450" width="40" height="20" stroke="white" strokeWidth="4" />
              <rect x="260" y="450" width="40" height="20" stroke="white" strokeWidth="4" />
            </svg>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
