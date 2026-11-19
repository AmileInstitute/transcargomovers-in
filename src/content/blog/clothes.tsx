import { A } from "@/components/page/Blocks";
import { blogHref } from "@/lib/blog";
import type { BlogContent } from "./types";

/*
 * Sources (checked 2026-11-13):
 * - Chandigarh rainfall: India Meteorological Department climatological normals 1991-2020, Chandigarh station
 *   (as used on this site's Baddi page): June 146.7 mm, July 275.6 mm, August 273.0 mm, September 154.6 mm.
 * - Clothes moths: Colorado State University Extension, "Clothes Moths" fact sheet: larvae need vitamin B and salts
 *   that clean wool lacks; perspiration and food soiling supply them, so soiled spots are attacked first.
 *   National Pesticide Information Center (Oregon State University), "Clothes moths": wash or dry-clean items before
 *   storage and keep them in airtight containers.
 * - Items to keep with you (cash, jewellery, documents): /packing-moving-services on this site.
 * - Storage facility with climate control and 24/7 surveillance: site FAQ (src/lib/site.ts).
 * - SERP check (US-based search tool), "how to pack clothes for house shifting India": strongest results are
 *   PropertyPistol, NoBroker and Indian mover blogs. They cover decluttering, vacuum bags and wardrobe boxes, but
 *   miss moth protection, monsoon damp, heavy ethnic wear such as zari sarees and lehengas, and labelling by family
 *   member. This post covers those.
 */

export const clothesPacking: BlogContent = {
  slug: "how-to-pack-clothes-efficiently-for-a-house-move-trans-cargo-movers",
  metaTitle: "How to Pack Clothes for a House Move: Sarees to Woollens",
  metaDescription:
    "Pack a family's clothes for a move: sorting wardrobes, cartons vs suitcases vs vacuum bags, sarees and lehengas, woollens and moths, and monsoon damp.",
  h1: "How to pack clothes efficiently for a house move",
  lead: "Sort every wardrobe first and move only what you will wear, then pack by person and by season: hanging clothes in wardrobe cartons, folded everyday wear in suitcases and medium cartons, and woollens washed and sealed in bags. Keep zari sarees and lehengas flat in cloth, away from plastic and vacuum bags. In the monsoon, line every carton and never pack anything that is even slightly damp.",
  excerpt:
    "Sorting wardrobes, choosing between cartons, suitcases and vacuum bags, packing ethnic wear and woollens, and keeping clothes dry in a Chandigarh monsoon.",
  updated: "2026-11-13T19:17:00+05:30",
  image: {
    src: "/images/doorstep.webp",
    alt: "Trans Cargo mover handing a sealed carton to a couple at the door of their new home",
  },

  sections: [
    {
      id: "sort",
      title: "Sort the wardrobes before you buy a single carton",
      intro:
        "Clothes fill more cartons than most families expect, so sorting them is the cheapest way to make the move smaller.",
      blocks: [
        {
          kind: "checklist",
          title: "Make four piles for each person",
          items: [
            "Wear now: clothes for the current season and the first two weeks in the new house.",
            "Next season: woollens in summer, cottons in winter. These are packed first and opened last.",
            "Occasions: wedding wear, sherwanis, heavy sarees and lehengas. Packed separately with more care.",
            "Let go: anything that has not been worn in two years, children's outgrown clothes and old uniforms. Donate, pass on or recycle.",
          ],
        },
        {
          kind: "text",
          body: [
            <>
              Do it one person at a time, with that person present. Sorting a teenager&apos;s cupboard without them
              only means repacking later. Once the piles are made, you know how many cartons you need. If you want
              the packing itself done for you, our{" "}
              <A href="/packing-moving-services">wardrobe cartons and person-by-person labelling</A> come as part of
              the service.
            </>,
          ],
        },
      ],
    },
    {
      id: "containers",
      title: "Wardrobe cartons, suitcases or vacuum bags",
      blocks: [
        {
          kind: "table",
          caption: "Choosing a container for clothes",
          head: ["Container", "Best for", "Avoid for"],
          rows: [
            ["Wardrobe carton with a hanging rod", "Shirts, suits, blazers, sherwanis and kurtas that live on hangers", "Folded clothes, which slide to the bottom"],
            ["Suitcases and trolley bags", "Everyday wear, children's clothes, the first-week bag", "Heavy items. A suitcase full of books breaks its wheels."],
            ["Medium cartons", "Folded clothes, bedsheets, towels and curtains", "Silk and zari. Cardboard can mark them in damp weather."],
            ["Vacuum bags", "Quilts, razais, pillows, sweaters and jackets", "Zari, sequins, embroidery and leather, which crush or crease"],
            ["Plastic storage boxes with lids", "Woollens and anything going to storage", "Clothes that are not completely dry"],
          ],
          footnote: "Roll T-shirts, jeans and night suits. Fold shirts and formal trousers. Hang anything that creases easily.",
        },
      ],
    },
    {
      id: "ethnic-wear",
      title: "Sarees, lehengas and suits",
      intro: "Ethnic wear is often the most expensive clothing in an Indian home, and the easiest to damage with the wrong packing.",
      blocks: [
        {
          kind: "cards",
          items: [
            {
              title: "Silk and zari sarees",
              text: "Fold each one in a soft cotton or muslin cloth and lay them flat, a few to a carton. Plastic can trap moisture against the silk in humid weather. Change the fold line from the one it was stored in.",
            },
            {
              title: "Lehengas and heavy work",
              text: "Turn the skirt inside out so the embroidery faces in, and keep it in its own garment bag. Lay it on top in a carton, with nothing heavy on it. Never in a vacuum bag.",
            },
            {
              title: "Suits and dupattas",
              text: "Keep each suit with its dupatta in one bag so sets stay together. Cotton suits can be rolled. Chiffon and georgette dupattas are folded in tissue or old newspaper.",
            },
            {
              title: "Sherwanis and blazers",
              text: "Leave them on their hangers, in garment covers, inside a wardrobe carton. Buttons and brooches that come off go in a small bag pinned to the hanger.",
            },
          ],
        },
      ],
    },
    {
      id: "woollens",
      title: "Woollens, quilts and moth protection",
      blocks: [
        {
          kind: "text",
          body: [
            <>
              A carton of sweaters can sit unopened for months after a move, which gives moths plenty of time. Colorado
              State University Extension notes that clothes moth larvae need nutrients that clean wool lacks, and get
              them from sweat and food stains. The soiled spots are the ones eaten first. Washing or dry-cleaning
              woollens before they go in a carton is the step that protects them most.
            </>,
          ],
        },
        {
          kind: "checklist",
          items: [
            "Wash or dry-clean shawls, sweaters and coats before packing, even if they look clean.",
            "Let them dry fully in the sun for a day. Pack nothing warm or damp.",
            "Seal them in zip bags, vacuum bags or a plastic box with a lid. The Oregon State pest information centre recommends airtight storage.",
            "Pack razais and blankets in vacuum bags. A double-bed razai shrinks to a fraction of its size.",
            "Pashmina and other fine shawls go in their own bags, away from everyday wear.",
            "Open the woollen cartons within a few weeks of arriving and air everything in the sun.",
          ],
        },
      ],
    },
    {
      id: "monsoon",
      title: "Keeping clothes dry in a Chandigarh monsoon",
      intro:
        "July and August each bring about 275 mm of rain to Chandigarh on average, by IMD's 1991 to 2020 normals, and June and September add about 150 mm each. A move in these months needs a few extra steps.",
      blocks: [
        {
          kind: "checklist",
          items: [
            "Do the last laundry three or four days before the move, not the night before. Clothes dry slowly in monsoon humidity.",
            "Line each clothes carton with a plastic sheet or a large bin bag, then fold the top over before taping.",
            "Drop a few silica gel sachets into cartons of silk, leather and woollens.",
            "Keep cartons off the floor on a plastic sheet or a cot, not on a damp verandah.",
            "Check that the truck is covered, and ask for clothes cartons to be loaded in the middle, away from the doors.",
            "Unpack clothes within a day or two. A sealed carton in a humid room starts to smell.",
          ],
        },
        {
          kind: "text",
          body: [
            <>
              If the new house is not ready or has less cupboard space, off-season clothes can wait in{" "}
              <A href="/warehousing-services">dry, climate-controlled storage for clothes and bedding</A> until you
              need them.
            </>,
          ],
        },
      ],
    },
    {
      id: "shoes-labels",
      title: "Shoes, labels and the first-week bag",
      blocks: [
        {
          kind: "cards",
          items: [
            {
              title: "Shoes",
              text: "Clean the soles, stuff each shoe with socks or paper so it keeps its shape, and put each pair in a bag. Heavy shoes go at the bottom of the carton and sandals on top. Leather shoes and handbags get a silica gel sachet.",
            },
            {
              title: "Label by person and room",
              text: "Give each family member a colour of tape or marker. Write the person, the room and the season on two sides of the carton, such as RIYA, BEDROOM 2, WINTER. The crew carries each carton straight to the right room.",
            },
            {
              title: "The first-week bag",
              text: "One bag per person with a week of clothes, nightwear, a towel, school or office wear, medicines and a phone charger. It travels with you in the car, not in the truck.",
            },
            {
              title: "Keep valuables out of clothes",
              text: (
                <>
                  Jewellery and cash hidden in a carton of clothes are easy to forget and hard to trace. Carry them
                  with you, along with certificates and passports. Our guide to{" "}
                  <A href={blogHref("how-to-pack-books")}>packing certificates, passports and household papers</A>{" "}
                  covers what to keep in your own bag.
                </>
              ),
            },
          ],
        },
      ],
    },
  ],

  faqTitle: "Questions about packing clothes for a move",
  faqs: [
    {
      q: "What is the best way to pack clothes for moving?",
      a: "Sort each wardrobe first and pack by person and season. Use wardrobe cartons with a hanging rod for clothes on hangers, suitcases and medium cartons for folded wear, and vacuum bags for quilts and sweaters. Roll casual clothes, fold formal ones and label each carton with the person, room and season.",
    },
    {
      q: "Should I use vacuum bags for clothes when moving?",
      a: "Use them for quilts, razais, pillows, sweaters and jackets, where they save a lot of space. Avoid them for zari sarees, lehengas, sequinned or embroidered clothes and leather, which crush and crease under the pressure. Make sure everything is completely dry before it is sealed.",
    },
    {
      q: "How do I pack silk sarees for shifting?",
      a: "Wrap each saree in a soft cotton or muslin cloth and lay them flat, a few to a carton, with nothing heavy on top. Avoid plastic, which traps moisture against the silk. Change the fold line, and unpack and air the sarees soon after you arrive.",
    },
    {
      q: "How do I protect woollens from moths during a move?",
      a: "Wash or dry-clean them before packing, because moth larvae feed first on sweat and food stains. Dry them fully, then seal them in zip bags, vacuum bags or a plastic box with a lid. Open the cartons within a few weeks of the move and air the woollens in the sun.",
    },
    {
      q: "How do I keep clothes dry when moving in the monsoon?",
      a: "Finish laundry a few days before the move, line each carton with plastic, add silica gel sachets to cartons of silk, leather and woollens, and keep cartons off damp floors. Check that the truck is covered, load clothes away from the doors, and unpack within a day or two.",
    },
  ],
};
