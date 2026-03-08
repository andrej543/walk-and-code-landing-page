import { ImageResponse } from "next/og"

export const runtime = "edge"

export const alt = "Walk & Code"
export const size = {
  width: 1200,
  height: 630,
}

export const contentType = "image/png"

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          fontSize: 140,
          background: "black",
          color: "white",
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontWeight: 800,
          letterSpacing: "-0.04em",
        }}
      >
        WALK&CODE
      </div>
    ),
    {
      ...size,
    }
  )
}
