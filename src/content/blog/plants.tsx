import { A } from "@/components/page/Blocks";
import { blogHref } from "@/lib/blog";
import type { BlogContent } from "./types";

/*
 * Sources (checked 2026-11-13):
 * - Chandigarh mean daily maximum 38.6°C in May and 37.7°C in June; Shimla mean January minimum 1.7°C; Manali mean
 *   January minimum -1.1°C: India Meteorological Department, climatological normals 1991 to 2020 (as used on this
 *   site's city pages).
 * - Closed car heats up by about 22°C (40°F) on average within an hour, 80 percent of the rise in the first
 *   30 minutes, and a slightly open window makes little difference: McLaren, Null and Quinn, "Heat stress from
 *   enclosed vehicles", Pediatrics, July 2005 (Stanford press release, 5 Jul 2005).
 * - Many foliage plants are damaged if the temperature drops much below 10°C (50°F); wrap plants in newspaper or
 *   paper bags in winter, carry them in the front of the car with the heater on, not the boot; shade plants from
 *   direct sun in the car even with the AC on: University of Arkansas Cooperative Extension, "Transporting House
 *   Plants" (2013). Chilling injury below 10°C: University of Florida IFAS Extension; Clemson HGIC.
 * - Acclimatising: move plants from shade to brighter spots gradually over about a week (Clemson HGIC).
 * - Live version of this post (transcargomovers.in, checked 2026-11-13) for intent: prune early, repot cracked pots
 *   into plastic a week before, water two days before, load last and unload first, no repotting for a week or two.
 * - Interstate plant movement rules: no official source found for household potted plants moving between states,
 *   so this post does not state any.
 * - SERP check, "how to move plants during relocation" (US-based search tool): results are mover blogs (MoveBuddha,
 *   ServiceSutra, ShiftingWale) with generic tips. None gives numbers for heat inside a closed vehicle, the cold
 *   threshold for houseplants, or plans for the Indian summer and for hill towns in winter. This post does.
 */

export const movingPlants: BlogContent = {
  slug: "how-to-move-plants-during-relocation-dos-and-donts",
  metaTitle: "How to Move Plants When Shifting House: Dos and Don'ts",
  metaDescription:
    "How to move potted plants when you shift house: prep two weeks ahead, watering, pots, car or truck, and keeping plants alive in summer heat and hill cold.",
  h1: "How to move plants when you shift house: dos and don'ts",
  lead: "Move your plants last and unpack them first. Water them two or three days before the move, not on the day, swap clay pots for light plastic ones, and carry the plants you care about in your own car rather than the truck. In May and June keep them out of a parked car, and in winter, when moving to a hill town, wrap them and keep them above about 10°C.",
  excerpt: "Two weeks of prep, car or truck, and how to get potted plants through Chandigarh's summer and a hill-town winter.",
  updated: "2026-11-13T19:17:00+05:30",
  image: {
    src: "/images/quote-mover-boxes.webp",
    alt: "Trans Cargo mover carrying cartons up the ramp into a moving truck",
  },

  sections: [
    {
      id: "decide",
      title: "Car or truck: decide where each plant travels",
      blocks: [
        {
          kind: "text",
          body: [
            <>
              Plants are living cargo in a truck built for furniture. The cargo box is closed, dark and not
              ventilated, and it heats up in the sun. On a short move across the tricity a hardy plant can ride in the
              truck for an hour or two without trouble. On a long move, where the truck may be on the road for a day
              or more, plants belong in your car. Tell the mover how many plants there are when you ask for{" "}
              <A href="/household-shifting-services">shifting a home with balcony plants and garden pots</A>, so space
              and handling are planned in advance.
            </>,
          ],
        },
        {
          kind: "table",
          caption: "Where each kind of plant should travel",
          head: ["Plant", "Best way to move it", "Why"],
          rows: [
            ["Small indoor plants (money plant, snake plant, succulents)", "Car, in an open carton on the floor", "Easy to carry, and they do not like heat or rough handling"],
            ["Large potted plants and palms", "Truck on a local move, loaded last", "Too big for a car; a short ride is fine if they are tied upright"],
            ["Plants in big clay or ceramic pots", "Repot into plastic first, then car or truck", "Heavy pots crack and can break other things in the load"],
            ["Plants in flower or with fresh growth", "Car only", "Soft new growth bruises and snaps in a moving truck"],
            ["Cuttings and seedlings", "Car, in a closed plastic box with air holes", "They dry out fast and weigh almost nothing"],
            ["Very large garden plants in the ground", "Leave or give away", "Digging up an established plant usually costs it more than it gains"],
          ],
        },
      ],
    },
    {
      id: "prep",
      title: "Get plants ready in the two weeks before",
      blocks: [
        {
          kind: "steps",
          items: [
            {
              title: "Two weeks before: prune and check for pests",
              text: "Cut back dead leaves and long stems, so the plant is compact and easier to pack. Look under the leaves and on the soil for mealybugs and other pests. Treat a sick plant now or leave it behind, so pests do not spread to the rest.",
            },
            {
              title: "One week before: change the pots",
              text: "Move plants from cracked, heavy clay or ceramic pots into plastic nursery pots of the same size. Doing it a week ahead gives the roots time to settle before the journey.",
            },
            {
              title: "Two or three days before: water",
              text: "Give a normal watering, enough that the root ball is moist. Do not water on moving day: wet soil makes the pot heavy, leaks onto cartons and can rot roots in a closed box.",
            },
            {
              title: "The day before: tidy up",
              text: "Empty the saucers, tie trailing or climbing stems loosely to a stick, and wrap spiny cacti in a few sheets of newspaper so they can be handled.",
            },
            {
              title: "Moving morning: pack them last",
              text: "Stand each pot in an open-top carton with crumpled paper around the base so it cannot tip. Leave the top open for air, and keep the plants aside until the truck is almost full.",
            },
          ],
        },
      ],
    },
    {
      id: "moving-day",
      title: "Dos and don'ts on moving day",
      blocks: [
        {
          kind: "checklist",
          title: "Do",
          items: [
            "Load plants last and unload them first.",
            "Keep pots upright, and wedge the cartons so they do not slide on turns.",
            "In the car, put plants on the floor or the back seat and shade them from direct sun.",
            "Open a window or run the AC on long drives, and stop in the shade.",
            "Label the cartons 'Plants, this side up, do not stack'.",
          ],
        },
        {
          kind: "checklist",
          title: "Don't",
          items: [
            "Don't leave plants in a parked car in the sun, even for a short stop.",
            "Don't seal plants in closed cartons or plastic bags for the journey.",
            "Don't put plant cartons under heavy boxes or furniture.",
            "Don't carry plants in the boot in winter or summer.",
            "Don't fertilise in the last two weeks; tender new growth suffers most in transit.",
          ],
        },
      ],
    },
    {
      id: "weather",
      title: "Hot plains and cold hills: plan for the weather",
      intro: "Plan the move around the season. These are the temperatures plants face on the way.",
      blocks: [
        {
          kind: "cards",
          items: [
            {
              title: "Summer on the plains",
              text: "Chandigarh averages 38.6°C by day in May and 37.7°C in June. A closed car in the sun heats up by about 22°C within an hour, most of it in the first half hour, and a slightly open window hardly helps. That is enough to cook a plant. Move early in the morning and never leave plants in a parked vehicle.",
            },
            {
              title: "Winter in the hills",
              text: "Many common houseplants are damaged when it drops much below 10°C. Shimla averages 1.7°C on January nights and Manali falls below freezing. For a winter move to the hills, wrap each plant in newspaper or paper bags, carry it in the car with the heater on, and get it indoors on arrival.",
            },
            {
              title: "Monsoon",
              text: "Rain is less of a problem for plants than for cartons. Keep plant cartons away from the furniture, because wet soil and wet cardboard together will stain fabric and wood.",
            },
          ],
        },
        {
          kind: "text",
          body: [
            <>
              If you have a choice of dates, a mild month makes life easier for people and plants alike. See{" "}
              <A href={blogHref("reasons-why-moving-during-the-off-season")}>picking a cooler, quieter month for the move</A>
              .
            </>,
          ],
        },
      ],
    },
    {
      id: "after",
      title: "Settling plants into the new home",
      blocks: [
        {
          kind: "checklist",
          items: [
            "Unpack plants on the first day, before the furniture is set up, and water lightly if the soil is dry.",
            "Keep them in bright shade for the first few days, even sun-loving ones, then move them into stronger light over about a week.",
            "Wait at least a week or two before repotting into the final pots.",
            "Expect a few yellow or dropped leaves. Most plants recover once they adjust to the new light and air.",
            "Moving from the plains to a hill town, keep tropical plants indoors from late autumn until spring.",
          ],
        },
      ],
    },
  ],

  faqTitle: "Questions about moving plants",
  faqs: [
    {
      q: "Can packers and movers carry plants in the truck?",
      a: "On a short local move, hardy potted plants can usually travel in the truck if they are loaded last, kept upright in open cartons and unloaded first. The cargo box is closed and gets hot, so on a long-distance move, or with delicate plants, carry them in your own car instead.",
    },
    {
      q: "When should I water plants before shifting house?",
      a: "Water them normally two or three days before the move, so the roots are moist but the soil has drained. Avoid watering on moving day. Wet soil makes pots heavy, leaks onto other cartons and can rot roots when the plant is boxed for several hours.",
    },
    {
      q: "How do I move plants in summer heat?",
      a: "Move early in the morning, carry plants in the cabin of a car with the AC on, and shade them from direct sun. Never leave them in a parked car. A closed car in the sun heats up by about 22°C within an hour, which is enough to kill most houseplants.",
    },
    {
      q: "How do I protect plants when moving to a hill town in winter?",
      a: "Wrap each plant in newspaper or paper bags, carry it inside the car with the heater on rather than in the boot, and bring it indoors as soon as you arrive. Many houseplants are damaged when temperatures fall much below 10°C, and towns like Shimla drop close to freezing on January nights.",
    },
    {
      q: "Should I repot plants after moving?",
      a: "Not straight away. Moving is already a shock for the plant, and repotting adds another. Wait at least a week or two, until the plant has settled into its new light and temperature. If a pot cracked during the move, repot it only into a temporary plastic pot.",
    },
  ],
};
