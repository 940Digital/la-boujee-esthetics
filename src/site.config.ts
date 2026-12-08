/**
 * Lá Boujee Esthetics: the single source of truth for every business detail.
 *
 * Anything wrapped in [SQUARE_BRACKETS] is a placeholder that has not been
 * verified with the owner yet. Placeholders never render: any line or section
 * whose value is still in brackets is hidden (see isPlaceholder in
 * src/lib/site.ts). Replace it with the real value and the whole site updates.
 * See PLACEHOLDERS.md for the full checklist.
 *
 * Verified facts (from the owner, safe to show):
 *   - Owner: Laurel Porter, licensed esthetician in the State of Texas, insured, solo practice
 *   - Studio: 1100 Dallas Dr, Denton, TX 76205, inside Burgess Chiropractic office
 *   - Available Monday through Saturday (times not given yet)
 *   - Home visits, no travel fee (travel arranged by contacting her)
 *   - Where each treatment happens (see services[].offerings)
 *   - The price menu (priceMenu below)
 *   - 24-hour cancellation; cash, Venmo, Zelle, Visa and Mastercard through Square
 */

export type ImageSlot = {
  /** Path under /public. */
  src: string;
  /** Describes what the photo actually shows. Stock photos are never described as Laurel or her work. */
  alt: string;
  width: number;
  height: number;
  /** CSS aspect-ratio, kept in sync with width/height. */
  aspect: string;
  /** CSS object-position for page headers, where phones crop tall photos. */
  focus?: string;
};

export type ServiceSlug = "facials" | "waxing" | "brows-and-lashes";

/** Where a treatment happens. */
export type ServiceSetting = "mobile" | "studio" | "both";

export type MenuItem = {
  name: string;
  /** Price in US dollars. 0 = free, shown as "No charge". null = not on the menu yet, shown as "Ask for pricing". */
  price: number | null;
  note?: string;
};

export type PriceGroup = {
  title: string;
  /** The detail page this group belongs to. */
  service: ServiceSlug;
  setting: ServiceSetting;
  items: MenuItem[];
};

export type Review = { quote: string; name: string; service?: string };

/* ------------------------------------------------------------------ */
/* Display flags                                                       */
/* ------------------------------------------------------------------ */

/** Real prices are in priceMenu. */
export const showPrices = true;

/** Turn on once real, permission-granted reviews are in `reviews`. */
export const showReviews = false;

/** Turn on once the owner confirms each line in `hygienePractices`. */
export const showHygieneDetails = false;

/** Link to the treatment pages (/facials, /waxing, /brows-and-lashes). */
export const linkServicePages = true;

/** false = the full multi-page site. true would collapse every link to homepage sections. */
export const onePage = false;


/* ------------------------------------------------------------------ */
/* Business details                                                    */
/* ------------------------------------------------------------------ */

export const business = {
  name: "Lá Boujee Esthetics",
  shortName: "Lá Boujee",
  credential: "Licensed and Insured Esthetician",

  OWNER_NAME: "Laurel Porter",
  /** Owner's first name, used in friendly copy ("Book with ..."). */
  OWNER_FIRST_NAME: "Laurel",

  CITY: "Denton",
  STATE: "TX",
  /** Street line of the studio. */
  STUDIO_ADDRESS: "1100 Dallas Dr",
  POSTAL_CODE: "76205",
  /** The building the studio is in, shown in smaller type under the street line. */
  STUDIO_BUILDING: "Burgess Chiropractic office",
  /** Where the studio is inside the building, for use in a sentence. */
  LOCATION_NOTE: "Inside Burgess Chiropractic office",
  /**
   * Towns she travels to for home visits (from the old "Where I travel"
   * section, removed 2026-12-07 at the client's request). Schema only:
   * fed to areaServed with SERVICE_COUNTY, never listed on the page.
   * Visible copy says "Contact me for travel arrangements." instead.
   */
  SERVICE_COUNTY: "Denton County",
  SERVICE_AREA: [
    "Lake Dallas",
    "Corinth",
    "Denton",
    "Lewisville",
    "Hickory Creek",
    "Krum",
    "Sanger",
    "Lantana",
    "Flower Mound",
    "Highland Village",
    "Bartonville",
    "Copper Canyon",
    "Aubrey",
    "Pilot Point",
    "Grapevine",
  ],

  PHONE: "214.893.4272",
  EMAIL: "LaBoujeeEsthetics@gmail.com",
  BOOKING_URL: "https://app.squareup.com/appointments/book/k09mdsw38vo1ot/LNS2D3787MK79/start",
  INSTAGRAM_URL: "[INSTAGRAM_URL]",
  INSTAGRAM_HANDLE: "[INSTAGRAM_HANDLE]",
  /** Production domain, used for canonical URLs, sitemap, and schema. */
  SITE_URL: "https://la-boujee-esthetics.vercel.app",
  /** Optional form endpoint (Formspree, Basin, etc). Empty hides the form. */
  CONTACT_FORM_ENDPOINT: "",

  /** Days she is available. Shown as "Monday through Saturday, by appointment". */
  DAYS: "Monday through Saturday",
  /** Opening and closing times. Hidden until filled in. */
  HOURS_TIMES: "[HOURS: opening and closing times, e.g. 9am to 6pm]",

  /** Bio paragraphs in her own words. Straight apostrophes only (see the body font). */
  OWNER_BIO: [
    "Laurel Porter is a licensed Esthetician in Texas and owner of Lá Boujee Esthetics. You want to achieve the healthiest and cleanest level of skincare possible. Laurel started in the skincare and makeup industry as early as high school and she regularly maintains contemporary industry certifications, so she understands the importance of your skincare routine. Laurel knows the skincare secret: it's healthiest when it's nourished properly, and only then will your makeup simply look its best! Schedule an appointment today for a consultation and facial and get your skin looking and feeling its Lá Boujee best.",
    "I'm passionate about what I do and look forward to working with you. Healthy skin is beautiful skin!",
  ],
  /** Words inside the bio that link to online booking. */
  OWNER_BIO_BOOKING_TEXT: "Schedule an appointment today",
} as const;

/* ------------------------------------------------------------------ */
/* Policies                                                            */
/* ------------------------------------------------------------------ */

export const policies = {
  TRAVEL_FEE: "No travel fee for home visits.",
  CANCELLATION: "Please cancel at least 24 hours before your appointment.",
  PAYMENT_METHODS: "Cash, Venmo, Zelle, and card through Square (Visa and Mastercard).",
  DEPOSIT: "[POLICY: whether a deposit is required to book]",
  PETS_AND_KIDS: "[POLICY: guidance for pets and children during home visits]",
  MINIMUM_AGE: "[POLICY: minimum age, and whether minors need a guardian present]",
  SPACE_NEEDED: "[POLICY: space and setup I need at your home, e.g. floor area, outlet, lighting]",
} as const;

/** Specific hygiene practices. Hidden until showHygieneDetails is true. */
export const hygienePractices: string[] = [
  "[CONFIRM: fresh linens for every client]",
  "[CONFIRM: single-use applicators and spatulas]",
  "[CONFIRM: tools cleaned and disinfected between every appointment]",
  "[CONFIRM: hands washed and gloves used where the treatment calls for it]",
];

/* ------------------------------------------------------------------ */
/* Price menu: every price on the site comes from here                 */
/* ------------------------------------------------------------------ */

export const priceMenu: PriceGroup[] = [
  {
    title: "Spa Treatments",
    service: "facials",
    setting: "both",
    items: [
      { name: "Skin Care Consultation", price: 0 },
      { name: "Essential Facial", price: 75 },
      { name: "Acne Treatment", price: 75 },
      { name: "Custom Chemical Peel", price: 135 },
      { name: "Custom Chemical Peel (Package of 3)", price: 340 },
    ],
  },
  {
    title: "Enhancements",
    service: "facials",
    setting: "both",
    items: [
      { name: "Enzymatic Treatment", price: 25 },
      { name: "Neck and Décolleté", price: 40 },
      { name: "Treatment Booster", price: 20 },
    ],
  },
  {
    title: "Waxing",
    service: "waxing",
    setting: "studio",
    items: [
      { name: "Brow Shaping", price: 20 },
      { name: "Lip or Chin", price: 15 },
      { name: "Underarms", price: 40 },
      { name: "Bikini", price: 45 },
    ],
  },
  {
    title: "Tinting",
    service: "brows-and-lashes",
    setting: "studio",
    items: [
      { name: "Eyelashes", price: 20 },
      { name: "Brow", price: 20 },
    ],
  },
  {
    title: "Lifts and Lamination",
    service: "brows-and-lashes",
    setting: "studio",
    items: [
      { name: "Lash Lift", price: 65 },
      { name: "Brow Lamination", price: 70 },
    ],
  },
  {
    title: "Makeup",
    service: "brows-and-lashes",
    setting: "both",
    items: [
      { name: "Makeup Application", price: 55 },
      { name: "Makeup Lesson", price: 50 },
    ],
  },
];

/* ------------------------------------------------------------------ */
/* Services (one detail page each)                                     */
/* ------------------------------------------------------------------ */

export type Offering = {
  name: string;
  /** Name used in cross-page lists (e.g. "Bikini wax"); defaults to name. */
  listName?: string;
  setting: ServiceSetting;
  body: string;
  /**
   * Prices shown on this treatment's card, looked up by item name in this
   * service's priceMenu groups (so prices live in one place). label overrides
   * the item name; a single unlabeled price shows on its own.
   */
  prices?: { item: string; label?: string }[];
};

export type Service = {
  slug: ServiceSlug;
  /** Full page name (nav, headings). */
  name: string;
  /** Short name for tight spaces (lookbook plates, chips). */
  navName: string;
  h1: string;
  metaTitle: string;
  metaDescription: string;
  /** One-line benefit, used on the homepage lookbook and the page opener. */
  benefit: string;
  /** Plain-language "where" line shown near the top of the page. */
  where: string;
  intro: string[];
  offerings: Offering[];
  expect: { title: string; body: string }[];
  related: ServiceSlug[];
  image: ImageSlot;
  /** Optional figure shown beside the intro, with a short caption. */
  detail?: { image: ImageSlot; caption?: string };
  /**
   * A real client's before and after. Always a matched pair: the two photos
   * are cropped to line up eye for eye and must never be shown on their own.
   */
  beforeAfter?: { before: ImageSlot; after: ImageSlot; caption: string };
};

export const services: Service[] = [
  {
    slug: "facials",
    name: "Facials and Peels",
    navName: "Facials and Peels",
    h1: "Facials and Chemical Peels",
    metaTitle: "Facials and Chemical Peels in Denton, TX | Lá Boujee",
    metaDescription:
      "Custom facials, chemical peels, acne treatments and skin care consultations in Denton, TX, from a licensed and insured esthetician, in the studio or at your home.",
    benefit: "Custom facials, chemical peels and acne treatments.",
    where: "At your home or in my studio",
    intro: [
      "Each treatment is planned around your skin care needs. I use cleansing, exfoliation, extractions, masks and massage as needed.",
    ],
    offerings: [
      {
        name: "Custom Facials",
        setting: "both",
        body: "A deep cleanse, gentle exfoliation, extractions where needed, and a mask.",
        prices: [{ item: "Essential Facial", label: "Essential Facial" }],
      },
      {
        name: "Chemical Peels",
        setting: "both",
        body: "An exfoliating treatment that smooths texture and evens tone. Book a single peel or a package of three.",
        prices: [
          { item: "Custom Chemical Peel", label: "Single peel" },
          { item: "Custom Chemical Peel (Package of 3)", label: "Package of 3" },
        ],
      },
      {
        name: "Acne Treatment",
        listName: "Acne treatments",
        setting: "both",
        body: "Treatments for breakout-prone skin, with deep cleansing, careful extractions and simple home care guidance.",
        prices: [{ item: "Acne Treatment" }],
      },
      {
        name: "Skin Care Consultation",
        listName: "Skin care consultations",
        setting: "both",
        body: "We discuss your skin and skin care needs to establish treatments and a routine based on your goals.",
        prices: [{ item: "Skin Care Consultation" }],
      },
      {
        name: "Enhancements",
        listName: "Facial enhancements",
        setting: "both",
        body: "Add an enzymatic treatment, neck and décolleté, or a treatment booster to your facial. Ask which suits your skin.",
        prices: [{ item: "Enzymatic Treatment" }, { item: "Neck and Décolleté" }, { item: "Treatment Booster" }],
      },
    ],
    detail: {
      image: {
        src: "/photos/hollywood-portrait-platinum-curls.jpg",
        alt: "Black and white vintage Hollywood portrait of a woman with platinum curls and glowing skin, looking over her shoulder",
        width: 779,
        height: 974,
        aspect: "4 / 5",
      },
    },
    expect: [
      { title: "A quick skin conversation", body: "Your concerns, your routine, and anything you use that could make skin sensitive." },
      { title: "The treatment", body: "Each step suits your skin. Peels are applied and watched closely." },
      { title: "Home care notes", body: "Simple guidance on what to use, and what to skip, for the next few days." },
    ],
    related: ["brows-and-lashes", "waxing"],
    image: {
      src: "/photos/facial-cream-mask-brush.jpg",
      alt: "Black and white photo of a woman resting with eyes closed as a cream mask is brushed onto her face",
      width: 1200,
      height: 1500,
      aspect: "4 / 5",
    },
  },
  {
    slug: "waxing",
    name: "Waxing",
    navName: "Waxing",
    h1: "Facial, Underarm and Bikini Waxing",
    metaTitle: "Brow, Underarm and Bikini Waxing in Denton, TX | Lá Boujee",
    metaDescription:
      "Brow shaping, lip or chin, underarm and bikini waxing in Denton, TX, from a licensed and insured esthetician at her studio inside Burgess Chiropractic office.",
    benefit: "Brow, lip, chin, underarm and bikini waxing.",
    where: "Studio only",
    intro: [
      "All waxing is done at my studio. Wax removes hair from the root, so results last longer than shaving.",
    ],
    offerings: [
      {
        name: "Brow Shaping",
        listName: "Brow waxing",
        setting: "studio",
        body: "Clean lines that frame your face without over-thinning.",
        prices: [{ item: "Brow Shaping" }],
      },
      {
        name: "Lip or Chin",
        listName: "Lip or chin waxing",
        setting: "studio",
        body: "A quick tidy for the upper lip or chin.",
        prices: [{ item: "Lip or Chin" }],
      },
      {
        name: "Underarms",
        listName: "Underarm waxing",
        setting: "studio",
        body: "Smooth underarms without daily shaving.",
        prices: [{ item: "Underarms" }],
      },
      {
        name: "Bikini",
        listName: "Bikini waxing",
        setting: "studio",
        body: "A clean, tidy bikini line. I offer bikini waxing only.",
        prices: [{ item: "Bikini" }],
      },
    ],
    detail: {
      image: {
        src: "/photos/hollywood-portrait-white-halter-gown.jpg",
        alt: "Black and white vintage Hollywood portrait of a woman in a white halter gown seated on a striped sofa",
        width: 814,
        height: 1018,
        aspect: "4 / 5",
      },
    },
    expect: [
      { title: "Skin prep", body: "The area is cleansed so wax grips hair, not skin." },
      { title: "Quick, careful work", body: "Small sections, steady hands, and skin held taut to keep it comfortable." },
      { title: "Soothing finish", body: "A calming product to settle skin, and notes on preventing ingrown hairs." },
    ],
    related: ["brows-and-lashes", "facials"],
    image: {
      src: "/photos/warm-wax-ribbon.jpg",
      alt: "Black and white close-up of a ribbon of warm wax falling from an applicator",
      width: 1200,
      height: 1500,
      aspect: "4 / 5",
    },
  },
  {
    slug: "brows-and-lashes",
    name: "Brows, Lashes and Makeup",
    navName: "Brows and Lashes",
    h1: "Lash Lifts, Tinting and Makeup",
    metaTitle: "Lash Lift, Brow Tint and Lamination in Denton, TX | Lá Boujee",
    metaDescription:
      "Lash lifts, lash and brow tinting and brow lamination at a studio in Denton, TX, plus makeup application and lessons in the studio or at your home.",
    benefit: "Lash lifts, tinting, brow lamination and makeup.",
    where: "Studio only, except makeup",
    intro: [
      "Lash and brow treatments are done at my studio. Makeup application and lessons can be done at your home or my studio.",
    ],
    offerings: [
      {
        name: "Lash Lift",
        setting: "studio",
        body: "Curls your natural lashes from the base, so they look longer and more open without extensions, glue or fills.",
        prices: [{ item: "Lash Lift" }],
      },
      {
        name: "Lash Tint",
        setting: "studio",
        body: "Semi-permanent color that makes fine or light lashes show up. Often booked with a lash lift.",
        prices: [{ item: "Eyelashes" }],
      },
      {
        name: "Brow Tint",
        setting: "studio",
        body: "Color matched to your hair and skin tone, so brows look fuller and more defined.",
        prices: [{ item: "Brow" }],
      },
      {
        name: "Brow Lamination",
        setting: "studio",
        body: "Sets brow hairs in a brushed-up, fuller-looking shape.",
        prices: [{ item: "Brow Lamination" }],
      },
      {
        name: "Makeup Application and Lessons",
        listName: "Makeup application and lessons",
        setting: "both",
        body: "Makeup done for you, or a lesson so you can recreate the look yourself.",
        prices: [
          { item: "Makeup Application", label: "Makeup application" },
          { item: "Makeup Lesson", label: "Makeup lesson" },
        ],
      },
    ],
    expect: [
      { title: "Settle in", body: "You'll rest with eyes closed for most of a lash or brow appointment." },
      { title: "Shape and color", body: "Lashes are lifted over a soft shield, and tint is matched and timed with skin protected." },
      { title: "A clean finish", body: "Excess tint removed, a conditioning step, and care notes for the next day." },
    ],
    related: ["facials", "waxing"],
    image: {
      src: "/photos/curled-natural-lashes.jpg",
      alt: "Black and white close-up of long, curled natural lashes framing an eye",
      width: 1200,
      height: 1500,
      aspect: "4 / 5",
    },
    detail: {
      image: {
        src: "/photos/brow-mapping-diagram.jpg",
        alt: "Printed brow mapping diagram: dashed guide lines from the nose and the eye mark where a brow should start, arch and end",
        width: 1200,
        height: 1500,
        aspect: "4 / 5",
      },
      caption: "Brow mapping: where a brow starts, arches and ends, measured from your own features.",
    },
    beforeAfter: {
      before: {
        src: "/photos/lash-and-brow-tint-denton-tx-before.jpg",
        alt: "Before brow shaping and tint and a lash lift and tint in Denton, TX: a client's eyes with pale, straight lashes and light brows",
        width: 1540,
        height: 770,
        aspect: "2 / 1",
      },
      after: {
        src: "/photos/lash-and-brow-tint-denton-tx-after.jpg",
        alt: "After brow shaping and tint and a lash lift and tint in Denton, TX: the same client's eyes with dark, lifted lashes and shaped, darker brows",
        width: 1540,
        height: 770,
        aspect: "2 / 1",
      },
      caption: "Brow shaping and tint, with a lash lift and tint.",
    },
  },
];

/* ------------------------------------------------------------------ */
/* Images (every non-service image slot lives here)                    */
/* ------------------------------------------------------------------ */

export const images = {
  /** Services and Prices hero (vintage Hollywood portrait). */
  servicesCover: {
    src: "/photos/hollywood-portrait-off-shoulder-gown.jpg",
    alt: "Black and white vintage Hollywood portrait of a woman with dark curls, a jeweled necklace and an off-shoulder gown",
    width: 819,
    height: 1024,
    aspect: "4 / 5",
    focus: "50% 0%",
  },
  /** About hero (stock stand-in, no face so it never reads as Laurel). */
  aboutCover: {
    src: "/photos/rolled-towels-tea-lights.jpg",
    alt: "Two rolled towels with lit tea lights in glass holders",
    width: 1200,
    height: 1500,
    aspect: "4 / 5",
  },
  /** Book and Contact hero (stock stand-in). */
  bookCover: {
    src: "/photos/vintage-rotary-telephone.jpg",
    alt: "A black vintage rotary telephone with the receiver off the hook on a white table",
    width: 1500,
    height: 1000,
    aspect: "3 / 2",
  },
  /** Book and Contact body photo (vintage Hollywood portrait). */
  bookBody: {
    src: "/photos/hollywood-portrait-long-waves.jpg",
    alt: "Black and white vintage Hollywood portrait of a woman with long side-swept waves resting her chin near her knee",
    width: 670,
    height: 838,
    aspect: "4 / 5",
  },
  /** Homepage cover. Full 4:5 frame of the finger-waves portrait (stock). */
  cover: {
    src: "/photos/vintage-finger-waves-portrait.jpg",
    alt: "Black and white portrait of a woman with sculpted vintage finger waves, soft matte lips and a tulle collar",
    width: 1600,
    height: 2000,
    aspect: "4 / 5",
  },
  /** Her real headshot (sent by Owen 2026-11-18), cropped to 4:5 and printed B&W like every photo. */
  ownerPortrait: {
    src: "/photos/laurel-porter-esthetician-denton-tx.jpg",
    alt: "Black and white portrait of Laurel Porter, licensed esthetician and owner of Lá Boujee Esthetics in Denton, TX",
    width: 1200,
    height: 1500,
    aspect: "4 / 5",
  },
  /** Home visits photo (homepage and Mobile Service). Sent by Laurel; cropped to leave the name sign out. */
  comeToYou: {
    src: "/photos/vintage-dressing-room-vanity.jpg",
    alt: "Vintage dressing room with a bulb-lit mirror, bottles and flowers on a long vanity and an upholstered chair",
    width: 1402,
    height: 935,
    aspect: "3 / 2",
  },
  studio: {
    src: "/photos/towel-tea-light-tulips-still-life.jpg",
    alt: "A rolled towel, a plain pump bottle, a lit tea light and tulips on a white table",
    width: 1500,
    height: 1000,
    aspect: "3 / 2",
  },
  /** Portrait beside the homepage questions (vintage Hollywood). */
  homeQuestions: {
    src: "/photos/hollywood-portrait-braided-updo.jpg",
    alt: "Black and white vintage Hollywood portrait of a woman with defined brows, a braided updo and a velvet choker",
    width: 702,
    height: 878,
    aspect: "4 / 5",
  },
  /** "The Old Hollywood Look" film strip on the homepage: model frames and vintage portraits. */
  gallery: [
    {
      src: "/photos/gallery-opera-gloves.jpg",
      alt: "Woman in long black opera gloves and a satin gown, framing her face with her hands",
      width: 1400,
      height: 1400,
      aspect: "1 / 1",
    },
    {
      src: "/photos/gallery-pixie-crop.jpg",
      alt: "Vintage Hollywood portrait of a woman with a short fringe and drop earring, gazing upward",
      width: 376,
      height: 376,
      aspect: "1 / 1",
    },
    {
      src: "/photos/gallery-wide-brim-hat.jpg",
      alt: "Bare-shouldered woman in a wide-brim black hat against a black backdrop",
      width: 1000,
      height: 1000,
      aspect: "1 / 1",
    },
    {
      src: "/photos/gallery-brooch-curls.jpg",
      alt: "Vintage Hollywood portrait of a woman with dark curls and a brooch on a black dress",
      width: 827,
      height: 827,
      aspect: "1 / 1",
    },
    {
      src: "/photos/gallery-polka-dot.jpg",
      alt: "Woman in a polka-dot dress with pinned vintage curls, seated on a classic car",
      width: 1000,
      height: 1000,
      aspect: "1 / 1",
    },
    {
      src: "/photos/gallery-sheer-headscarf.jpg",
      alt: "Vintage Hollywood portrait of a woman in a sheer headscarf, softly lit",
      width: 736,
      height: 736,
      aspect: "1 / 1",
    },
    {
      src: "/photos/gallery-off-shoulder-gown.jpg",
      alt: "Woman in an off-shoulder gown against a dark studio backdrop, hand resting at her shoulder",
      width: 1000,
      height: 1000,
      aspect: "1 / 1",
    },
    {
      src: "/photos/gallery-resting-hand.jpg",
      alt: "Vintage Hollywood portrait of a woman with waved hair resting her cheek on her hand",
      width: 457,
      height: 457,
      aspect: "1 / 1",
    },
    {
      src: "/photos/gallery-luminous-profile.jpg",
      alt: "Soft-lit black and white profile of a woman with luminous skin and loose curls",
      width: 1000,
      height: 1000,
      aspect: "1 / 1",
    },
    {
      src: "/photos/gallery-platinum-fur.jpg",
      alt: "Vintage Hollywood portrait of a woman with platinum curls looking over her bare shoulder",
      width: 448,
      height: 448,
      aspect: "1 / 1",
    },
  ],
  /** Film-strip collage on the About page (sent by Laurel). */
  aboutFilm: {
    src: "/photos/old-hollywood-film-strips-palace.jpg",
    alt: "Black and white film-strip collage of 1940s and 50s glamour portraits, with a theater marquee, a perfume tray and a dressing room",
    width: 1536,
    height: 1024,
    aspect: "3 / 2",
  },
  /** Film-strip collage on the Book and Contact page (sent by Laurel). */
  bookFilm: {
    src: "/photos/old-hollywood-film-strips-roxy.jpg",
    alt: "Black and white film-strip collage of vintage waves and red-carpet poses, with a theater marquee, flowers and a lit vanity mirror",
    width: 1402,
    height: 1122,
    aspect: "5 / 4",
  },
} satisfies Record<string, ImageSlot | ImageSlot[]>;

/* ------------------------------------------------------------------ */
/* Reviews (hidden until showReviews is true)                          */
/* ------------------------------------------------------------------ */

export const reviews: Review[] = [
  { quote: "[REVIEW_TEXT_1: real client words, with permission]", name: "[CLIENT_NAME_1]", service: "[SERVICE]" },
  { quote: "[REVIEW_TEXT_2: real client words, with permission]", name: "[CLIENT_NAME_2]", service: "[SERVICE]" },
  { quote: "[REVIEW_TEXT_3: real client words, with permission]", name: "[CLIENT_NAME_3]", service: "[SERVICE]" },
];
