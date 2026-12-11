import { ImageResponse } from "next/og";

// Imagen que sale al compartir devangel.es en WhatsApp, LinkedIn, etc. Mismos colores que la home.
export const alt = "Ángel Mazarías Salgado · Desarrollador de software";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function ImagenCompartir() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#161419",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            width: 1000,
            padding: "56px 64px",
            background: "#2b2330",
            border: "6px solid #4e3f43",
            boxShadow: "16px 16px 0 rgba(0, 0, 0, 0.45)",
            color: "#efe6d7",
          }}
        >
          <div style={{ fontSize: 30, color: "#6f8f72", letterSpacing: 2 }}>PORTFOLIO // DESARROLLADOR DE SOFTWARE</div>
          <div style={{ marginTop: 28, fontSize: 84, fontWeight: 700, lineHeight: 1, textTransform: "uppercase" }}>
            Ángel Mazarías Salgado
          </div>
          <div style={{ marginTop: 32, fontSize: 34, color: "#cbbda8" }}>C# · Blazor · SQL Server · Next.js</div>
          <div style={{ display: "flex", marginTop: 40 }}>
            <div style={{ padding: "12px 24px", background: "#9b5035", border: "3px solid #000", fontSize: 30 }}>
              devangel.es
            </div>
          </div>
        </div>
      </div>
    ),
    size,
  );
}
