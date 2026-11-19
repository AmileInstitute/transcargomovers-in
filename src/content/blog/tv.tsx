import { A } from "@/components/page/Blocks";
import { blogHref } from "@/lib/blog";
import type { BlogContent } from "./types";

/*
 * Sources (checked 2026-11-13):
 * - Manufacturer handling: LG owner's manual (model 50QNED87A6D, retailer-hosted PDF), "Lifting and moving the TV":
 *   move it in the original box or packing material; disconnect the power cord and all cables first; hold the top
 *   and bottom of the frame with the screen facing away from you; at least 2 people for a large TV; keep it upright,
 *   never on its side or tilted left or right; avoid jolts and excessive vibration; no pressure that flexes the
 *   frame; avoid touching the screen; when attaching the stand, lay the screen face down on a cushioned surface.
 *   "Mounting to the Wall": a solid wall perpendicular to the floor, qualified personnel for other building
 *   materials, LG recommends a qualified professional installer.
 * - Cold-weather tip (let a TV warm to room temperature for a couple of hours before switching it on after a cold
 *   trip): StorageCafe, "How to Move a TV" (checked 2026-11-13).
 * - Wall TVs planned and priced at the quote stage; foam, bubble wrap and a rigid layer for screens:
 *   /packing-moving-services and the published business facts on this site.
 * - SERP check (US-based search tool), "how to pack and transport TV and home theatre system": strongest results are
 *   Assureshift's home theatre guide, StorageCafe and ConsumerAffairs. They cover boxes, corners and cables, but miss
 *   manufacturer guidance, taking a TV off a wall bracket and refitting it on a different wall, and the checks to
 *   make on delivery before signing. This post covers those.
 */

export const tvPacking: BlogContent = {
  slug: "how-to-safely-pack-and-transport-your-tv-and-home-theatre-system",
  metaTitle: "How to Pack and Move a TV and Home Theatre Safely",
  metaDescription:
    "Pack and move a TV without cracking the screen: wall mount removal, original box or custom carton, keeping it upright, soundbar and delivery checks.",
  h1: "How to safely pack and transport your TV and home theatre system",
  lead: "Unplug and photograph every cable, take the TV off its wall bracket or stand with two people, and pack it in its original box or a rigid custom carton with foam over the screen. It must travel upright, never lying flat, because a flat panel bends under its own weight on a bumpy road. Switch it on and test every input before you sign the delivery note.",
  excerpt:
    "Wall-mounted or on a stand, in the original box or a custom carton: how to move a flat TV, soundbar and subwoofer, and what to check before you sign.",
  updated: "2026-11-13T19:17:00+05:30",
  image: {
    src: "/images/household-shifting.webp",
    alt: "Two Trans Cargo movers in navy uniforms carrying packed cartons through an apartment",
  },

  sections: [
    {
      id: "before",
      title: "Before anything is unplugged",
      intro:
        "Ten minutes spent here saves an evening behind the TV unit at the new house, trying to remember which HDMI port the set-top box used.",
      blocks: [
        {
          kind: "checklist",
          items: [
            "Photograph the back of the TV, the soundbar and the AV receiver with all cables still connected.",
            "Write down the model numbers of the TV and the wall bracket. You will need them if the bracket has to be replaced.",
            "Look for the original TV box in the loft or storeroom. The foam inserts matter more than the outer carton.",
            "Note your DTH or broadband account details, since the set-top box usually moves with you.",
            "Tell your mover at the quote stage if the TV is wall-mounted, and its screen size.",
          ],
        },
        {
          kind: "text",
          body: [
            <>
              Wall-mounted TVs, home theatre speakers fixed to the wall and large screens are planned and priced
              before moving day, so the crew brings the right tools and carton. If you want the TV and every other
              electronic item handled by people who do this daily, our{" "}
              <A href="/packing-moving-services">screen-safe packing with foam, bubble wrap and corrugated board</A>{" "}
              covers it from unplugging to refitting.
            </>,
          ],
        },
      ],
    },
    {
      id: "taking-down",
      title: "Wall-mounted or on a stand: taking the TV down",
      blocks: [
        {
          kind: "cards",
          items: [
            {
              title: "Wall-mounted TV",
              text: "One person holds the TV by the frame while the other releases the bracket locks or screws. Lift it straight up and off, never by the screen. Bag the screws and spacers, tape the bag to the bracket arm, and decide whether the wall plate comes with you. In a rented flat, the owner may want the holes filled.",
            },
            {
              title: "TV on a stand or legs",
              text: "LG's manual says to lay the screen face down on a cushioned table when fitting a stand, and the same applies when removing it. Put a folded blanket on the dining table, lay the TV on it, unscrew the legs and bag the screws with them.",
            },
            {
              title: "Refitting on a new wall",
              text: "LG asks for a solid wall perpendicular to the floor and a qualified installer for any other kind of wall. Before you choose the spot, find out what the wall is made of and where the concealed wiring runs.",
            },
            {
              title: "Projectors and screens",
              text: "Ceiling projectors come down with the lens cap on and travel in a padded carton. Pull-down screens are rolled fully up and carried flat as a long piece, never folded.",
            },
          ],
        },
      ],
    },
    {
      id: "packing",
      title: "Original box or custom packing for the TV",
      intro: "The manufacturers' own advice is to move a TV in the box it came in. When that box is gone, a custom carton is the next best choice.",
      blocks: [
        {
          kind: "table",
          caption: "Ways to pack a flat-screen TV for a move",
          head: ["Method", "When it works", "Watch out for"],
          rows: [
            ["Original box with its foam inserts", "Any move, any distance", "Foam that has crumbled or a box gone soft from a damp loft. Replace the outer carton if it is weak."],
            ["Custom TV carton from your mover", "No original box, local or long distance", "The carton should be sized to the screen. Foam sheet on the screen, bubble wrap around the body and corner guards inside."],
            ["Foam, bubble wrap and corrugated sheet, no carton", "Short local move with careful handling", "Nothing may lean on the screen. The TV rides upright against soft goods, and only for a short distance."],
            ["Blanket and tape at home", "Not recommended", "A blanket hides cracks until you switch on, and tape pulls the coating off the frame."],
          ],
          footnote: "Never put tape directly on the screen. Foam goes on first, then the outer layers.",
        },
      ],
    },
    {
      id: "transport",
      title: "Keeping it upright in the truck",
      blocks: [
        {
          kind: "steps",
          items: [
            {
              title: "Two people for a large screen",
              text: "LG's handling notes ask for at least two people for a large TV. Each holds the top and bottom of the frame with the screen facing away from the body.",
            },
            {
              title: "Upright, never flat",
              text: "Flat TVs are built to stand. Lying flat, the panel flexes over every bump, which is how screens crack with no mark on the carton. LG's manual says never to turn the TV on its side or tilt it left or right.",
            },
            {
              title: "Screen side to the soft goods",
              text: "Load the carton upright with the screen facing a mattress or a wrapped sofa, never another carton's corner. Strap it to the side of the truck so it cannot slide.",
            },
            {
              title: "Nothing on top",
              text: "No carton, however light, goes on the TV. Load it last if you can, so it is the first thing off.",
            },
            {
              title: "Let it warm up after a cold trip",
              text: "On a winter morning in the hills, or a long overnight journey, let the TV sit at room temperature for a couple of hours before switching it on, so any moisture inside can clear.",
            },
          ],
        },
      ],
    },
    {
      id: "home-theatre",
      title: "Soundbar, speakers, subwoofer and the cables",
      blocks: [
        {
          kind: "checklist",
          items: [
            "Soundbar: remove its wall bracket, wrap the bar in foam and pack it in a long carton. Bag the bracket and screws with it.",
            "Floor speakers: take them off their stands, cover the grille side with foam and pack each one upright in its own carton.",
            "Subwoofer: it is heavy and its cone faces outward or down, so pack it with the cone protected and mark the carton with an arrow for the right way up.",
            "AV receiver and amplifier: these are heavy boxes of electronics. Pack them like a computer, in anti-static wrap with foam on every side.",
            "Cables: wind each one loosely, tie it, and put a strip of masking tape on both ends with the port name written on it, such as HDMI 2 or SUB OUT.",
            "Put each device's cables, remote and power adapter in one bag and tape it to that device's carton.",
          ],
        },
        {
          kind: "note",
          title: "Coloured tape trick",
          body: "Give each device a colour: green for the set-top box, blue for the soundbar, red for the console. Put a strip of that colour on the cable and on the TV port it went into, and reconnecting takes a few minutes.",
        },
      ],
    },
    {
      id: "delivery-check",
      title: "What to check at delivery before you sign",
      intro: "Hidden screen damage only shows when the TV is switched on, so test it while the crew is still there.",
      blocks: [
        {
          kind: "checklist",
          items: [
            "Look at the carton first: crushed corners or a punctured side are worth a photo before you open it.",
            "Unpack it in front of the crew and look along the screen edges with a phone torch for chips.",
            "Fit the stand or wall bracket, then switch it on. Look for lines, dark patches and a cracked-glass pattern on a plain white screen.",
            "Test every input you use: set-top box, soundbar, streaming stick and console.",
            "Play something with bass to check the subwoofer and each speaker.",
            "Give the wall-mounted TV a firm, gentle pull to make sure the bracket is tight and level.",
            "Only then sign the delivery note, and write any problem on it.",
          ],
        },
        {
          kind: "text",
          body: [
            <>
              If something is wrong, do not repack the TV or throw away the carton. Our guide to{" "}
              <A href={blogHref("how-to-file-a-claim")}>recording transit damage and raising a claim with your mover</A>{" "}
              lists what to photograph and what to keep.
            </>,
          ],
        },
      ],
    },
  ],

  faqTitle: "Questions about moving a TV and home theatre",
  faqs: [
    {
      q: "Can a flat-screen TV be transported lying down?",
      a: "No. Flat TVs should travel upright, the way they stand at home. Lying flat, the panel flexes over every bump and can crack without any mark on the carton. LG's owner's manual tells users never to turn the TV on its side or tilt it left or right during transport.",
    },
    {
      q: "Do I need the original box to move my TV?",
      a: "The original box with its foam inserts is the best option, and manufacturers recommend it. Without it, a custom TV carton sized to the screen works well, with a foam sheet on the screen, bubble wrap around the body and corner guards inside. A blanket alone does not protect the screen.",
    },
    {
      q: "Who removes and refits a wall-mounted TV during a move?",
      a: "Tell your mover at the quote stage, so removal and refitting are planned and priced in advance. The new wall should be solid and perpendicular to the floor. LG recommends a qualified installer, especially for walls that are not solid brick or concrete.",
    },
    {
      q: "How do I remember which cable goes where?",
      a: "Photograph the back of every device before unplugging, then label both ends of each cable with masking tape and the port name, such as HDMI 2. Bag each device's cables and remote together and tape the bag to that device's carton, so nothing is mixed up.",
    },
    {
      q: "What should I check when the TV is delivered?",
      a: "Inspect the carton, unpack it in front of the crew, and check the screen edges for chips. Switch it on with a plain white picture to spot lines or dark patches, test every input and speaker, and check that a wall bracket is tight. Write any problem on the delivery note before signing.",
    },
  ],
};
