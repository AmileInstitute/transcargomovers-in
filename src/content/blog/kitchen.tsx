import { A } from "@/components/page/Blocks";
import { blogHref } from "@/lib/blog";
import type { BlogContent } from "./types";

/*
 * Sources (checked 2026-11-13):
 * - LPG transfer and termination: Indian Oil Corporation, "Citizen Charter on Marketing of Petroleum Products",
 *   September 2026 (iocl.com), section 5.4: same distributor area = address update; another distributor in the
 *   same city or town = Transfer Termination Voucher (TTV) without surrendering equipment; another city or town =
 *   surrender cylinder and regulator for a Termination Voucher (TV), deposit refunded, TV prepared within one
 *   working day, original Subscription Voucher needed, consumer may keep the pressure regulator. Online portability
 *   between Indane distributors in the same area via the IOCL portal or IndianOil ONE app. Safety guidelines: keep
 *   cylinders upright, away from heat; safety cap on the valve of unused cylinders, full or empty; leak helpline 1906.
 * - HP Gas and Bharatgas use a similar transfer and voucher system (BankBazaar HP Gas and Bharatgas transfer
 *   guides, checked 2026-11-13). Third-party, so the post tells readers to confirm forms with their distributor.
 * - Fridge transport: LG support, "How to transport an LG refrigerator" (lg.com, checked 2026-11-13): move upright;
 *   lying down can damage the compressor and gas line; if it could not travel upright, let it stand upright for a
 *   full day before connecting power.
 * - Items Trans Cargo does not carry (filled LPG cylinders, open food): /packing-moving-services on this site.
 * - Defrost 24 hours ahead and start kitchen packing 5 to 7 days before: the live version of this post.
 * - SERP check (US-based search tool), "how to pack kitchen items for moving India": strongest results are NoBroker's
 *   kitchen guide and Indian mover blogs. They cover cartons, plates, spices and labels, but none covers the LPG
 *   transfer or termination voucher, the gas stove, pressure cookers, mixer-grinder jars or a fridge defrost
 *   timeline. This post covers those.
 */

export const kitchenPacking: BlogContent = {
  slug: "how-to-pack-and-move-a-full-kitchen-without-breaking-anything",
  metaTitle: "How to Pack a Kitchen for Moving: Utensils, Gas and Fridge",
  metaDescription:
    "Pack an Indian kitchen for a move: steel and glass, pressure cookers, mixer jars, the LPG cylinder and voucher, fridge defrosting and the pantry.",
  h1: "How to pack and move a full kitchen without breaking anything",
  lead: "Pack the kitchen over five to seven days: rarely used utensils and glass first, everyday steel last, and the fridge switched off 24 hours before the truck comes. The LPG cylinder never goes in the moving truck. Sort it out with your gas distributor, who will update your address, give you a transfer voucher or take the cylinder back against a termination voucher, depending on where you are moving.",
  excerpt:
    "A week-long plan for an Indian kitchen: steel and glass, pressure cookers, the mixer-grinder, the gas connection, the fridge and the masala dabba.",
  updated: "2026-11-13T19:17:00+05:30",
  image: {
    src: "/images/packing-moving.webp",
    alt: "Trans Cargo packer wrapping a ceramic vase in bubble wrap",
  },

  sections: [
    {
      id: "plan",
      title: "A week-by-week plan for the kitchen",
      intro:
        "The kitchen holds more separate pieces than any other room in an Indian home, and you need it working almost until the last day. So it is packed in stages.",
      blocks: [
        {
          kind: "table",
          caption: "Kitchen packing timeline",
          head: ["When", "What to do"],
          rows: [
            ["7 days before", "Stop buying groceries in bulk. Pack the dinner set, glass bowls, festival utensils, extra pressure cookers and anything on the top shelves."],
            ["5 days before", "Call your gas distributor about the connection. Sort the pantry: finish open packets, give away what you will not carry."],
            ["3 days before", "Pack small appliances you can live without: OTG, sandwich maker, juicer, extra mixer jars."],
            ["1 day before", "Switch off and defrost the fridge. Cook a simple last meal. Disconnect the stove and hand over or close the cylinder as agreed."],
            ["Moving morning", "Pack the last steel plates, the kettle and the essentials carton. Wipe and dry the fridge."],
            ["First evening", "Unpack the essentials carton first, then the stove and the everyday steel."],
          ],
        },
        {
          kind: "text",
          body: [
            <>
              If you would rather not handle crockery at all, our{" "}
              <A href="/packing-moving-services">packers who wrap crockery and steel utensils piece by piece</A> can
              pack just the kitchen while you do the rest of the house. It is the room where professional packing
              saves the most time, because every glass and plate has to be wrapped on its own.
            </>,
          ],
        },
      ],
    },
    {
      id: "utensils",
      title: "Steel, glass, crockery and the pressure cooker",
      intro: "Each material breaks or dents in its own way, so each is packed differently.",
      blocks: [
        {
          kind: "cards",
          items: [
            {
              title: "Steel thalis, katoris and dabbas",
              text: "Steel does not break, but it dents and scratches. Nest katoris and glasses inside each other with a sheet of paper between them, stack thalis flat, and tape the lids of steel dabbas shut. Steel is heavy, so use medium cartons and fill the top with kitchen towels.",
            },
            {
              title: "Glass and crockery",
              text: "Wrap every plate on its own and stand plates on edge in the carton, like files in a drawer. Glasses go upright with paper stuffed inside them. Put a layer of crumpled paper at the bottom and top of the carton, and fill every gap so nothing can slide.",
            },
            {
              title: "Pressure cookers",
              text: "Take out the gasket and the whistle, wash and dry them, and put both in a small zip bag taped inside the cooker. Turn the lid upside down on the body so the handle does not take a knock. Do the same for each cooker size.",
            },
            {
              title: "Kadai, tawa and non-stick pans",
              text: "Put a paper plate or a folded cloth between non-stick pans so the coating does not scratch. Iron tawas and kadais are heavy: pack two or three per small carton, never in a big box with glass.",
            },
            {
              title: "Knives and sharp tools",
              text: "Wrap each blade in thick cardboard or a folded newspaper, tape it, and bundle the knives together. Write SHARP on the carton so nobody puts a hand in blind.",
            },
          ],
        },
      ],
    },
    {
      id: "appliances",
      title: "Mixer-grinder, microwave and small appliances",
      blocks: [
        {
          kind: "checklist",
          items: [
            "Mixer-grinder: wash and dry every jar, take the jars off the base, and wrap each one separately. Blades stay inside the jars with the lids taped on.",
            "Wrap the mixer base on its own and coil the cord with a rubber band. Keep the jars and the base in the same carton so they arrive together.",
            "Microwave and OTG: take out the glass turntable and the racks and wrap them separately. Tape the door shut and pack the body in its original box if you still have it.",
            "Water purifier: drain it and ask about uninstalling and refitting at the quote stage, since wall-fitted units need a technician's visit.",
            "Chimney: if it is ducted and fixed to the wall, decide early whether it is moving with you or staying for the next tenant.",
            "Put every charger, remote and small part in a bag taped to the appliance it belongs to.",
          ],
        },
      ],
    },
    {
      id: "gas",
      title: "Gas cylinder and stove: what your distributor needs",
      intro:
        "Filled LPG cylinders cannot travel in a goods vehicle, so the gas connection is something you sort out yourself, a few days before the move.",
      blocks: [
        {
          kind: "steps",
          items: [
            {
              title: "Moving within your distributor's area",
              text: "Indian Oil's citizen charter says the registered address is updated. Visit the distributor with proof of the new address.",
            },
            {
              title: "Moving to another distributor in the same town",
              text: "The current distributor issues a Transfer Termination Voucher (TTV), and the connection moves without surrendering the cylinder. Between Indane distributors in the same area this can also be done online on the IOCL portal or the IndianOil ONE app.",
            },
            {
              title: "Moving to another city or town",
              text: "Surrender the cylinder and regulator to your distributor. You get a Termination Voucher (TV) and the refund of your security deposit, usually within one working day. Take the TV to a distributor near your new home to restart the connection.",
            },
            {
              title: "Carry the papers yourself",
              text: "Keep the original Subscription Voucher, the consumer card and the TV or TTV in your documents folder, not in a carton. The charter lets you keep your pressure regulator and use it at the new place.",
            },
          ],
        },
        {
          kind: "note",
          title: "Moving inside the tricity?",
          body: "Chandigarh, Mohali and Panchkula are three separate towns, so ask your distributor whether your move counts as the same town or another town before you surrender anything. HP Gas and Bharatgas run a similar voucher system; ask your distributor for its forms.",
        },
        {
          kind: "text",
          body: [
            <>
              The stove itself is easy. Close the regulator, disconnect the hose, and lift off the pan supports and
              brass burner caps. Wrap the burners in paper inside a small bag and tape the bag to the stove. A glass-top
              hob gets a sheet of cardboard over the glass before it is wrapped. If you are keeping a cylinder until
              the last day, follow Indian Oil&apos;s safety rules: keep it upright, away from heat, with the safety
              cap on the valve whether it is full or empty. For any smell of gas, the emergency number is 1906.
            </>,
          ],
        },
      ],
    },
    {
      id: "fridge",
      title: "The fridge: a 24-hour defrost timeline",
      blocks: [
        {
          kind: "steps",
          items: [
            {
              title: "Two days before",
              text: "Stop stocking it. Use up milk, curd, paneer and vegetables, and move the few things left into a cool box.",
            },
            {
              title: "The day before",
              text: "Switch it off at the wall 24 hours before loading. Leave the doors open with an old towel at the bottom and a tray under the drain pan to catch the water.",
            },
            {
              title: "Moving morning",
              text: "Wipe the inside dry so it does not smell after a day shut. Take out the glass shelves and drawers and wrap them separately. Tape the doors shut and coil the cord to the back.",
            },
            {
              title: "In the truck",
              text: "LG's own transport guidance says to move a fridge upright, because lying it down can damage the compressor and the gas pipe. We always load it standing.",
            },
            {
              title: "At the new home",
              text: "Let it stand in place before switching it on. If a fridge ever had to lie down, LG advises a full day upright before connecting power. Check your model's manual for the waiting time it gives.",
            },
          ],
        },
      ],
    },
    {
      id: "pantry",
      title: "Spices, pickles and the pantry, and what to pack last",
      blocks: [
        {
          kind: "checklist",
          title: "Pantry",
          items: [
            "Masala dabba: put a sheet of cling film under the lid, press the lid down and tape it. Carry it in your bag if you can, since the smell of turmeric in a carton of clothes never quite goes.",
            "Spice and pickle bottles: tighten the lids, tape them, and pack them upright in a small carton lined with newspaper. Pickles in oil go in a zip bag first.",
            "Atta, rice and dal: seal open bags with tape and pack them in a carton of their own. A pierced atta bag leaks all over the carton.",
            "Oil, ghee and vinegar: only sealed bottles travel. Open bottles go in a bag inside a bucket.",
            "Perishables do not go in the truck. Finish them, give them to the house help or neighbours, or carry them in a cool box.",
          ],
        },
        {
          kind: "cards",
          items: [
            {
              title: "Pack last, unpack first",
              text: "One carton marked KITCHEN FIRST: a pan, a pressure cooker, the kettle, two plates, glasses and spoons per person, tea, sugar, salt, a few spices, a knife, dish soap, a sponge and a box of matches. With this you can make tea and a simple meal on the first evening.",
            },
            {
              title: "If something arrives broken",
              text: (
                <>
                  Photograph it in the open carton before you move anything, and tell the crew before they leave. Our
                  guide on <A href={blogHref("how-to-file-a-claim")}>what to do when crockery or glass reaches you damaged</A>{" "}
                  explains how a claim is made.
                </>
              ),
            },
          ],
        },
      ],
    },
  ],

  faqTitle: "Questions about packing a kitchen for a move",
  faqs: [
    {
      q: "How many days does it take to pack a kitchen?",
      a: "Plan for five to seven days if you are packing yourself. Start with rarely used utensils, glass and the dinner set, move to small appliances a few days before, and keep everyday steel, the stove and an essentials carton for the last day. Professional packers can usually pack a full kitchen in a few hours.",
    },
    {
      q: "Can packers and movers carry my LPG cylinder?",
      a: "No. Filled LPG cylinders are not carried in a moving truck for safety reasons. Depending on where you are moving, your distributor will update your address, issue a Transfer Termination Voucher, or take the cylinder back against a Termination Voucher and refund your deposit, so you can restart the connection near your new home.",
    },
    {
      q: "How long before moving should I switch off the fridge?",
      a: "Switch it off 24 hours before loading, with the doors open and a towel and tray in place to catch the water. Wipe it dry on the morning of the move, remove the shelves, tape the doors and move it upright. At the new home, let it stand before you switch it on.",
    },
    {
      q: "How do I pack a pressure cooker for moving?",
      a: "Remove the gasket and whistle, wash and dry them, and put them in a small zip bag taped inside the cooker. Place the lid upside down on the body so the handle is protected, wrap the cooker in paper and pack it in a medium carton with other steel utensils.",
    },
    {
      q: "What should I pack last from the kitchen?",
      a: "Pack one essentials carton last and unpack it first: a pan, the pressure cooker, a kettle, plates, glasses and spoons for each person, tea, sugar, salt, a few spices, a knife, dish soap and matches. It lets you cook a simple meal on the first evening without opening every carton.",
    },
  ],
};
