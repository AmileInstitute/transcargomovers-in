import { A } from "@/components/page/Blocks";
import { blogHref } from "@/lib/blog";
import type { BlogContent } from "./types";

/*
 * Sources (checked 2026-11-13):
 * - Live version of this post (transcargomovers.in): RC, insurance and photo ID at pickup; photos from several angles
 *   before loading; check the vehicle on arrival before signing. Prose not reused.
 * - Dera Bassi: Mohali district, Punjab; on the Chandigarh-Delhi highway; "near the boundary of Haryana, Punjab and
 *   Union Territory of Chandigarh"; about 31 km from Ambala Cantt junction (Wikipedia, "Dera Bassi").
 *   22 km from our Chandigarh base and the Dera Bassi bike price band: src/lib/cities.ts, src/content/cities/pricing.ts.
 * - Motor Vehicles Act 1988, section 47: a vehicle registered in one state and kept in another for more than twelve
 *   months needs a new registration mark there; financier's NOC if the vehicle is on loan (Transport Department,
 *   Andhra Pradesh, aptransport.org "Assignment of new registration mark", which lists RC, address proof, NOC,
 *   insurance, PUC and tax payment; section text via devgan.in).
 * - CMV Rules 1989, rule 54: application in Form 27 with the NOC in Form 28 (Indian Kanoon copy of the rules).
 * - Punjab NOC: Form 28, RC, insurance, motor vehicle tax paid up to date, PUC, police verification certificate,
 *   Aadhaar; NOC valid 6 months; online route through Parivahan (WikiProcedure summary linking punjabtransport.org
 *   forms and fees pages). Odisha Transport Department's official NOC page also asks for police verification when a
 *   vehicle is shifting to another state.
 * - Motor Vehicles Act 1988, section 146: third-party insurance is compulsory for a vehicle used on a public road.
 * - DigiLocker and mParivahan copies of RC and insurance accepted under a 2018 MoRTH advisory (as reported by
 *   insurer guides from ICICI Lombard and Jio Insurance Brokers).
 * - Bike by train: tank completely empty, RC, ID, mobile number and insurance papers; proper packing compulsory;
 *   the bike may go on a different train; keep the parcel receipt to collect it (Business Today, 6 Sep 2026).
 * - SERP check (US-based search tool), "bike transport documents RC insurance PUC": strongest results were
 *   AssureShift's bike shifting guide, insurer guides on sending a bike by train (ICICI Lombard, SBI General) and
 *   Porter's city pages. They cover document lists and NOC basics but say nothing about checking the bike at
 *   delivery, or about short moves that cross a state line, which is the Dera Bassi case. This post covers both.
 */

export const deraBassiBike: BlogContent = {
  slug: "why-bike-transportation-in-dera-bassi-needs-its-own-plan",
  metaTitle: "Bike Transport from Dera Bassi: Papers, NOC and Prep",
  metaDescription:
    "Shipping a bike or scooter to or from Dera Bassi: the papers to carry, when a Punjab NOC and re-registration apply, fuel, packing and delivery checks.",
  h1: "Why bike transportation in Dera Bassi needs its own plan",
  lead: "To ship a bike or scooter from Dera Bassi, keep the RC, a valid insurance policy, a PUC certificate and your photo ID ready, run the tank nearly empty and photograph the bike before it is loaded. If you will keep it in another state for more than twelve months, you also need an NOC from the Punjab transport department and a new registration in that state. Because Dera Bassi sits where Punjab, Haryana and Chandigarh meet, even a short move can count as an interstate one.",
  excerpt:
    "Documents, NOC rules, fuel, packing and delivery checks for sending a bike or scooter to or from Dera Bassi, a Punjab town a few kilometres from Haryana.",
  updated: "2026-11-13T19:17:00+05:30",
  image: {
    src: "/images/bike-transport.webp",
    alt: "Trans Cargo mover wrapping a motorcycle in bubble wrap and foam before bike transportation",
  },

  sections: [
    {
      id: "location",
      title: "Why a bike move from Dera Bassi is different",
      blocks: [
        {
          kind: "text",
          body: [
            <>
              Dera Bassi is in Mohali district, Punjab, on the highway from Chandigarh to Ambala and Delhi. Head north
              and you reach Zirakpur and Mohali, still in Punjab. Turn towards Panchkula and you are in Haryana within
              half an hour, and the Chandigarh sectors are a separate Union Territory with their own registering
              authority. Ambala Cantt railway junction is about 31 km down the same highway.
            </>,
            <>
              For a household, that location barely matters. For a motorcycle it does, because a bike carries a
              state registration. A move of 20 km to Panchkula and a move of 250 km to Delhi raise the same paperwork
              question if the bike is going to stay there. The other difference is the highway itself: it is the road
              most Dera Bassi bikes would be ridden on, and it is busy with trucks through the day. Many people who
              ship a bike from here are not going far. They simply do not want to ride a new, non-running or
              expensive machine down that road, or they are flying out and need it delivered. Our{" "}
              <A href="/bike-transportation-services">door-to-door two-wheeler shipping with foam and bubble-wrap packing</A>{" "}
              explains how the bike is handled once it leaves your gate.
            </>,
          ],
        },
      ],
    },
    {
      id: "documents",
      title: "Papers to keep ready, and who holds which copy",
      intro: "Hand the mover copies. Keep the originals with you, in your bag, not in the truck.",
      blocks: [
        {
          kind: "table",
          caption: "Documents for transporting a two-wheeler from Dera Bassi",
          head: ["Document", "Why it is needed", "Original or copy"],
          rows: [
            ["Registration certificate (RC)", "Proves the bike is yours. Railway parcel offices and movers both ask for it.", "Copy to the mover, original with you"],
            ["Insurance policy", "Third-party cover is compulsory for any bike on a public road, and you will ride it at the other end.", "Copy to the mover"],
            ["PUC certificate", "Needed on the road at delivery, and listed for both the Punjab NOC and re-registration elsewhere.", "Keep it valid; copy if asked"],
            ["Owner's photo ID", "Matches the name on the RC. If someone else hands over the bike, give them an authority letter.", "Copy"],
            ["Loan papers, if any", "A bike on loan needs the financier's NOC before it can be registered in another state.", "Keep with you"],
          ],
          footnote: "RC and insurance stored in DigiLocker or mParivahan are accepted as valid copies under a 2018 transport ministry advisory. A paper copy is still handy for the mover's file.",
        },
      ],
    },
    {
      id: "noc",
      title: "Moving to another state: the NOC and re-registration",
      intro: "Section 47 of the Motor Vehicles Act gives you twelve months. After that, a bike kept in another state needs a new registration there.",
      blocks: [
        {
          kind: "steps",
          items: [
            {
              title: "Decide how long the bike will stay",
              text: "A move to Zirakpur, Mohali, Kharar or Patiala stays inside Punjab and needs no NOC. A move to Panchkula, Ambala, Chandigarh, Delhi or further, for more than a year, does.",
            },
            {
              title: "Apply for the NOC in Punjab",
              text: "The no objection certificate is Form 28, applied for through the Parivahan portal or at your registering authority. Punjab's list includes the RC, insurance, PUC, proof that road tax is paid up to date, a police verification certificate and Aadhaar.",
            },
            {
              title: "Clear any loan first",
              text: "If the bike is hypothecated, the financier has to give its own NOC. Ask the bank early, as this step often takes longest.",
            },
            {
              title: "Re-register at the new RTO",
              text: "Apply in Form 27 with the NOC, pay road tax in the new state and get a new number. The NOC is generally valid for six months, so do not apply too early.",
            },
            {
              title: "Tell your insurer",
              text: "Once the number changes, have the policy updated, so a claim is not refused over a mismatch.",
            },
          ],
        },
        {
          kind: "note",
          title: "Ship first, re-register later",
          body: "You do not need the NOC to transport the bike. It travels on its existing Punjab registration, and the twelve months start from the move. Fees and timelines vary by state, so check with the transport office at both ends.",
        },
      ],
    },
    {
      id: "prepare",
      title: "Getting the bike ready the day before pickup",
      blocks: [
        {
          kind: "checklist",
          items: [
            "Ride it down to reserve. On the road, very little fuel is safer. A train parcel office wants the tank completely empty.",
            "Wash it, then photograph every side, the odometer and any existing scratch in daylight.",
            "Take off the helmet, phone mount, saddlebags, tank bag and anything held with tape or a cable tie.",
            "Fold or remove the mirrors if they come off easily, and keep the bolts in a small labelled bag.",
            "Check for oil or fuel drips on the floor overnight. Fix a leak before pickup.",
            "Hand over one key. Keep the spare and the original papers with you.",
            "For an electric scooter, note whether the battery comes out, and pack the charger with your own things.",
          ],
        },
      ],
    },
    {
      id: "road-or-rail",
      title: "Truck or train from Dera Bassi",
      blocks: [
        {
          kind: "cards",
          items: [
            {
              title: "In a truck with your household",
              text: "The bike is strapped upright in the same vehicle as your goods and arrives the same day they do. It suits families moving a home and a bike together.",
            },
            {
              title: "On its own, door to door",
              text: "Picked up from your gate and delivered to the new address. It suits a single bike going to a new job, a student or a family member.",
            },
            {
              title: "As a railway parcel",
              text: "You take the bike to the station yourself, usually Ambala Cantt or Chandigarh. The tank must be empty, the bike must be packed, it may travel on a different train from yours, and you collect it with the parcel receipt.",
            },
            {
              title: "Riding it",
              text: "Fine for a short hop to Zirakpur on a road-legal bike. For anything longer, the highway traffic and the wear on the bike usually make shipping the better choice.",
            },
          ],
        },
        {
          kind: "text",
          body: [
            <>
              Because Dera Bassi lies on the road south, a bike going towards Ambala or Delhi is picked up without a
              detour. If the house is moving too, see{" "}
              <A href="/dera-bassi">household and bike moves from Barwala Road and the highway colonies</A> for local
              rates.
            </>,
          ],
        },
      ],
    },
    {
      id: "delivery",
      title: "What to check when the bike arrives",
      intro: "Do these before you sign the delivery receipt. Afterwards, a dent is hard to prove.",
      blocks: [
        {
          kind: "checklist",
          items: [
            "Unwrap it with the crew present and walk around it with your pickup photos open on your phone.",
            "Look closely at the tank, mirrors, levers, indicators and exhaust, where knocks show first.",
            "Compare the odometer with your photo. A higher reading means it was ridden.",
            "Turn the handlebar lock to lock, check the brakes and the tyre pressure, then start it.",
            "Write any damage on the delivery receipt in words, and photograph it before the crew leaves.",
            "Refuel at the nearest pump before a longer ride.",
          ],
        },
        {
          kind: "text",
          body: [
            <>
              If something is wrong, our guide to{" "}
              <A href={blogHref("how-to-file-a-claim")}>raising a damage claim after a move</A> covers the photos and
              papers an insurer asks for.
            </>,
          ],
        },
      ],
    },
  ],

  faqTitle: "Questions about bike transport from Dera Bassi",
  faqs: [
    {
      q: "What documents are needed to transport a bike from Dera Bassi?",
      a: "Keep a copy of the registration certificate, a valid insurance policy, a current PUC certificate and the owner's photo ID ready at pickup. Hand the mover copies and keep the originals with you. If the bike is on loan, keep the loan papers too, because the financier's consent is needed for any later re-registration.",
    },
    {
      q: "Do I need an NOC to move my bike from Punjab to Haryana or Chandigarh?",
      a: "Not to transport it. Under section 47 of the Motor Vehicles Act, a bike kept in another state for more than twelve months needs a new registration there, which needs an NOC in Form 28 from the Punjab registering authority. Panchkula and Ambala are in Haryana, and Chandigarh is a separate Union Territory.",
    },
    {
      q: "How much fuel should be left in the bike?",
      a: "Ride it down to reserve before pickup by road, as bikes travel with very little fuel for safety. If you send it as a railway parcel, the tank must be completely empty. Either way, plan to refuel at a pump near the delivery address before any longer ride.",
    },
    {
      q: "How much does bike transport from Dera Bassi cost?",
      a: "Bike transport from Dera Bassi to other cities in India costs about ₹1,500 to ₹5,500, depending on the distance, the size of the bike and whether it travels with a household. You get a fixed written quote before pickup, after sharing the bike model and both addresses.",
    },
    {
      q: "What should I check when my bike is delivered?",
      a: "Unwrap it with the crew present and compare it with the photos taken at pickup, looking at the tank, mirrors, levers and exhaust. Check the odometer, brakes and tyres, then start it. Write any damage on the delivery receipt before you sign it and photograph it on the spot.",
    },
  ],
};
