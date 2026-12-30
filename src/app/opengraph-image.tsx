import { ImageResponse } from "next/og";
import { store } from "@/config/store";

export const alt = store.name;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          background: "#14301F",
          color: "#FFFFFF",
        }}
      >
        <div style={{ fontSize: 96 }}>{store.name}</div>
        <div style={{ width: 160, height: 10, margin: "32px 0", background: "#D9A847" }} />
        <div style={{ fontSize: 36 }}>{`Order online. Adults ${store.minimumAge}+ only.`}</div>
      </div>
    ),
    size,
  );
}
