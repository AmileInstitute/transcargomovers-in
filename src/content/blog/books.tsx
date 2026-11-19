import { A } from "@/components/page/Blocks";
import { blogHref } from "@/lib/blog";
import type { BlogContent } from "./types";

/*
 * Sources (checked 2026-11-13):
 * - Book carton weight: ConsumerAffairs, "How to Pack Books for Moving" (limit to 30 to 40 lb, about 14 to 18 kg,
 *   for safe lifting); Biltema moving-box guidance (no more than 20 to 25 kg per box). Spine position (hardbacks
 *   upright with the spine against the side of the box, paperbacks flat): ConsumerAffairs and Book Riot guides.
 * - DigiLocker: Rule 9A of the Information Technology (Preservation and Retention of Information by Intermediaries
 *   Providing Digital Locker Facilities) Rules, inserted by G.S.R. 711(E), 8 February 2017: documents issued into
 *   DigiLocker by departments are deemed at par with the original physical documents (DigiLocker circular to state
 *   governments, digilocker.gov.in). Self-uploaded scans do not get that status.
 * - Personal data in office records: Digital Personal Data Protection Act 2023, section 8(5) (reasonable security
 *   safeguards); DPDP Rules 2025 notified November 2025, with the security rule (Rule 6) in force 18 months after
 *   publication, in May 2027 (SCC Online and Mondaq summaries, checked 2026-11-13).
 * - Chandigarh rainfall: IMD climatological normals 1991-2020, Chandigarh station: July 275.6 mm, August 273.0 mm.
 * - Office files packed in sealed, numbered cartons; original documents kept with the owner; cartons counted at
 *   loading and delivery: /office-shifting-services and /packing-moving-services on this site.
 * - SERP check (US-based search tool), "how to pack books documents and important files for moving": strongest
 *   results are ConsumerAffairs, U-Haul and All My Sons. They cover small boxes and file boxes, but miss an index
 *   sheet for office records, sealing and confidentiality, which Indian papers to carry by hand, DigiLocker, and
 *   monsoon damp. This post covers those.
 */

export const booksDocuments: BlogContent = {
  slug: "how-to-pack-books,-documents,-and-important-files-for-a-move",
  metaTitle: "How to Pack Books, Documents and Office Files for a Move",
  metaDescription:
    "Pack books in small cartons under 18 kg, carry property papers and passports yourself, and move office files in numbered, sealed cartons with an index.",
  h1: "How to pack books, documents and important files for a move",
  lead: "Pack books in small cartons kept under about 15 to 18 kg, hardbacks standing with the spine against the side and paperbacks flat. Carry property papers, certificates and passports yourself in one waterproof folder; they never go in the truck. Office files travel in numbered, sealed cartons listed on an index sheet, so every file returns to the right cabinet and nothing confidential is opened on the way.",
  excerpt:
    "Small cartons for books, a carry-yourself folder for the papers that matter, and a numbering and index system for office records.",
  updated: "2026-11-13T19:17:00+05:30",
  image: {
    src: "/images/office-shifting.webp",
    alt: "Trans Cargo movers carrying a bubble-wrapped office chair and a carton through an office during relocation",
  },

  sections: [
    {
      id: "three-kinds",
      title: "Which papers go in the truck and which stay with you",
      intro: "Books, personal documents and office records all look like cartons of paper. They need very different handling.",
      blocks: [
        {
          kind: "table",
          caption: "How books, documents and files are moved",
          head: ["What", "How it is packed", "Who carries it"],
          rows: [
            ["Books", "Small cartons, weight kept low, gaps filled", "The moving truck"],
            ["Home documents: property papers, certificates, passports", "One waterproof folder or document bag", "You, in your own bag or car"],
            ["Office files and records", "File cartons, numbered, sealed and listed on an index sheet", "The moving truck, counted at loading and at delivery"],
            ["Cheque books, stamps, drives with data", "A locked bag or box", "A named person from your office"],
          ],
        },
        {
          kind: "text",
          body: [
            <>
              For a business, the last two rows are the ones that go wrong. A clinic, a CA&apos;s office or a school
              may have hundreds of files that must come back in order. Planning an{" "}
              <A href="/office-shifting-services">office move where files and records travel in sealed, numbered cartons</A>{" "}
              starts with the system below.
            </>,
          ],
        },
      ],
    },
    {
      id: "books",
      title: "Packing books: small cartons, spines and weight",
      blocks: [
        {
          kind: "checklist",
          items: [
            "Use small cartons only. A large carton full of books is too heavy to lift safely and the base gives way.",
            "Keep each carton to about 15 to 18 kg. Consumer moving guides suggest 30 to 40 lb, and box makers put the ceiling around 20 to 25 kg.",
            "Stand hardbacks upright with the spine against the side of the carton, as they stand on a shelf.",
            "Lay paperbacks flat, two or three short stacks side by side.",
            "Large art books and atlases go flat at the bottom, one or two per carton.",
            "Fill gaps with crumpled paper or a towel so nothing slides and bends a corner.",
            "Wrap old, signed or rare books in plain paper first. Newspaper ink can rub off on light covers.",
            "Number the book cartons and write the shelf or room on them, such as STUDY SHELF 2, so the shelves can be refilled in order.",
          ],
        },
        {
          kind: "note",
          title: "Sort before you pack",
          body: "Old textbooks, guidebooks and magazines are worth weighing up. A carton of books costs as much to carry as a carton of anything else. Schools, libraries and the raddiwala are all happy to take them.",
        },
      ],
    },
    {
      id: "home-documents",
      title: "Household documents to carry yourself",
      intro: "These are hard or slow to replace, so they stay with you from the old house to the new one.",
      blocks: [
        {
          kind: "checklist",
          items: [
            "Property papers: sale deed, allotment letter, conveyance deed, the latest property tax receipt",
            "Rental agreement and the landlord's receipt for the security deposit",
            "Passports, Aadhaar, PAN and voter ID cards for every family member",
            "Birth, marriage, school and degree certificates",
            "Insurance policies, FD receipts and bank locker keys",
            "Medical files and current prescriptions",
            "Vehicle RC, insurance and pollution certificate",
            "The gas Subscription Voucher and any transfer or termination voucher",
            "Your mover's quote and the inventory list signed at loading",
          ],
        },
        {
          kind: "text",
          body: [
            <>
              Put all of it in one zip folder or waterproof document bag, and give that bag to one adult who carries
              it the whole day. Do not pack it in a suitcase that might end up in the truck.
            </>,
          ],
        },
      ],
    },
    {
      id: "office-files",
      title: "Office files and records: numbering, an index sheet and seals",
      blocks: [
        {
          kind: "steps",
          items: [
            {
              title: "Clear out first",
              text: "Archive or shred records you no longer need to keep before anything is packed. It is cheaper than moving them and safer than leaving them behind.",
            },
            {
              title: "Number every carton",
              text: "Use a department code and a serial number, such as ACC-014 or HR-003. Write it on two sides and the top.",
            },
            {
              title: "Keep an index sheet",
              text: "One line per carton in a spreadsheet: number, department, contents, the cabinet and drawer it came from, and where it goes in the new office. Mark the cartons with personal or client data.",
            },
            {
              title: "Pack files in order",
              text: "Files stand upright in the carton in the same order as in the drawer, so they can be lifted straight back. Hanging files go in file boxes with a rail, or are lifted out together and banded.",
            },
            {
              title: "Seal the confidential ones",
              text: "Tape the carton fully and have a staff member sign across the tape. A broken signature shows at once if a carton was opened.",
            },
            {
              title: "Count at both ends",
              text: "Tick each carton number against the index at loading and again at delivery. Keep one copy of the index with your move coordinator and one with the crew.",
            },
          ],
        },
        {
          kind: "text",
          body: [
            <>
              Records with personal data, such as patient files, payroll or customer KYC, need extra care. The Digital
              Personal Data Protection Act 2023 asks businesses to keep reasonable security safeguards for personal
              data, and the detailed security rule under it comes into force in May 2027. Sealed cartons, a named
              person in charge and a signed count are simple ways to show you took care during a move.
            </>,
          ],
        },
      ],
    },
    {
      id: "digitise",
      title: "Scan before you pack",
      blocks: [
        {
          kind: "text",
          body: [
            <>
              Scan or photograph every important page before moving day and keep the copies in two places, such as
              cloud storage and an external drive. If a folder goes missing, a copy makes replacing it much faster.
            </>,
            <>
              For identity papers, use DigiLocker. Under Rule 9A of the IT rules for digital lockers, documents that
              a department issues into your DigiLocker account, such as a driving licence or a vehicle RC, count as the same as the original. A scan you upload yourself is only a copy, so keep the
              paper originals in your document bag.
            </>,
            <>
              In an office, scan the active files your team will need in the first week, so work does not wait for
              cartons to be opened. For the rest of a weekend office move, from lift slots to servers, follow{" "}
              <A href={blogHref("weekend-office-move")}>the 48-hour plan for an office in Chandigarh IT Park</A>.
            </>,
          ],
        },
      ],
    },
    {
      id: "damp",
      title: "Keeping paper dry in the monsoon",
      intro:
        "Chandigarh averages about 275 mm of rain in July and again in August, by IMD's 1991 to 2020 normals. Paper takes in moisture fast, and a damp carton can spoil years of files.",
      blocks: [
        {
          kind: "checklist",
          items: [
            "Put certificates and loose important pages in plastic sleeves before they go in a folder.",
            "Line book and file cartons with a plastic sheet, and add silica gel sachets to cartons of old books.",
            "Never pack books or files on a wet floor. Stack cartons on a pallet, a cot or a plastic sheet.",
            "Open the cartons within a few days at the new place and let the books air before they go on the shelf.",
          ],
        },
        {
          kind: "text",
          body: [
            <>
              The same lining works for clothes, and our guide to{" "}
              <A href={blogHref("how-to-pack-clothes")}>packing a family&apos;s clothes before the rains</A> has
              more on it. Old records you must keep but rarely open can go into{" "}
              <A href="/warehousing-services">secure storage for archived office records</A> instead of the new
              office.
            </>,
          ],
        },
      ],
    },
  ],

  faqTitle: "Questions about packing books and documents",
  faqs: [
    {
      q: "How heavy should a box of books be when moving?",
      a: "Keep each book carton to about 15 to 18 kg, which one person can lift safely. Use small cartons only, because a large carton full of books becomes too heavy to carry and its base can give way. Fill the space left over with lighter items such as towels or crumpled paper.",
    },
    {
      q: "Should books be packed upright or flat?",
      a: "Stand hardbacks upright with the spine against the side of the carton, the way they stand on a shelf. Lay paperbacks flat in short stacks. Large art books and atlases go flat at the bottom. Fill every gap so the books cannot slide and bend their corners.",
    },
    {
      q: "Which documents should I not give to the movers?",
      a: "Carry property papers, passports, Aadhaar and PAN cards, birth, marriage and degree certificates, insurance policies, medical files, vehicle papers and your mover's inventory list yourself. Keep them in one waterproof folder with one adult. Cash, jewellery and cheque books also stay with you.",
    },
    {
      q: "How do I keep office files in order during a move?",
      a: "Give every carton a department code and serial number, pack files upright in drawer order, and list each carton on an index sheet with its contents and old and new location. Seal confidential cartons with a signature across the tape, and count the cartons against the index at loading and delivery.",
    },
    {
      q: "Are DigiLocker documents valid instead of originals?",
      a: "Documents issued into DigiLocker by a department, such as a driving licence or vehicle RC, are treated as equal to the originals under Rule 9A of the IT rules for digital lockers. Scans you upload yourself are only copies, so keep the paper originals safe during the move.",
    },
  ],
};
