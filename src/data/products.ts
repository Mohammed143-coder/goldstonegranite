/**
 * PERFECT STONES — product catalogue.
 *
 * Architecture supports 50+/75/100+ products: to add a stone, drop its
 * texture image at /public/images/products/<slug>/hero.jpg and append one
 * object here. Nothing else needs to change — grid, filters, search,
 * product pages, sitemap and related-stone matching all derive from data.
 *
 * NOTE: unverified spec fields (finish / origin / thickness / sku) are
 * intentionally left empty and are hidden in the UI until populated.
 */
export interface Product {
  id: string;
  name: string;
  slug: string;
  category: string;
  colour: string;
  finish?: string;
  origin?: string;
  thickness?: string[];
  applications?: string[];
  description: string;
  images: string[];
  featured?: boolean;
  popular?: boolean;
  availability?: "available" | "limited" | "enquire";
  sku?: string;
}

const IMG = (slug: string) => `/images/products/${slug}/hero.jpg`;

export const products: Product[] = [
  // ─────────────────────────── BLACK ───────────────────────────
  {
    id: "01",
    name: "Black Galaxy",
    slug: "black-galaxy",
    category: "Granite",
    colour: "Black",
    finish: "",
    origin: "",
    thickness: [],
    applications: ["Kitchen", "Vanity", "Flooring", "Wall Cladding"],
    description:
      "A deep black granite scattered with fine golden-bronze sparkles, Black Galaxy is one of the most recognised premium stones — dramatic on countertops, striking as a full-height backsplash.",
    images: [IMG("black-galaxy")],
    featured: true,
    popular: true,
    availability: "enquire",
    sku: "",
  },
  {
    id: "02",
    name: "Absolute Black",
    slug: "absolute-black",
    category: "Granite",
    colour: "Black",
    finish: "",
    origin: "",
    thickness: [],
    applications: ["Kitchen", "Flooring", "Staircase", "Commercial Interiors"],
    description:
      "Uniform, deep and quietly powerful. Absolute Black has almost no visible grain, giving interiors a pure, monolithic surface that pairs beautifully with warm woods and ivory walls.",
    images: [IMG("absolute-black")],
    featured: true,
    popular: true,
    availability: "enquire",
    sku: "",
  },
  {
    id: "03",
    name: "Black Pearl",
    slug: "black-pearl",
    category: "Granite",
    colour: "Black",
    finish: "",
    origin: "",
    thickness: [],
    applications: ["Kitchen", "Flooring", "Wall Cladding"],
    description:
      "Charcoal undertones with soft metallic flecks give Black Pearl a calmer, more textural character than pure black stones — a favourite for kitchens that want depth without harshness.",
    images: [IMG("black-pearl")],
    featured: false,
    popular: true,
    availability: "enquire",
    sku: "",
  },

  // ─────────────────────────── WHITE ───────────────────────────
  {
    id: "04",
    name: "Kashmir White",
    slug: "kashmir-white",
    category: "Granite",
    colour: "White",
    finish: "",
    origin: "",
    thickness: [],
    applications: ["Kitchen", "Vanity", "Wall Cladding"],
    description:
      "An ivory-white granite with delicate grey speckles and garnet dots. Kashmir White brings light into a space while keeping the honest grain of natural stone.",
    images: [IMG("kashmir-white")],
    featured: true,
    popular: true,
    availability: "enquire",
    sku: "",
  },
  {
    id: "05",
    name: "Moon White",
    slug: "moon-white",
    category: "Granite",
    colour: "White",
    finish: "",
    origin: "",
    thickness: [],
    applications: ["Kitchen", "Vanity", "Flooring"],
    description:
      "Creamy whites flow into warm beige and soft grey on Moon White. Its cloudy movement makes large surfaces feel calm and quietly decorative.",
    images: [IMG("moon-white")],
    featured: false,
    popular: false,
    availability: "enquire",
    sku: "",
  },
  {
    id: "06",
    name: "White Galaxy",
    slug: "white-galaxy",
    category: "Granite",
    colour: "White",
    finish: "",
    origin: "",
    thickness: [],
    applications: ["Kitchen", "Vanity", "Wall Cladding"],
    description:
      "A bright white field scattered with fine gold and grey sparkle. White Galaxy offers the glamour of a dark galaxy stone — but in a light, airy register.",
    images: [IMG("white-galaxy")],
    featured: true,
    popular: true,
    availability: "enquire",
    sku: "",
  },

  // ─────────────────────────── GREY ───────────────────────────
  {
    id: "07",
    name: "Steel Grey",
    slug: "steel-grey",
    category: "Granite",
    colour: "Grey",
    finish: "",
    origin: "",
    thickness: [],
    applications: ["Kitchen", "Flooring", "Staircase", "Exterior"],
    description:
      "A confident, even grey with a fine consistent grain. Steel Grey is the architectural workhorse of the collection — dependable in kitchens, floors and facades alike.",
    images: [IMG("steel-grey")],
    featured: true,
    popular: true,
    availability: "enquire",
    sku: "",
  },
  {
    id: "08",
    name: "Sira Grey",
    slug: "sira-grey",
    category: "Granite",
    colour: "Grey",
    finish: "",
    origin: "",
    thickness: [],
    applications: ["Flooring", "Wall Cladding", "Staircase"],
    description:
      "Light ash-grey with soft clouds of deeper tone. Sira Grey keeps floors and walls bright while still reading unmistakably as natural stone.",
    images: [IMG("sira-grey")],
    featured: false,
    popular: false,
    availability: "enquire",
    sku: "",
  },
  {
    id: "09",
    name: "Viscount White",
    slug: "viscount-white",
    category: "Granite",
    colour: "Grey",
    finish: "",
    origin: "",
    thickness: [],
    applications: ["Kitchen", "Wall Cladding", "Flooring"],
    description:
      "Silky white-grey veins drift across Viscount White like pencil strokes. A subtle choice for spaces that want movement and softness rather than pattern.",
    images: [IMG("viscount-white")],
    featured: false,
    popular: true,
    availability: "enquire",
    sku: "",
  },

  // ─────────────────────────── BROWN ───────────────────────────
  {
    id: "10",
    name: "Tan Brown",
    slug: "tan-brown",
    category: "Granite",
    colour: "Brown",
    finish: "",
    origin: "",
    thickness: [],
    applications: ["Kitchen", "Staircase", "Flooring", "Exterior"],
    description:
      "Deep reddish-brown grains locked in a dark mosaic. Tan Brown is one of the most loved kitchen stones — rich, durable and endlessly practical.",
    images: [IMG("tan-brown")],
    featured: true,
    popular: true,
    availability: "enquire",
    sku: "",
  },
  {
    id: "11",
    name: "Coffee Brown",
    slug: "coffee-brown",
    category: "Granite",
    colour: "Brown",
    finish: "",
    origin: "",
    thickness: [],
    applications: ["Kitchen", "Vanity", "Wall Cladding"],
    description:
      "Swirling chocolate and amber tones give Coffee Brown a warm, roasted character. It pairs beautifully with bronze details and natural wood.",
    images: [IMG("coffee-brown")],
    featured: false,
    popular: false,
    availability: "enquire",
    sku: "",
  },
  {
    id: "12",
    name: "English Teak",
    slug: "english-teak",
    category: "Granite",
    colour: "Brown",
    finish: "",
    origin: "",
    thickness: [],
    applications: ["Wall Cladding", "Vanity", "Feature Surfaces"],
    description:
      "Wavy teak-wood veining runs through this remarkable stone. English Teak reads almost like timber in stone form — a natural fit for feature walls and vanities.",
    images: [IMG("english-teak")],
    featured: true,
    popular: false,
    availability: "enquire",
    sku: "",
  },

  // ─────────────────────────── RED ───────────────────────────
  {
    id: "13",
    name: "Imperial Red",
    slug: "imperial-red",
    category: "Granite",
    colour: "Red",
    finish: "",
    origin: "",
    thickness: [],
    applications: ["Flooring", "Wall Cladding", "Commercial Interiors"],
    description:
      "A vivid, deep red with dark mineral grain. Imperial Red makes a statement in entrances, temple architecture and commercial spaces that want presence.",
    images: [IMG("imperial-red")],
    featured: true,
    popular: true,
    availability: "enquire",
    sku: "",
  },
  {
    id: "14",
    name: "Ruby Red",
    slug: "ruby-red",
    category: "Granite",
    colour: "Red",
    finish: "",
    origin: "",
    thickness: [],
    applications: ["Flooring", "Kitchen", "Wall Cladding"],
    description:
      "Crimson tones with dense black speckles and occasional bright crystals. Ruby Red brings energy and warmth to floors and statement surfaces.",
    images: [IMG("ruby-red")],
    featured: false,
    popular: false,
    availability: "enquire",
    sku: "",
  },
  {
    id: "15",
    name: "Lakha Red",
    slug: "lakha-red",
    category: "Granite",
    colour: "Red",
    finish: "",
    origin: "",
    thickness: [],
    applications: ["Flooring", "Wall Cladding", "Exterior"],
    description:
      "Waves of black, grey and white flow through a bright red base. Lakha Red is a classic red granite with genuine movement and character.",
    images: [IMG("lakha-red")],
    featured: false,
    popular: false,
    availability: "enquire",
    sku: "",
  },

  // ─────────────────────────── GREEN ───────────────────────────
  {
    id: "16",
    name: "Kuppam Green",
    slug: "kuppam-green",
    category: "Granite",
    colour: "Green",
    finish: "",
    origin: "",
    thickness: [],
    applications: ["Flooring", "Kitchen", "Wall Cladding"],
    description:
      "A pale, even sage green with a fine grain. Kuppam Green is gentle and light-loving — a quiet way to bring colour into floors and counters.",
    images: [IMG("kuppam-green")],
    featured: false,
    popular: false,
    availability: "enquire",
    sku: "",
  },
  {
    id: "17",
    name: "Green Pearl",
    slug: "green-pearl",
    category: "Granite",
    colour: "Green",
    finish: "",
    origin: "",
    thickness: [],
    applications: ["Kitchen", "Vanity", "Wall Cladding"],
    description:
      "Deep forest green with shimmering metallic flecks. Green Pearl catches light like water — dramatic in kitchens and moody feature walls.",
    images: [IMG("green-pearl")],
    featured: true,
    popular: true,
    availability: "enquire",
    sku: "",
  },
  {
    id: "18",
    name: "Hassan Green",
    slug: "hassan-green",
    category: "Granite",
    colour: "Green",
    finish: "",
    origin: "",
    thickness: [],
    applications: ["Flooring", "Staircase", "Wall Cladding"],
    description:
      "A mottled jungle green with dark mineral texture. Hassan Green has a robust, earthy character suited to floors, steps and outdoor details.",
    images: [IMG("hassan-green")],
    featured: false,
    popular: false,
    availability: "enquire",
    sku: "",
  },

  // ─────────────────────────── BLUE ───────────────────────────
  {
    id: "19",
    name: "Vizag Blue",
    slug: "vizag-blue",
    category: "Granite",
    colour: "Blue",
    finish: "",
    origin: "",
    thickness: [],
    applications: ["Kitchen", "Wall Cladding", "Feature Surfaces"],
    description:
      "Sweeping waves of navy, teal and grey cross the surface like tide lines. Vizag Blue is one of the most painterly granites in the collection.",
    images: [IMG("vizag-blue")],
    featured: true,
    popular: true,
    availability: "enquire",
    sku: "",
  },
  {
    id: "20",
    name: "Bahama Blue",
    slug: "bahama-blue",
    category: "Granite",
    colour: "Blue",
    finish: "",
    origin: "",
    thickness: [],
    applications: ["Kitchen", "Vanity", "Feature Surfaces"],
    description:
      "Ocean-dark blues swirl with gold and charcoal. Bahama Blue rewards close looking — every slab has its own current.",
    images: [IMG("bahama-blue")],
    featured: false,
    popular: false,
    availability: "enquire",
    sku: "",
  },
  {
    id: "21",
    name: "Lavender Blue",
    slug: "lavender-blue",
    category: "Granite",
    colour: "Blue",
    finish: "",
    origin: "",
    thickness: [],
    applications: ["Kitchen", "Flooring", "Wall Cladding"],
    description:
      "Soft slate-blue and lilac tones flow gently across this understated stone. Lavender Blue brings a cooler, calmer mood to interiors.",
    images: [IMG("lavender-blue")],
    featured: false,
    popular: true,
    availability: "enquire",
    sku: "",
  },

  // ─────────────────────────── PINK ───────────────────────────
  {
    id: "22",
    name: "Rosy Pink",
    slug: "rosy-pink",
    category: "Granite",
    colour: "Pink",
    finish: "",
    origin: "",
    thickness: [],
    applications: ["Flooring", "Staircase", "Wall Cladding"],
    description:
      "Warm rosy tones with grey and white mineral speckle. Rosy Pink is a friendly, sunlit stone widely used in floors and steps.",
    images: [IMG("rosy-pink")],
    featured: false,
    popular: true,
    availability: "enquire",
    sku: "",
  },
  {
    id: "23",
    name: "Chima Pink",
    slug: "chima-pink",
    category: "Granite",
    colour: "Pink",
    finish: "",
    origin: "",
    thickness: [],
    applications: ["Flooring", "Wall Cladding", "Exterior"],
    description:
      "A soft blush-pink granite with an even, gentle grain. Chima Pink keeps facades and floors feeling light and warm.",
    images: [IMG("chima-pink")],
    featured: false,
    popular: false,
    availability: "enquire",
    sku: "",
  },
  {
    id: "24",
    name: "Imperial Pink",
    slug: "imperial-pink",
    category: "Granite",
    colour: "Pink",
    finish: "",
    origin: "",
    thickness: [],
    applications: ["Flooring", "Vanity", "Wall Cladding"],
    description:
      "Light pink shot with fine red veining and quartz sparkle. Imperial Pink offers a more decorative take on the classic pink granite.",
    images: [IMG("imperial-pink")],
    featured: false,
    popular: false,
    availability: "enquire",
    sku: "",
  },
];

/** Canonical colour order used by filters / colour explorer. */
export const colourOrder = [
  "Black",
  "White",
  "Grey",
  "Brown",
  "Red",
  "Green",
  "Blue",
  "Pink",
] as const;

export const colourSwatch: Record<string, string> = {
  Black: "#1c1c1a",
  White: "#f1ece2",
  Grey: "#8d8a83",
  Brown: "#6d4a33",
  Red: "#8e2f26",
  Green: "#3d5a44",
  Blue: "#33506b",
  Pink: "#c98d80",
};
