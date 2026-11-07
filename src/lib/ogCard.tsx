import { ImageResponse } from "next/og";

export const OG_SIZE = { width: 1200, height: 630 };
export const OG_CONTENT_TYPE = "image/png";

export interface OgCardOptions {
  eyebrow: string;
  titleLine1: string;
  titleHighlight: string;
  subtitle: string;
  metaBadge?: string;
}

export function renderGeoOgCard({
  eyebrow,
  titleLine1,
  titleHighlight,
  subtitle,
  metaBadge = "HOUSTON, TX • SOUTHEAST USA • 844-GEO-4040",
}: OgCardOptions): ImageResponse {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          backgroundColor: "#f5f4f0",
          position: "relative",
          fontFamily: "sans-serif",
          padding: "56px 72px",
          color: "#111111",
        }}
      >
        {/* Top Green Accent Strip */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: "8px",
            backgroundColor: "#00a651",
          }}
        />

        {/* Blueprint Grid Background */}
        <div
          style={{
            position: "absolute",
            top: 8,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundImage:
              "linear-gradient(rgba(0,0,0,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.05) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />

        {/* Subtle Forecourt Wireframe Emblem */}
        <div
          style={{
            position: "absolute",
            right: 48,
            top: 120,
            width: "310px",
            height: "370px",
            display: "flex",
            opacity: 0.1,
          }}
        >
          <svg
            width="310"
            height="370"
            viewBox="0 0 400 500"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <line
              x1="20"
              y1="450"
              x2="380"
              y2="450"
              stroke="#111111"
              strokeWidth="5"
            />
            <rect
              x="40"
              y="60"
              width="320"
              height="42"
              stroke="#00a651"
              strokeWidth="6"
            />
            <line
              x1="100"
              y1="102"
              x2="100"
              y2="450"
              stroke="#111111"
              strokeWidth="5"
            />
            <line
              x1="300"
              y1="102"
              x2="300"
              y2="450"
              stroke="#111111"
              strokeWidth="5"
            />
            <rect
              x="150"
              y="420"
              width="100"
              height="30"
              stroke="#111111"
              strokeWidth="5"
            />
            <rect
              x="165"
              y="240"
              width="70"
              height="180"
              stroke="#111111"
              strokeWidth="5"
            />
            <rect
              x="175"
              y="255"
              width="50"
              height="18"
              stroke="#00a651"
              strokeWidth="4"
            />
            <path
              d="M 235 320 C 280 320, 280 400, 245 400"
              stroke="#111111"
              strokeWidth="5"
              fill="none"
            />
          </svg>
        </div>

        {/* Main Flex Content */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            width: "100%",
            height: "100%",
            justifyContent: "space-between",
            position: "relative",
          }}
        >
          {/* Eyebrow Pill */}
          <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
            <div
              style={{
                width: "36px",
                height: "3px",
                backgroundColor: "#00a651",
              }}
            />
            <span
              style={{
                fontSize: "17px",
                fontWeight: 800,
                letterSpacing: "0.22em",
                textTransform: "uppercase",
                color: "#00a651",
              }}
            >
              {eyebrow}
            </span>
          </div>

          {/* Center Headline + Subtitle */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              maxWidth: "900px",
            }}
          >
            <div
              style={{
                fontSize: "56px",
                fontWeight: 900,
                lineHeight: 1.08,
                letterSpacing: "-0.02em",
                color: "#141414",
                marginBottom: "6px",
              }}
            >
              {titleLine1}
            </div>
            <div
              style={{
                fontSize: "54px",
                fontWeight: 900,
                lineHeight: 1.08,
                letterSpacing: "-0.02em",
                color: "#00a651",
                marginBottom: "24px",
              }}
            >
              {titleHighlight}
            </div>
            <div
              style={{
                fontSize: "23px",
                fontWeight: 500,
                lineHeight: 1.4,
                color: "#4a4a4a",
                maxWidth: "820px",
              }}
            >
              {subtitle}
            </div>
          </div>

          {/* Bottom Brand Bar */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              width: "100%",
            }}
          >
            <div
              style={{
                width: "100%",
                height: "2px",
                backgroundColor: "#d6d5d0",
                marginBottom: "22px",
              }}
            />
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                width: "100%",
              }}
            >
              <div style={{ display: "flex", flexDirection: "column" }}>
                <span
                  style={{
                    fontSize: "28px",
                    fontWeight: 900,
                    letterSpacing: "0.06em",
                    color: "#111111",
                  }}
                >
                  GEO PETROLEUM
                </span>
                <span
                  style={{
                    fontSize: "15px",
                    fontWeight: 600,
                    color: "#595959",
                    marginTop: "4px",
                  }}
                >
                  A Core Operating Company of The APEC Group • Est. 1990
                </span>
              </div>

              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  backgroundColor: "#ffffff",
                  border: "1px solid #d4d4d4",
                  padding: "10px 18px",
                  fontSize: "15px",
                  fontWeight: 700,
                  letterSpacing: "0.1em",
                  color: "#1a1a1a",
                }}
              >
                {metaBadge}
              </div>
            </div>
          </div>
        </div>
      </div>
    ),
    { ...OG_SIZE },
  );
}

