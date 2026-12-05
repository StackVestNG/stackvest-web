import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { SITE_NAME, SITE_SLOGAN } from "@/config/site";

export const alt = `${SITE_NAME}: ${SITE_SLOGAN}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const LOGO_WIDTH = 520;
const LOGO_HEIGHT = Math.round((LOGO_WIDTH * 94) / 629);

const SERVICES_LINE =
  "Invest · Send money · Pay bills and taxes · Check your credit";

/** The card shown when a StackVest page is shared on social media or chat. */
export default async function OpenGraphImage() {
  const logo = await readFile(
    join(process.cwd(), "public/stackvest-logo-light.svg"),
    "base64",
  );

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 80,
        background: "#012F13",
        color: "#E2F0CC",
      }}
    >
      <img
        src={`data:image/svg+xml;base64,${logo}`}
        width={LOGO_WIDTH}
        height={LOGO_HEIGHT}
        alt=""
      />
      <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
        <div
          style={{
            fontSize: 76,
            fontWeight: 700,
            lineHeight: 1.05,
            letterSpacing: -2,
            color: "#FFFFFF",
          }}
        >
          {SITE_SLOGAN}
        </div>
        <div style={{ fontSize: 32, color: "#8BC53D" }}>{SERVICES_LINE}</div>
      </div>
    </div>,
    size,
  );
}
