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
          backgroundColor: "#ffffff", // Light background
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
              "linear-gradient(rgba(0,0,0,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.04) 1px, transparent 1px)",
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
              color: "#666666",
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
                color: "#111111",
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
              PETROLEUM EQUIPMENT
            </h1>
          </div>

          {/* Location & Divider line */}
          <div style={{ display: "flex", flexDirection: "column", marginBottom: "auto", width: "700px" }}>
            <div style={{ display: "flex", gap: "80px", marginBottom: "15px" }}>
              <span style={{ fontSize: "22px", fontWeight: 700, letterSpacing: "0.1em", color: "#333333" }}>
                HOUSTON, TX
              </span>
              <span style={{ fontSize: "22px", fontWeight: 700, letterSpacing: "0.1em", color: "#333333" }}>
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
            <div style={{ fontSize: "36px", fontWeight: 800, letterSpacing: "0.05em", color: "#111111", marginBottom: "10px" }}>
              GEO PETROLEUM
            </div>
            <div style={{ fontSize: "20px", fontWeight: 500, color: "#666666", letterSpacing: "0.02em" }}>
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
              opacity: 0.15, // Subtle wireframe
            }}
          >
            {/* SVG Wireframe of an industrial fuel tank */}
            <svg width="100%" height="100%" viewBox="0 0 400 500" fill="none" xmlns="http://www.w3.org/2000/svg">
              {/* Ground line */}
              <line x1="20" y1="450" x2="380" y2="450" stroke="#111111" strokeWidth="4" />
              
              {/* Canopy Roof */}
              <rect x="40" y="60" width="320" height="40" stroke="#111111" strokeWidth="4" />
              
              {/* Canopy Pillars */}
              <line x1="100" y1="100" x2="100" y2="450" stroke="#111111" strokeWidth="4" />
              <line x1="300" y1="100" x2="300" y2="450" stroke="#111111" strokeWidth="4" />
              
              {/* Pump Island (Base) */}
              <rect x="150" y="420" width="100" height="30" stroke="#111111" strokeWidth="4" />
              
              {/* Pump Body */}
              <rect x="165" y="240" width="70" height="180" stroke="#111111" strokeWidth="4" />
              
              {/* Pump Top / Display Area */}
              <rect x="165" y="240" width="70" height="70" stroke="#111111" strokeWidth="4" />
              
              {/* Display Screens */}
              <rect x="175" y="255" width="50" height="15" stroke="#111111" strokeWidth="4" />
              <rect x="175" y="280" width="50" height="15" stroke="#111111" strokeWidth="4" />
              
              {/* Pump Hose loop */}
              <path d="M 235 320 C 280 320, 280 400, 245 400" stroke="#111111" strokeWidth="4" fill="none" />
              
              {/* Nozzle resting on the pump */}
              <rect x="235" y="380" width="12" height="25" stroke="#111111" strokeWidth="4" />
              
              {/* Diagonal support beams for canopy */}
              <line x1="100" y1="140" x2="140" y2="100" stroke="#111111" strokeWidth="4" />
              <line x1="300" y1="140" x2="260" y2="100" stroke="#111111" strokeWidth="4" />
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
