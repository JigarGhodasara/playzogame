import { ImageResponse } from "next/og";
import { NextRequest } from "next/server";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const title = searchParams.get("title") || "PlayzoGame";

  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #4c1d95 0%, #1e1033 50%, #110a1f 100%)",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            marginBottom: 30,
          }}
        >
          <span style={{ fontSize: 48, fontWeight: 900, color: "#4c1d95" }}>Playzo</span>
          <span style={{ fontSize: 48, fontWeight: 900, color: "#a78bfa" }}>Game</span>
        </div>
        <div
          style={{
            fontSize: 60,
            fontWeight: 900,
            color: "white",
            textAlign: "center",
            textTransform: "uppercase",
            letterSpacing: "0.04em",
            maxWidth: "80%",
            lineHeight: 1.2,
          }}
        >
          {title}
        </div>
        <div
          style={{
            fontSize: 24,
            color: "#a78bfa",
            marginTop: 20,
            fontWeight: 700,
            textTransform: "uppercase",
            letterSpacing: "0.08em",
          }}
        >
          PLAY FREE — NO DOWNLOADS
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
    }
  );
}
