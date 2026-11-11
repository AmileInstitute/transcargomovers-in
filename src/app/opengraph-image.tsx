/* eslint-disable @next/next/no-img-element -- ImageResponse (Satori) requires plain <img> */
import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "Trans Cargo Packers and Movers Chandigarh — trusted home, office, car & bike shifting";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Static assets: read once at module scope.
const logo = `data:image/png;base64,${await readFile(join(process.cwd(), "src/assets/logo.png"), "base64")}`;
const photo = `data:image/jpeg;base64,${await readFile(join(process.cwd(), "src/assets/og-photo.jpg"), "base64")}`;

export default async function Image() {
  return new ImageResponse(
    (
      <div style={{ display: "flex", width: "100%", height: "100%", background: "#020a1f", color: "#fff" }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: 640, padding: "56px 56px 52px" }}>
          <div style={{ display: "flex", background: "#fff", borderRadius: 6, padding: 10, alignSelf: "flex-start" }}>
            <img src={logo} width={238} height={82} alt="" />
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", alignItems: "center", fontSize: 22, color: "rgba(255,255,255,0.75)" }}>
              <div style={{ width: 10, height: 10, background: "#f8530f", marginRight: 12 }} />
              Trusted since 2018 · 2,500+ moves
            </div>
            <div style={{ fontSize: 62, lineHeight: 1.04, letterSpacing: -2, fontWeight: 600, marginTop: 18 }}>
              Packers and Movers Chandigarh
            </div>
            <div style={{ fontSize: 24, lineHeight: 1.4, color: "rgba(255,255,255,0.75)", marginTop: 18 }}>
              Home shifting · Office relocation · Car &amp; bike transport · Storage
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "center" }}>
            <div
              style={{
                display: "flex",
                background: "#da3d06",
                padding: "14px 24px",
                fontSize: 24,
                fontWeight: 600,
                borderRadius: 3,
                whiteSpace: "nowrap",
              }}
            >
              Free quote · +91 98129 14134
            </div>
          </div>
        </div>
        <div style={{ display: "flex", width: 560, height: 630, position: "relative" }}>
          <img src={photo} width={560} height={630} alt="" style={{ objectFit: "cover", width: 560, height: 630 }} />
        </div>
      </div>
    ),
    size,
  );
}
