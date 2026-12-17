/* eslint-disable @next/next/no-img-element -- ImageResponse (Satori) requires plain <img> */
import { cacheLife } from "next/cache";
import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import sharp from "sharp";
import { SITE } from "./site";

/**
 * Open Graph / Twitter share cards, one per page, generated at build time.
 *
 * Why a card per page: the link preview is what people see when a page is shared on
 * WhatsApp, Facebook, LinkedIn or X, and in India most moving enquiries travel through
 * WhatsApp. A preview with the page's own headline and photo gets more taps than a
 * generic logo.
 *
 * Why JPEG: ImageResponse renders PNG, which came out at ~580 KB with a photo in it.
 * WhatsApp often drops previews for images over ~300 KB, so the PNG is re-encoded as
 * JPEG (about 60 to 120 KB).
 *
 * The bundled Satori font (Geist) has no rupee glyph, so "₹" is written as "Rs" on cards.
 */

export const OG_SIZE = { width: 1200, height: 630 };
export const OG_TYPE = "image/jpeg";

export type OgCard = {
  /** Small line above the title, e.g. "Moving guide · Packing and claims". */
  eyebrow: string;
  /** The page's headline (its H1). */
  title: string;
  /** Photo for the right side: a site path ("/images/x.webp") or "asset:<file>" for src/assets. */
  photo: string;
  /** Optional line under the title. */
  subtitle?: string;
};

const ROOT = process.cwd();
const NAVY = "#001a4f";
const ORANGE = "#f8530f";
const PHOTO_W = 500;

const logo = `data:image/png;base64,${(await readFile(join(ROOT, "src/assets/logo.png"))).toString("base64")}`;

async function photoData(src: string) {
  // Both joins are scoped to one folder so the build only traces that folder.
  const file = src.startsWith("asset:") ? join(ROOT, "src", "assets", src.slice(6)) : join(ROOT, "public", src);
  const buf = await sharp(file)
    .resize(PHOTO_W, OG_SIZE.height, { fit: "cover", position: sharp.strategy.attention })
    .jpeg({ quality: 82 })
    .toBuffer();
  return `data:image/jpeg;base64,${buf.toString("base64")}`;
}

const clean = (s: string) => s.replace(/₹\s?/g, "Rs ").replace(/[–—]/g, "-");

/** Alt text for a card: the headline plus the brand. */
export const ogAlt = (c: OgCard) => `${clean(c.title)}: ${SITE.name}`;

/** Render a card as a JPEG Response. */
export async function ogImage(card: OgCard): Promise<Response> {
  const bytes = await renderJpeg(card);
  return new Response(Buffer.from(bytes), { headers: { "Content-Type": OG_TYPE } });
}

/**
 * The rendering itself, cached so the image routes are prerendered at build time
 * (with Cache Components, uncached work in a route handler makes it run per request).
 */
async function renderJpeg(card: OgCard): Promise<Uint8Array<ArrayBuffer>> {
  "use cache";
  cacheLife("max");

  const title = clean(card.title);
  const fontSize = title.length > 64 ? 46 : title.length > 44 ? 54 : 64;
  const photo = await photoData(card.photo);

  const png = new ImageResponse(
    (
      <div style={{ display: "flex", width: "100%", height: "100%", background: NAVY, color: "#fff" }}>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            width: OG_SIZE.width - PHOTO_W,
            padding: "52px 56px 48px",
          }}
        >
          <div style={{ display: "flex", background: "#fff", borderRadius: 10, padding: 10, alignSelf: "flex-start" }}>
            <img src={logo} width={220} height={76} alt="" />
          </div>

          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", alignItems: "center", fontSize: 22, color: "rgba(255,255,255,0.78)" }}>
              <div style={{ width: 10, height: 10, background: ORANGE, marginRight: 12 }} />
              {clean(card.eyebrow)}
            </div>
            <div style={{ display: "flex", fontSize, lineHeight: 1.06, letterSpacing: -1.5, marginTop: 18 }}>{title}</div>
            {card.subtitle && (
              <div style={{ display: "flex", fontSize: 24, lineHeight: 1.35, color: "rgba(255,255,255,0.75)", marginTop: 16 }}>
                {clean(card.subtitle)}
              </div>
            )}
          </div>

          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div
              style={{
                display: "flex",
                background: ORANGE,
                color: "#fff",
                padding: "12px 22px",
                fontSize: 22,
                borderRadius: 999,
                whiteSpace: "nowrap",
              }}
            >
              Free quote · {SITE.phone.display}
            </div>
            <div style={{ display: "flex", fontSize: 20, color: "rgba(255,255,255,0.6)" }}>transcargomovers.in</div>
          </div>
        </div>
        <div style={{ display: "flex", width: PHOTO_W, height: OG_SIZE.height }}>
          <img src={photo} width={PHOTO_W} height={OG_SIZE.height} alt="" style={{ objectFit: "cover" }} />
        </div>
      </div>
    ),
    OG_SIZE,
  );

  const jpeg = await sharp(Buffer.from(await png.arrayBuffer()))
    .jpeg({ quality: 80, mozjpeg: true })
    .toBuffer();
  return new Uint8Array(jpeg);
}

/**
 * Cards for the pages that live in their own folder (one small opengraph-image.tsx each).
 * Titles match each page's H1.
 */
const STATIC_CARDS = {
  "/": {
    eyebrow: "Trusted since 2018 · 2,500+ moves",
    title: "Packers and Movers Chandigarh",
    subtitle: "Home shifting · Office relocation · Car & bike transport · Storage",
    photo: "asset:og-photo.jpg",
  },
  "/about-us": { eyebrow: "About us · Since 2018", title: "About Trans Cargo Packers and Movers", photo: "/images/team.webp" },
  "/contact": {
    eyebrow: "Contact · Manimajra, Chandigarh",
    title: "Call, WhatsApp or visit our head office",
    photo: "/images/doorstep.webp",
  },
  "/request-quote": { eyebrow: "Free survey · Written quote", title: "Request a free moving quote", photo: "/images/survey.webp" },
  "/location": {
    eyebrow: "24 towns · Tricity, Himachal, Punjab",
    title: "Packers and movers service areas around Chandigarh",
    photo: "/images/truck-highway.webp",
  },
  "/branches": {
    eyebrow: "Our offices",
    title: "Offices in Chandigarh, Zirakpur, Kharar, Patiala and Firozpur",
    photo: "/images/truck-side.webp",
  },
  "/faq": { eyebrow: "Moving FAQ", title: "Questions about shifting with Trans Cargo", photo: "/images/quote-mover-boxes.webp" },
  "/why-choose-us": {
    eyebrow: "Why Trans Cargo",
    title: "Why families and offices choose Trans Cargo",
    photo: "/images/movers-sofa.webp",
  },
  "/working-process": {
    eyebrow: "How it works",
    title: "Our shifting process, step by step",
    photo: "/images/packing-moving.webp",
  },
  "/testimonial": {
    eyebrow: "Customer reviews",
    title: "What customers say about Trans Cargo",
    photo: "/images/household-shifting.webp",
  },
  "/room-shifting-in-chandigarh": {
    eyebrow: "PG, hostel & 1 RK · From Rs 1,500",
    title: "Room shifting in Chandigarh",
    photo: "/images/doorstep.webp",
  },
  "/packers-and-movers-chandigarh-to-banur": {
    eyebrow: "~25 km via NH-7 · Same-day move",
    title: "Packers and movers Chandigarh to Banur",
    photo: "/images/movers-sofa.webp",
  },
  "/packers-and-movers-chandigarh-to-ambala-city": {
    eyebrow: "~50 km via Zirakpur · Same-day move",
    title: "Packers and movers Chandigarh to Ambala City",
    photo: "/images/truck-side.webp",
  },
  "/packers-and-movers-chandigarh-to-una": {
    eyebrow: "~110 km via Ropar & Nangal · GPS trucks",
    title: "Packers and movers Chandigarh to Una",
    photo: "/images/truck-highway.webp",
  },
  "/blog": { eyebrow: "Moving guides", title: "Moving guides from the Trans Cargo team", photo: "/images/survey.webp" },
} satisfies Record<string, OgCard>;

/** Everything a static page's opengraph-image.tsx needs to export. */
export function staticOg(path: keyof typeof STATIC_CARDS) {
  const card: OgCard = STATIC_CARDS[path];
  return { alt: ogAlt(card), image: () => ogImage(card) };
}
