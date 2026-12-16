import { ImageResponse } from "next/og";

export const alt = "Talal Malik | Full Stack Developer";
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
          justifyContent: "center",
          padding: "80px",
          background: "linear-gradient(135deg, #0f172a 0%, #1e3a8a 60%, #2563eb 100%)",
          color: "white",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            fontSize: 28,
            letterSpacing: 6,
            textTransform: "uppercase",
            color: "#67e8f9",
            display: "flex",
          }}
        >
          Portfolio
        </div>
        <div style={{ fontSize: 96, fontWeight: 800, marginTop: 20, display: "flex" }}>
          Talal Malik
        </div>
        <div style={{ fontSize: 44, marginTop: 16, color: "#e2e8f0", display: "flex" }}>
          Full Stack Developer
        </div>
        <div style={{ display: "flex", gap: 16, marginTop: 48 }}>
          {["Next.js", "React", "TypeScript", "Node.js", "MongoDB"].map((t) => (
            <div
              key={t}
              style={{
                display: "flex",
                padding: "10px 22px",
                fontSize: 28,
                borderRadius: 999,
                background: "rgba(255,255,255,0.14)",
                border: "1px solid rgba(255,255,255,0.3)",
              }}
            >
              {t}
            </div>
          ))}
        </div>
      </div>
    ),
    size,
  );
}
