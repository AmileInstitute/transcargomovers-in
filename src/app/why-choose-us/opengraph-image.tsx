import { OG_SIZE, OG_TYPE, staticOg } from "@/lib/og";

/** Share card for /why-choose-us (see src/lib/og.tsx). */
const og = staticOg("/why-choose-us");

export const alt = og.alt;
export const size = OG_SIZE;
export const contentType = OG_TYPE;
export default og.image;
