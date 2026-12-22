import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

const marca = `data:image/svg+xml;base64,${Buffer.from(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 44 44"><path d="M4 3h36v28L30 41H4z" fill="#fff" stroke="#17191c" stroke-width="3"/><path d="M4 3h36v10H4z" fill="#bf1e1a" stroke="#17191c" stroke-width="3"/><path d="M40 31H30v10z" fill="#ffd84a" stroke="#17191c" stroke-width="3"/><path d="m12 25 5 5 9-10" fill="none" stroke="#17191c" stroke-width="3.5"/></svg>`,
).toString("base64")}`;

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#c9dee6" }}>
        <img src={marca} width={130} height={130} alt="" />
      </div>
    ),
    size,
  );
}
