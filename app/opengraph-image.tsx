import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { ESCRITORIO } from "@/lib/escritorio";

export const alt = `${ESCRITORIO.completo}, escritório fictício de demonstração. ${ESCRITORIO.lema}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const fonte = await readFile(join(process.cwd(), "app/_fontes/SofiaSansExtraCondensed-900.ttf"));
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", gap: 64, padding: 64, background: "#c9dee6", color: "#17191c", fontFamily: "Sofia" }}>
        <div style={{ display: "flex", flexDirection: "column", width: 420, background: "#fff", borderBottom: "12px solid #b3ced8" }}>
          <div style={{ display: "flex", background: "#bf1e1a", color: "#fff", fontSize: 48, padding: "8px 28px" }}>todo mês</div>
          <div style={{ display: "flex", justifyContent: "center", fontSize: 400, lineHeight: 1, marginTop: -10 }}>20</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
          <div style={{ fontSize: 132, lineHeight: 0.92 }}>{ESCRITORIO.lema}</div>
          <div style={{ fontSize: 46, marginTop: 36 }}>{ESCRITORIO.completo}</div>
          <div style={{ display: "flex", fontSize: 34, marginTop: 8, color: "#4a5259" }}>Escritório fictício, site de demonstração</div>
        </div>
      </div>
    ),
    { ...size, fonts: [{ name: "Sofia", data: fonte, weight: 900, style: "normal" }] },
  );
}
