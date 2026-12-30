import { ImageResponse } from "next/og";

export const alt = "Juma Shafara, data scientist and instructor";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#b3a87f" }}>
        <div style={{ display: "flex", flexDirection: "column", padding: "56px 80px", background: "#ecefe8", color: "#0a0b0e", border: "10px solid #0a0b0e", borderRadius: 56, boxShadow: "18px 18px 0 #0a0b0e" }}>
          <div style={{ fontSize: 112, letterSpacing: -4 }}>Juma Shafara</div>
          <div style={{ fontSize: 46, marginTop: 12 }}>Data scientist and instructor</div>
        </div>
      </div>
    ),
    size,
  );
}
