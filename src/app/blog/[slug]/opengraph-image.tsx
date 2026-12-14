import { ImageResponse } from "next/og";
import { findPost } from "@/lib/content";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Share image for a post, in the site's monument style: black, bone, one red square.
export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const post = await findPost((await params).slug);
  const title = post?.title ?? "Muhammed Taş";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background: "#0a0a0a",
          color: "#ebe6dc",
          fontFamily: "serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20, fontSize: 24, letterSpacing: 6, color: "#a39e94" }}>
          <div style={{ width: 22, height: 22, background: "#e0262f" }} />
          {(post?.category ?? "Blog").toUpperCase()}
        </div>
        <div style={{ display: "flex", fontSize: title.length > 48 ? 68 : 84, lineHeight: 1.02, fontWeight: 700, textTransform: "uppercase" }}>
          {title}
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 24, letterSpacing: 4, color: "#a39e94", borderTop: "1px solid #2b2b2b", paddingTop: 24 }}>
          <span>MUHAMMED TAŞ</span>
          <span>TASMUHAMMED.COM</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
