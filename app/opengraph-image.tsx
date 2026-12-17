import { ImageResponse } from "next/og";

export const alt = "Valiving Bali — property in Bali";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 80, background: "#ffffff", color: "#111111" }}>
        <div style={{ fontSize: 30, color: "#9a7a2c" }}>Buy · Rent · Sell · Manage</div>
        <div style={{ fontSize: 76, marginTop: 20, lineHeight: 1.1 }}>Bali property, clear legal titles.</div>
        <div style={{ fontSize: 34, marginTop: 40 }}>Valiving Bali</div>
      </div>
    ),
    size,
  );
}
