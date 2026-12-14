import { ImageResponse } from "next/og";
import { site } from "@/data/site";

export const alt = `${site.name} — ${site.tagline}`;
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
          padding: 72,
          background: "#08090C",
          backgroundImage:
            "radial-gradient(circle at 12% 0%, rgba(142,197,255,0.22), transparent 55%), radial-gradient(circle at 100% 100%, rgba(134,247,195,0.16), transparent 50%)",
          color: "#F2F5F9",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 72,
              height: 72,
              borderRadius: 20,
              border: "2px solid rgba(255,255,255,0.14)",
              background: "#12141A",
              color: "#67E8F9",
              fontSize: 30,
              fontWeight: 700,
            }}
          >
            {"</>"}
          </div>
          <div style={{ display: "flex", fontSize: 40, fontWeight: 700 }}>{site.name}</div>
        </div>

        <div style={{ display: "flex", fontSize: 76, fontWeight: 800, lineHeight: 1.08, maxWidth: 1000 }}>
          {site.tagline}
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div
            style={{
              display: "flex",
              height: 6,
              width: 220,
              borderRadius: 3,
              backgroundImage: "linear-gradient(90deg, #8EC5FF, #67E8F9, #86F7C3)",
            }}
          />
          <div style={{ display: "flex", fontSize: 28, color: "#98A2B3" }}>
            College training · Internships · Courses · Placement guidance
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}