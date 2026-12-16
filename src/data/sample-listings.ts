import type { Category, Listing } from "@/types/marketplace";

/**
 * SAMPLE CATALOGUE DATA — for the BorrowBazar prototype only.
 * Every listing is clearly labelled as sample data in the interface. Names,
 * prices, availability and condition records are illustrative and do not
 * represent real users, real products or completed transactions.
 */

export const categories: Category[] = [
  {
    id: "cat-basic-tools",
    slug: "basic-tools",
    name: "Basic Tools",
    shortName: "Tools",
    description:
      "Drills, screwdriver sets and hand tools for quick fixes and small projects around the home.",
    icon: "wrench",
    exampleItems: ["Cordless drill", "Screwdriver set", "Claw hammer"],
  },
  {
    id: "cat-clothing-care",
    slug: "clothing-care",
    name: "Clothing Care",
    shortName: "Clothing care",
    description:
      "Irons and steamers for interviews, weddings, trips and everything that needs to look sharp.",
    icon: "shirt",
    exampleItems: ["Steam iron", "Garment steamer"],
  },
  {
    id: "cat-household-utility",
    slug: "household-utility",
    name: "Household Utility",
    shortName: "Household",
    description:
      "Folding stools, ladders and practical helpers for moving, storing and fixing things at home.",
    icon: "home",
    exampleItems: ["Folding step stool", "Folding ladder"],
  },
  {
    id: "cat-gathering-outdoor",
    slug: "gathering-outdoor",
    name: "Gathering & Outdoor",
    shortName: "Gatherings",
    description:
      "Tables, chairs and picnic sets for family dinners, small events and days out.",
    icon: "tent",
    exampleItems: ["Folding table", "Foldable chairs", "Picnic set"],
  },
];

const lenders = {
  sana: {
    displayName: "Sana Khalid",
    city: "Islamabad" as const,
    area: "G-11",
    bio: "Sample lender profile. Shares family tools and gathering items from G-11, Islamabad.",
  },
  hamza: {
    displayName: "Hamza Raza",
    city: "Rawalpindi" as const,
    area: "Bahria Town Phase 7",
    bio: "Sample lender profile. Lists household helpers and clothing-care appliances from Bahria Town.",
  },
  ayesha: {
    displayName: "Ayesha Mahmood",
    city: "Islamabad" as const,
    area: "F-10",
    bio: "Sample lender profile. Shares household and clothing-care items from F-10, Islamabad.",
  },
  bilal: {
    displayName: "Bilal Sheikh",
    city: "Rawalpindi" as const,
    area: "Chaklala Scheme 3",
    bio: "Sample lender profile. Lists practical household equipment from Chaklala Scheme 3.",
  },
  zainab: {
    displayName: "Zainab Tariq",
    city: "Islamabad" as const,
    area: "E-7",
    bio: "Sample lender profile. Shares outdoor and gathering items from E-7, Islamabad.",
  },
};

export const sampleListings: Listing[] = [
  {
    id: "lst-001",
    slug: "cordless-drill-12v-with-charger",
    title: "Cordless Drill 12V with Charger",
    categorySlug: "basic-tools",
    categoryName: "Basic Tools",
    description:
      "A compact 12V cordless drill for flat-pack furniture, curtain rails, shelves and everyday repairs. Comes with its charger, carry box and two driver bits so you can get a small job done without buying a drill you may only need once.",
    condition: "Good",
    conditionNotes:
      "Fully working 12V drill with charger and two driver bits. Light cosmetic wear on the body and chuck from occasional home use.",
    existingDamage:
      "Scuffs on the housing and chuck; no cracks or missing parts. Charger cable and plug are intact.",
    rentalRules: [
      "For indoor DIY and light drilling only.",
      "Return with the charger, carry box and both driver bits.",
      "Do not use on masonry or concrete.",
      "Report any fault before use rather than after.",
    ],
    returnExpectations:
      "Wipe clean, place all parts in the carry box and return by the agreed date and time.",
    retailValuePkr: 9500,
    dailyRatePkr: 900,
    depositPkr: 3500,
    deliveryAvailable: true,
    deliveryFeePkr: 250,
    returnFeePkr: 250,
    pickupNote:
      "Pickup from G-11, Islamabad. Local delivery can be arranged at a separate, illustrative charge.",
    city: "Islamabad",
    area: "G-11",
    minRentalDays: 1,
    maxRentalDays: 14,
    images: [
      {
        src: "/images/products/cordless-drill.jpg",
        alt: "Red cordless drill pictured with its battery charger and two screwdriver bits on a plain background",
      },
    ],
    createdAt: "2026-11-28",
    featured: true,
    sample: true,
    status: "published",
    owner: lenders.sana,
    unavailableWindows: [
      { startOffsetDays: 5, endOffsetDays: 6, reason: "Reserved by the sample lender" },
      { startOffsetDays: 18, endOffsetDays: 19, reason: "Sample maintenance window" },
    ],
  },
  {
    id: "lst-002",
    slug: "precision-screwdriver-set-12-piece",
    title: "Precision Screwdriver Set (12-piece)",
    categorySlug: "basic-tools",
    categoryName: "Basic Tools",
    description:
      "A tidy 12-piece precision set for glasses, laptops, toys, watches and small household fixes. The folding case keeps every size together, so you can bring the right tip to the job instead of improvising.",
    condition: "Like new",
    conditionNotes:
      "Twelve-piece precision set in a folding case. Tips are straight and the case closes securely.",
    existingDamage: "None disclosed.",
    rentalRules: [
      "For electronics, eyewear, toys and small household repairs.",
      "Return every bit in the case.",
      "Not for heavy leverage or power tools.",
    ],
    returnExpectations: "Wipe the handles and return all 12 bits in the folding case.",
    retailValuePkr: 2800,
    dailyRatePkr: 300,
    depositPkr: 1000,
    deliveryAvailable: true,
    deliveryFeePkr: 200,
    returnFeePkr: 200,
    pickupNote:
      "Pickup from Saddar, Rawalpindi. Delivery is available at a separate, illustrative charge.",
    city: "Rawalpindi",
    area: "Saddar",
    minRentalDays: 1,
    maxRentalDays: 10,
    images: [
      {
        src: "/images/products/screwdriver-set.jpg",
        alt: "Four screwdrivers with black, red, green and yellow handles arranged on a pale background",
      },
    ],
    createdAt: "2026-12-06",
    featured: false,
    sample: true,
    status: "published",
    owner: lenders.hamza,
    unavailableWindows: [
      { startOffsetDays: 3, endOffsetDays: 3, reason: "Sample booking" },
      { startOffsetDays: 14, endOffsetDays: 16, reason: "Sample lender away" },
    ],
  },
  {
    id: "lst-003",
    slug: "claw-hammer-16oz",
    title: "Claw Hammer 16oz",
    categorySlug: "basic-tools",
    categoryName: "Basic Tools",
    description:
      "A comfortable 16oz claw hammer for hanging frames, light carpentry and pulling small nails. A straightforward addition to a starter toolbox or a one-off picture-wall project.",
    condition: "Good",
    conditionNotes:
      "Grip is secure and the head is firmly seated. Natural finish wear on the handle and striking face.",
    existingDamage:
      "Surface marks on the striking face and handle; the head is not loose.",
    rentalRules: [
      "For hand use only; do not strike hardened steel or masonry chisels.",
      "Inspect before use and report any looseness.",
      "Return clean and dry.",
    ],
    returnExpectations: "Wipe clean, dry and return by the agreed date.",
    retailValuePkr: 1800,
    dailyRatePkr: 250,
    depositPkr: 600,
    deliveryAvailable: false,
    deliveryFeePkr: 0,
    returnFeePkr: 0,
    pickupNote: "Pickup only from Bani Gala, Islamabad. No delivery for this item.",
    city: "Islamabad",
    area: "Bani Gala",
    minRentalDays: 1,
    maxRentalDays: 7,
    images: [
      {
        src: "/images/products/hammer.jpg",
        alt: "Worn claw hammer resting on a wooden workbench with nails nearby",
      },
    ],
    createdAt: "2026-12-02",
    featured: false,
    sample: true,
    status: "published",
    owner: lenders.sana,
    unavailableWindows: [
      { startOffsetDays: 9, endOffsetDays: 10, reason: "Reserved by the sample lender" },
    ],
  },
  {
    id: "lst-004",
    slug: "steam-iron-2000w",
    title: "Steam Iron 2000W",
    categorySlug: "clothing-care",
    categoryName: "Clothing Care",
    description:
      "A 2000W steam iron with an adjustable temperature dial and ceramic soleplate. Handy before a wedding, an interview or a week of office shirts, without adding another appliance to your cupboard.",
    condition: "Good",
    conditionNotes:
      "Heats up normally and the steam function works. Light water marks in the tank from regular use.",
    existingDamage: "Minor scuffs on the soleplate; no chips or leaks observed.",
    rentalRules: [
      "Use on a stable ironing board only.",
      "Empty the water tank after use.",
      "Allow to cool fully before packing.",
      "Do not alter the temperature dial beyond the marked settings.",
    ],
    returnExpectations:
      "Cool fully, empty the tank, wipe the body and wind the cord loosely.",
    retailValuePkr: 5500,
    dailyRatePkr: 600,
    depositPkr: 1500,
    deliveryAvailable: true,
    deliveryFeePkr: 250,
    returnFeePkr: 250,
    pickupNote:
      "Pickup from F-10, Islamabad. Delivery is available at a separate, illustrative charge.",
    city: "Islamabad",
    area: "F-10",
    minRentalDays: 1,
    maxRentalDays: 10,
    images: [
      {
        src: "/images/products/steam-iron.jpg",
        alt: "Teal and cream electric steam iron with a white temperature dial on a wooden surface",
      },
    ],
    createdAt: "2026-12-09",
    featured: false,
    sample: true,
    status: "published",
    owner: lenders.ayesha,
    unavailableWindows: [
      { startOffsetDays: 7, endOffsetDays: 9, reason: "Sample family event" },
      { startOffsetDays: 20, endOffsetDays: 21, reason: "Sample maintenance window" },
    ],
  },
  {
    id: "lst-005",
    slug: "handheld-garment-steamer",
    title: "Handheld Garment Steamer",
    categorySlug: "clothing-care",
    categoryName: "Clothing Care",
    description:
      "A compact handheld garment steamer for quick crease removal on shirts, kurtas, abayas and curtains. Light enough to use while a garment hangs, and quicker to set up than a full ironing board.",
    condition: "Like new",
    conditionNotes:
      "Used only a handful of times in the sample catalogue. Reservoir is clean and steam output is steady.",
    existingDamage: "None disclosed.",
    rentalRules: [
      "Fill only to the marked water line.",
      "Hold the garment away from the steam head and let the unit cool before storing.",
      "Use distilled or filtered water where possible.",
      "Not a substitute for dry cleaning.",
    ],
    returnExpectations:
      "Empty and dry the reservoir, clean the head and return in the original box.",
    retailValuePkr: 8500,
    dailyRatePkr: 900,
    depositPkr: 2500,
    deliveryAvailable: true,
    deliveryFeePkr: 300,
    returnFeePkr: 300,
    pickupNote:
      "Pickup from Bahria Town Phase 7, Rawalpindi. Local delivery can be arranged separately.",
    city: "Rawalpindi",
    area: "Bahria Town Phase 7",
    minRentalDays: 1,
    maxRentalDays: 14,
    images: [
      {
        src: "/images/products/garment-steamer.jpg",
        alt: "Person using a black handheld garment steamer on a patterned sweater in a clothing shop",
      },
    ],
    createdAt: "2026-12-11",
    featured: true,
    sample: true,
    status: "published",
    owner: lenders.hamza,
    unavailableWindows: [
      { startOffsetDays: 4, endOffsetDays: 5, reason: "Sample booking" },
      { startOffsetDays: 15, endOffsetDays: 17, reason: "Reserved by the sample lender" },
    ],
  },
  {
    id: "lst-006",
    slug: "folding-step-stool",
    title: "Folding Step Stool",
    categorySlug: "household-utility",
    categoryName: "Household Utility",
    description:
      "A compact wooden folding step stool that stores flat behind a door or under a bed. Useful for reaching top shelves, watering plants or adding a little height in the kitchen.",
    condition: "Good",
    conditionNotes:
      "Hinges move smoothly and the stool stands steady. Light wear along the edges of the seat.",
    existingDamage:
      "Small cosmetic edge wear and a faint water mark on the seat; structure is sound.",
    rentalRules: [
      "One adult user at a time; maximum load 90 kg.",
      "Stand on flat, dry ground.",
      "Never use as a ladder.",
      "Not intended for unsupervised use by children.",
    ],
    returnExpectations: "Fold flat, wipe with a damp cloth and return dry.",
    retailValuePkr: 3200,
    dailyRatePkr: 300,
    depositPkr: 1000,
    deliveryAvailable: false,
    deliveryFeePkr: 0,
    returnFeePkr: 0,
    pickupNote: "Pickup only from G-9, Islamabad.",
    city: "Islamabad",
    area: "G-9",
    minRentalDays: 1,
    maxRentalDays: 14,
    images: [
      {
        src: "/images/products/folding-stool.jpg",
        alt: "Light wooden folding step stool lying partly folded on a grey carpet",
      },
    ],
    createdAt: "2026-11-20",
    featured: false,
    sample: true,
    status: "published",
    owner: lenders.ayesha,
    unavailableWindows: [
      { startOffsetDays: 10, endOffsetDays: 12, reason: "Sample booking" },
    ],
  },
  {
    id: "lst-007",
    slug: "5-step-folding-ladder",
    title: "5-Step Folding Ladder",
    categorySlug: "household-utility",
    categoryName: "Household Utility",
    description:
      "An aluminium five-step folding ladder with a fold-out safety bar. Suitable for high cupboards, painting touch-ups and changing ceiling bulbs at home.",
    condition: "Fair",
    conditionNotes:
      "Steps are clean and the locking bars engage properly. Clear signs of use on the frame and a few stickers.",
    existingDamage:
      "Scratches and faded labels on the frame; rubber feet show wear but are attached.",
    rentalRules: [
      "Inspect hinges and locks before every climb.",
      "One adult at a time; do not stand on the top cap.",
      "Use on level ground and keep away from electrical wires.",
      "Not for construction sites or commercial use.",
    ],
    returnExpectations: "Wipe clean, fold the safety bar and return the ladder dry.",
    retailValuePkr: 12000,
    dailyRatePkr: 1000,
    depositPkr: 4000,
    deliveryAvailable: true,
    deliveryFeePkr: 400,
    returnFeePkr: 400,
    pickupNote:
      "Pickup from Chaklala Scheme 3, Rawalpindi. Delivery is available at a separate, illustrative charge.",
    city: "Rawalpindi",
    area: "Chaklala Scheme 3",
    minRentalDays: 1,
    maxRentalDays: 14,
    images: [
      {
        src: "/images/products/small-ladder.jpg",
        alt: "Tall orange folding ladder leaning upright against a brick wall",
      },
    ],
    createdAt: "2026-12-04",
    featured: false,
    sample: true,
    status: "published",
    owner: lenders.bilal,
    unavailableWindows: [
      { startOffsetDays: 2, endOffsetDays: 3, reason: "Sample booking" },
      { startOffsetDays: 13, endOffsetDays: 14, reason: "Sample lender away" },
    ],
  },
  {
    id: "lst-008",
    slug: "folding-utility-table-4-seater",
    title: "Folding Utility Table (4-Seater)",
    categorySlug: "gathering-outdoor",
    categoryName: "Gathering & Outdoor",
    description:
      "A sturdy square wooden folding table that seats four comfortably. A practical choice for a family dinner, a study group or a small courtyard gathering.",
    condition: "Good",
    conditionNotes:
      "The table opens and folds as expected and sits level. The top has been polished recently (per sample condition record).",
    existingDamage:
      "A few light surface scratches and one small dent on the edge; no structural movement.",
    rentalRules: [
      "Indoor use or a covered outdoor area only.",
      "Do not sit or stand on the table.",
      "Lift rather than drag when moving it.",
      "Use coasters or trivets under hot dishes.",
    ],
    returnExpectations: "Wipe the top and legs, fold flat and return dry.",
    retailValuePkr: 14000,
    dailyRatePkr: 900,
    depositPkr: 3000,
    deliveryAvailable: true,
    deliveryFeePkr: 350,
    returnFeePkr: 350,
    pickupNote:
      "Pickup from Bahria Town Phase 3, Rawalpindi. Delivery is available at a separate, illustrative charge.",
    city: "Rawalpindi",
    area: "Bahria Town Phase 3",
    minRentalDays: 1,
    maxRentalDays: 7,
    images: [
      {
        src: "/images/products/folding-table.jpg",
        alt: "Square wooden folding table with a matching folding chair in a showroom",
      },
    ],
    createdAt: "2026-12-13",
    featured: true,
    sample: true,
    status: "published",
    owner: lenders.hamza,
    unavailableWindows: [
      { startOffsetDays: 8, endOffsetDays: 10, reason: "Sample event booking" },
      { startOffsetDays: 22, endOffsetDays: 23, reason: "Sample lender away" },
    ],
  },
  {
    id: "lst-009",
    slug: "foldable-chairs-set-of-4",
    title: "Foldable Chairs (Set of 4)",
    categorySlug: "gathering-outdoor",
    categoryName: "Gathering & Outdoor",
    description:
      "Four white folding chairs with dark metal frames. Easy to stack and carry, and handy when guests arrive for a dinner, a milad or a family get-together.",
    condition: "Good",
    conditionNotes:
      "All four chairs open fully and lock into place (sample condition record). Seats show light outdoor use.",
    existingDamage:
      "Minor scuffs on the metal frames and faint marks on two seats; no bends or tears.",
    rentalRules: [
      "One adult per chair; maximum load 100 kg.",
      "Use on firm, level ground.",
      "Do not use outdoors in rain and keep away from open flames.",
      "Lift when moving; do not drag.",
    ],
    returnExpectations: "Wipe clean, dry and fold all four chairs before return.",
    retailValuePkr: 16000,
    dailyRatePkr: 1200,
    depositPkr: 4000,
    deliveryAvailable: true,
    deliveryFeePkr: 400,
    returnFeePkr: 400,
    pickupNote:
      "Pickup from G-13, Islamabad. Delivery is available at a separate, illustrative charge.",
    city: "Islamabad",
    area: "G-13",
    minRentalDays: 1,
    maxRentalDays: 7,
    images: [
      {
        src: "/images/products/folding-chairs.jpg",
        alt: "White folding chair with a dark frame standing on a lawn in front of flowers",
      },
    ],
    createdAt: "2026-12-01",
    featured: false,
    sample: true,
    status: "published",
    owner: lenders.sana,
    unavailableWindows: [
      { startOffsetDays: 6, endOffsetDays: 8, reason: "Sample event booking" },
      { startOffsetDays: 19, endOffsetDays: 20, reason: "Sample cleaning and inspection" },
    ],
  },
  {
    id: "lst-010",
    slug: "picnic-set-with-basket-and-blanket",
    title: "Picnic Set with Basket & Blanket",
    categorySlug: "gathering-outdoor",
    categoryName: "Gathering & Outdoor",
    description:
      "A woven picnic basket with a lined lid and carry handles, paired with a machine-washable picnic blanket. Pack a lunch and head to Shakarparian or Lake View Park.",
    condition: "Like new",
    conditionNotes:
      "Basket is clean and the lid closes properly (sample condition record). Blanket has been washed and is free of stains.",
    existingDamage: "None disclosed.",
    rentalRules: [
      "For outdoor picnics and day trips only.",
      "Do not place hot cookware directly in the basket.",
      "Keep the basket out of heavy rain.",
      "Return the blanket clean; heavy soiling may need a separate cleaning arrangement.",
    ],
    returnExpectations:
      "Empty crumbs, wipe the basket, fold the blanket and return both by the agreed date.",
    retailValuePkr: 11000,
    dailyRatePkr: 1200,
    depositPkr: 3500,
    deliveryAvailable: true,
    deliveryFeePkr: 300,
    returnFeePkr: 300,
    pickupNote:
      "Pickup from E-7, Islamabad. Delivery is available at a separate, illustrative charge.",
    city: "Islamabad",
    area: "E-7",
    minRentalDays: 1,
    maxRentalDays: 5,
    images: [
      {
        src: "/images/products/picnic-set.jpg",
        alt: "Woven wooden picnic basket with red-and-white patterned lining on a wooden outdoor table",
      },
    ],
    createdAt: "2026-12-15",
    featured: true,
    sample: true,
    status: "published",
    owner: lenders.zainab,
    unavailableWindows: [
      { startOffsetDays: 11, endOffsetDays: 12, reason: "Sample family outing" },
    ],
  },
];
