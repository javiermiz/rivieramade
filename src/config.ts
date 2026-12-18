/**
 * Everything that changes without touching the design lives here.
 * The three values at the top are the ones to fill in before going live.
 */

/**
 * Three ways to reach the studio and no more. The line exists because Google
 * asks a business for one and then checks that the site says the same number;
 * a profile and a page that disagree are two businesses as far as it can tell.
 *
 * `phone` is E.164 for machines — the schema, the tel: href — and `phoneShown`
 * is the same number spaced the way a person reads it aloud.
 */
export const contact = {
  email: 'rivieramadestore@gmail.com',
  instagram: 'rivieramade.store',
  phone: '+529991725577',
  phoneShown: '+52 999 172 5577',
};

export const instagramUrl = `https://instagram.com/${contact.instagram}`;

/**
 * The same line, on WhatsApp. A couple planning a wedding from another country
 * answers a message on their phone and postpones an email until they are at a
 * desk, so the draft is offered on both and kept shorter here — nobody types
 * five lines into a chat window.
 */
export const whatsappNumber = contact.phone.replace('+', '');

export function whatsappFor(count?: number, productName?: string) {
  const bags = count ? `${count}` : '[number]';
  const what = productName ?? 'welcome bags';
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    `Hello — we're marrying at [venue] on [date] and would like about ${bags} ${what}. Could you send us a drawing?`,
  )}`;
}

export const whatsapp = whatsappFor();

export const site = {
  name: 'Riviera Made',
  /* The host the server actually serves. Vercel 308s the bare domain to www,
     so www is what canonicals, the sitemap and every schema @id must say —
     a canonical pointing at a URL that redirects is a contradiction, and the
     one host Google is told about should be the one it lands on. */
  domain: 'www.rivieramade.com',
  town: 'Puerto Morelos, Quintana Roo',
  title: 'Wedding Welcome Bags · Cancún & Riviera Maya | Riviera Made',
  description:
    'Handmade wedding welcome bags for Cancún, Puerto Morelos, Playa del Carmen and Tulum. Filled bags from $29 and rigid welcome boxes, delivered to your resort, twelve up, and nothing through customs. See a drawing of yours the same day.',
};

/**
 * The one place a schema.org `@id` is built from, so a node minted on a venue
 * page points at the same studio as the node minted on the home page.
 */
export const origin = `https://${site.domain}`;

/** Delivery area, in the order we drive it. */
export const deliversTo = [
  'Puerto Morelos',
  'Cancún',
  'Playa Mujeres',
  'Playa del Carmen',
  'Xcaret',
  'Akumal',
  'Tulum',
];

/**
 * Order bands, shared by every product. Ascending, so the page reads the way
 * a visitor counts: from the smallest wedding up.
 */
export const bands = [
  { from: 12, to: 24, label: '12–24' },
  { from: 25, to: 49, label: '25–49' },
  { from: 50, to: null, label: '50 or more' },
] as const;

export type Product = {
  id: string;
  name: string;
  /** One line under the name: who it is for. */
  pitch: string;
  /** What is inside, in the order a guest finds it. */
  contents: string[];
  /** USD per piece, delivered and assembled, one price per band. */
  prices: [number, number, number];
  unit: string;
  /** The unit, counted: totes, bags, boxes. */
  units: string;
  /** How the draft email names a quantity of them. */
  plural: string;
  badge?: string;
};

/**
 * The catalogue. Prices are delivered and assembled, in USD.
 * TODO(precios): placeholders sized to the market (USD 15–35 for a filled
 * tote, nobody local selling a rigid box). Re-check each one against the
 * real cost of its contents — the rule is cost × 3, never under 50% margin.
 */
export const products: Product[] = [
  {
    id: 'tote',
    name: 'The Printed Tote',
    pitch: 'Just the bag, printed — you fill it.',
    contents: ['Cotton tote with your names, date and town', 'Weekend itinerary card', 'Luggage tag'],
    prices: [16, 14, 12],
    unit: 'tote',
    units: 'totes',
    plural: 'printed totes',
  },
  {
    id: 'bag',
    name: 'The Welcome Bag',
    pitch: 'Everything a guest reaches for on day one.',
    contents: [
      'Printed cotton tote and itinerary card',
      'Water with your label',
      'Reef-safe sunscreen and repellent',
      'Electrolytes for the heat',
      'A local snack',
      'Luggage tag',
    ],
    prices: [35, 31, 29],
    unit: 'bag',
    units: 'bags',
    plural: 'welcome bags',
    badge: 'Most ordered',
  },
  {
    id: 'riviera',
    name: 'The Riviera Bag',
    pitch: 'The Welcome Bag, plus a taste of Quintana Roo.',
    contents: [
      'Everything in The Welcome Bag',
      'Miniature mezcal with your label',
      'Papantla vanilla',
      'Palm fan with your names',
      'Morning-after kit',
    ],
    prices: [49, 45, 42],
    unit: 'bag',
    units: 'bags',
    plural: 'Riviera bags',
  },
  {
    id: 'box',
    name: 'The Welcome Box',
    pitch: 'A rigid keepsake box for the wedding that wants to be remembered.',
    contents: [
      'Rigid box, tissue and a wax seal in your colours',
      'Pressed welcome card',
      'Miniature mezcal and Papantla vanilla',
      'Local coffee and Mexican chocolate',
      'Palm fan and sunglasses',
      'Morning-after kit',
    ],
    prices: [72, 66, 62],
    unit: 'box',
    units: 'boxes',
    plural: 'welcome boxes',
  },
];

/** Extras that ride on the same order and the same delivery. USD, from. */
export const extras = [
  { name: 'Ceremony fans', note: 'Printed with your names — the beach is hot at four', from: 4, per: 'fan' },
  { name: 'Wedding stationery', note: 'Menus, place cards, table numbers, in the same hand as the bags', from: 3, per: 'guest' },
  { name: 'Welcome sign or seating chart', note: 'Printed, ready to stand on an easel', from: 140, per: 'piece' },
  { name: 'Wedding party boxes', note: 'For the bridesmaids and groomsmen, one by one', from: 75, per: 'box' },
  { name: 'Morning-after kit', note: 'A small pouch for the day after the party', from: 9, per: 'kit' },
  { name: 'Going-home favour', note: 'Mezcal or vanilla miniature with your label', from: 8, per: 'guest' },
];

export const flagship = products.find((p) => p.id === 'bag')!;

export function productById(id?: string) {
  return products.find((p) => p.id === id) ?? flagship;
}

/** The flagship's bands, in the shape the venue, town and FAQ pages read. */
export const pricing = bands.map((b, i) => ({
  ...b,
  label: `${b.label} bags`,
  price: flagship.prices[i],
}));

/** The band index a given count falls into. */
export function bandFor(count: number) {
  const i = [...bands].reverse().findIndex((b) => count >= b.from);
  return i < 0 ? 0 : bands.length - 1 - i;
}

/** The flagship band a given count falls into. Shared by the page and the estimator. */
export function tierFor(bags: number) {
  return pricing[bandFor(bags)];
}

/** Lowest per-piece price anywhere in the catalogue. */
export const lowestPrice = Math.min(...products.map((p) => Math.min(...p.prices)));

/** Counts offered as one tap. Chosen to sit one in each band, plus a big one. */
export const quickCounts = [20, 30, 45, 60];

/**
 * The pre-written first email.
 *
 * This is the conversion mechanic of the whole page: nobody writes to a
 * stranger from a blank page, so we hand them the draft already written and
 * they only fill the blanks. The same text is shown on the page and loaded
 * into their mail client.
 */
export const draft = {
  subject: 'Welcome bags — our wedding',
  /** `count` is filled in when the visitor has already picked a number. */
  body(count?: number, productName?: string) {
    const bags = count ? `${count}` : '[number]';
    const what = productName ?? 'welcome bags';
    const askCapacity =
      count && count > 100
        ? '\n\nWe know that is a large order — could you confirm you have the week?'
        : '';
    return `Hello —

We're marrying at [venue] on [date] and would like about ${bags} ${what}.
Our colours are [colours].${askCapacity}

Could you send us a drawing?

Thank you,
[names]`;
  },
};

export function mailtoFor(count?: number, productName?: string) {
  return `mailto:${contact.email}?subject=${encodeURIComponent(
    draft.subject,
  )}&body=${encodeURIComponent(draft.body(count, productName))}`;
}

export const mailto = mailtoFor();

/**
 * Planner terms. A planner either refers the couple and is paid a commission
 * on the order, or buys at trade price and bills the couple themselves.
 */
export const planner = {
  commission: 10,
  tradeDiscount: 15,
};

/**
 * Corporate kits, sold by the piece with a company logo. USD, from.
 * TODO(precios): placeholders until costed, same rule as the catalogue.
 */
export const corporate = [
  {
    name: 'The Arrival Box',
    pitch: 'For incentive groups and resort arrivals.',
    contents: ['Rigid box with your logo and a wax seal', 'Itinerary or welcome card', 'Local coffee and Mexican chocolate', 'Reef-safe sunscreen', 'Palm fan'],
    from: 45,
  },
  {
    name: 'The Team Kit',
    pitch: 'For retreats and offsites — things people keep.',
    contents: ['Tote with your logo', 'Insulated thermos', 'Notebook and pen', 'Local coffee', 'Electrolytes for the heat'],
    from: 38,
  },
  {
    name: 'The Closing Gift',
    pitch: 'For developers and agents, one box at a time.',
    contents: ['Rigid box with your logo', 'Miniature mezcal and Papantla vanilla', 'Local coffee', 'Card in your words'],
    from: 55,
  },
];
