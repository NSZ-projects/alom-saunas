/**
 * Every piece of visible copy in the site.
 *
 * Strings marked with square brackets — [LOCATION], [£XX,XXX] and friends — are
 * placeholders carried over from the design comp. See the "Before launch"
 * checklist in README.md; none of them should survive to production.
 */

export type ProductId = 'sauna' | 'steam' | 'ice' | 'gym';

export type SigilName = 'fire' | 'steam' | 'ice' | 'gym';

export type Product = {
  id: ProductId;
  numeral: string;
  sigil: SigilName;
  accent: string;
  background: string;
  borderColor: string;
  heading: string;
  body: string;
  cta: string;
  /** Which side the photograph sits on at desktop width. */
  imageSide: 'left' | 'right';
  image: string;
  imageAlt: string;
  /** Pre-fills the enquiry textarea when the CTA is followed. */
  enquiryLabel: string;
};

export const SITE = {
  name: 'Álom Saunas',
  title: 'Álom Saunas — Bespoke Saunas, Steam Rooms & Cold Plunges | England',
  description:
    'Álom designs and builds bespoke saunas, steam rooms, cold plunges and private gyms for homes across England. One property, one client, one design — every commission begins with a site visit.',
  ogTitle: 'Álom Saunas — Heat, as it was dreamt.',
  ogDescription:
    'Bespoke saunas, steam rooms and cold plunges, designed and built for private homes across England.',
  email: 'hello@alomsaunas.co.uk',
  phone: '+44 (0)100 000 0000',
  phoneHref: 'tel:+441000000000',
  phoneNote: 'Placeholder number — replace before launch.',
  footer: '© 2026 Álom Saunas · Crafted in England',
};

export const NAV_LINKS = [
  { label: 'The craft', href: '#craft' },
  { label: 'Our work', href: '#creations' },
  { label: 'Case studies', href: '#work' },
  { label: 'Testimonials', href: '#voices' },
];

export const HERO = {
  eyebrow: 'Nothing we build exists twice',
  heading: 'Heat, as it was dreamt.',
  body: 'Saunas, steam rooms, ice baths and gyms — each one drawn for a single site and built by hand for a single client. There is no catalogue.',
  primaryCta: { label: 'Discuss your project', href: '#enquire' },
  secondaryCta: { label: 'Learn more', href: '#story' },
  scrollCue: 'Scroll',
  /** Seconds each slide holds before the carousel advances. */
  interval: 11,
};

/**
 * Hero photography is licensed from Unsplash, which asks for a visible credit
 * naming the photographer and linking back to their profile.
 */
export const HERO_SLIDES = [
  {
    src: '/images/hero/hero-1-sauna.webp',
    alt: 'Sauna interior lit by warm lamplight',
    credit: { name: 'Auroom Wellness', href: 'https://unsplash.com/@auroom' },
  },
  {
    src: '/images/hero/hero-2-steam.webp',
    alt: 'Steam room with light falling through the vapour',
    credit: { name: 'HUUM', href: 'https://unsplash.com/@huumsauna' },
  },
  {
    src: '/images/hero/hero-3-plunge.webp',
    alt: 'Cold plunge pool beside a timber sauna',
    credit: { name: 'Yann Allegre', href: 'https://unsplash.com/@yannallegre' },
  },
  {
    src: '/images/hero/hero-4-gym.webp',
    alt: 'Private gym finished in timber',
    credit: { name: 'Delaney Van', href: 'https://unsplash.com/@delaneyvan' },
  },
];

export const TRUST_ITEMS = [
  { icon: 'flame' as const, label: 'Twenty years of craft' },
  { icon: 'pin' as const, label: 'England-wide delivery' },
  { icon: 'house' as const, label: 'Every commission begins with a visit' },
  { icon: 'envelope' as const, label: 'Personal reply within one working day' },
];

export const STORY = {
  eyebrow: 'Our story',
  heading: 'Álom is the Hungarian word for dream. It is also where we began.',
  columnOne: [
    'Our founder grew up with the sauna as a weekly ritual — the walk through cold air, the door pulling shut, the family falling quiet as the stones hissed. When he settled in England, he couldn’t find that feeling anywhere. So he built it, in his own garden, with his own hands.',
    'Neighbours asked. Then friends of neighbours. What began as one room became a workshop, then a small company of joiners, stonemasons and engineers who believe heat and cold are things worth doing properly.',
  ],
  columnTwo: [
    'Twenty years on, we still work the same way: one commission at a time, one client at a time, every joint cut by someone whose name you’ll know. We remain family-run, deliberately small, and quietly obsessed.',
  ],
  pullLine: 'A dream, built to hold heat.',
};

export const CRAFT = {
  eyebrow: 'The craft',
  heading: 'Built once, by hand, for you alone.',
  body: [
    'Every Álom commission begins as a conversation and ends as a room you will return to for decades. We work in thermo-aspen, western red cedar and stone — materials chosen for how they hold heat, and how they hold up to it.',
    'Nothing we build exists twice. There is no catalogue, no price list — only your site, your ritual, and a design drawn from both.',
  ],
  image: '/images/craft-hands.webp',
  imageAlt: 'A joiner’s hands working a length of timber',
  materials: [
    { name: 'Thermo-aspen', role: 'Interiors & benching' },
    { name: 'Red cedar', role: 'Cladding & exteriors' },
    { name: 'Natural stone', role: 'Heat & cold work' },
  ],
};

export const CREATIONS_INTRO = {
  eyebrow: 'Our work',
  heading: 'Four ways to shape your ritual.',
};

export const PRODUCTS: Product[] = [
  {
    id: 'sauna',
    numeral: '01',
    sigil: 'fire',
    accent: 'var(--color-copper)',
    background: 'var(--color-tint-sauna)',
    borderColor: 'transparent',
    heading: 'Saunas',
    body: 'Dry heat, soft light, the quiet tick of warming timber. Garden rooms, indoor suites and lakeside retreats — wood-fired or electric, each tuned to how you like your heat.',
    cta: 'Commission a sauna',
    imageSide: 'left',
    image: '/images/creation-sauna.webp',
    imageAlt: 'Bespoke sauna interior in pale timber',
    enquiryLabel: 'Sauna',
  },
  {
    id: 'steam',
    numeral: '02',
    sigil: 'steam',
    accent: 'var(--color-terracotta)',
    background: 'var(--color-tint-steam)',
    borderColor: 'rgb(158 74 56 / 0.3)',
    heading: 'Steam rooms',
    body: 'Warmth you can hold in your hands. Tiled and stone steam rooms with sculpted seating, aromatherapy and light that moves like the vapour itself.',
    cta: 'Commission a steam room',
    imageSide: 'right',
    image: '/images/creation-steam.webp',
    imageAlt: 'Steam room with soft light diffused through vapour',
    enquiryLabel: 'Steam room',
  },
  {
    id: 'ice',
    numeral: '03',
    sigil: 'ice',
    accent: 'var(--color-stone-blue)',
    background: 'var(--color-tint-ice)',
    borderColor: 'rgb(110 140 160 / 0.4)',
    heading: 'Ice baths',
    body: 'The sharp intake of breath, then clarity. Chilled plunge pools and stone-clad cold baths, engineered to hold their temperature and designed to belong beside the heat.',
    cta: 'Commission an ice bath',
    imageSide: 'left',
    image: '/images/creation-icebath.webp',
    imageAlt: 'Cold plunge pool with a timber surround',
    enquiryLabel: 'Cold plunge',
  },
  {
    id: 'gym',
    numeral: '04',
    sigil: 'gym',
    accent: 'var(--color-olive)',
    background: 'var(--color-tint-gym)',
    borderColor: 'rgb(111 132 101 / 0.4)',
    heading: 'Gyms',
    body: 'Strength before stillness. Private gyms in timber and stone, designed as one ritual with your heat and cold — train, plunge, warm, rest.',
    cta: 'Commission a gym',
    imageSide: 'right',
    image: '/images/creation-gym.webp',
    imageAlt: 'Private gym finished in timber and stone',
    enquiryLabel: 'Gym',
  },
];

export const CASE_STUDIES = {
  eyebrow: 'Case studies',
  heading: 'Three recent commissions.',
  note: 'Placeholders below, to be replaced with real project photographs, locations and figures before launch.',
  items: [
    {
      meta: '[LOCATION] · [YEAR]',
      name: '[Project name]',
      brief: '[what the client asked for and the constraints of the site].',
      materials: '[timber, stone and finishes used].',
      image: null,
      imageAlt: 'Case study photograph — garden sauna, exterior',
    },
    {
      meta: '[LOCATION] · [YEAR]',
      name: '[Project name]',
      brief: '[what the client asked for and the constraints of the site].',
      materials: '[timber, stone and finishes used].',
      image: null,
      imageAlt: 'Case study photograph — steam room interior',
    },
    {
      meta: '[LOCATION] · [YEAR]',
      name: '[Project name]',
      brief: '[what the client asked for and the constraints of the site].',
      materials: '[timber, stone and finishes used].',
      image: null,
      imageAlt: 'Case study photograph — cold plunge & gym',
    },
  ],
};

export const PROCESS = {
  eyebrow: 'The process',
  heading: 'Four unhurried steps, from first note to first heat.',
  steps: [
    {
      numeral: '01',
      accent: 'var(--color-copper)',
      name: 'Enquiry',
      body: 'A note from you — the space you have, the seasons you use it in, the ritual you are after. We answer personally, usually within the day.',
    },
    {
      numeral: '02',
      accent: 'var(--color-terracotta)',
      name: 'Conversation',
      body: 'We come to the site and mostly listen. Sun, wind, water and privacy shape the design far more than any catalogue could.',
    },
    {
      numeral: '03',
      accent: 'var(--color-stone-blue)',
      name: 'Plans',
      body: 'Drawings, timber samples and stone in your hands, refined together until the room feels inevitable rather than chosen.',
    },
    {
      numeral: '04',
      accent: 'var(--color-olive)',
      name: 'Bespoke build',
      body: 'Cut, joined and installed by the team who drew it. We stay for the first heat — then it stops being ours.',
    },
  ],
};

export const FAQ = {
  eyebrow: 'What to expect',
  heading: 'Answers before you enquire.',
  items: [
    {
      question: 'Where do you work?',
      answer:
        'England-wide. We visit every site in person before design begins, wherever the property is.',
    },
    {
      question: 'What kinds of property do you serve?',
      answer:
        'Private homes — gardens, terraces, basements and new builds. Every design is shaped around the property we’re given.',
    },
    {
      question: 'What is a typical timeline?',
      answer:
        'Most commissions run from initial consultation to first heat in [X to Y weeks], depending on scope and any groundwork required.',
    },
    {
      question: 'Do you manage groundwork, electrics and planning?',
      answer:
        'Yes — we coordinate groundwork, electrical connection and any planning requirements as part of the build, so you deal with one team throughout.',
    },
    {
      question: 'What warranty and aftercare are included?',
      answer:
        'Every build carries a structural warranty, and we remain on call for servicing and aftercare once your space is handed over. [Confirm exact terms before publishing.]',
    },
    {
      question: 'Is there a minimum project budget?',
      answer:
        'Most commissions begin from [£XX,XXX]. Every quote is shaped by your site and specification — tell us your budget and we’ll be direct about what it can achieve.',
    },
  ],
};

export const TESTIMONIALS = {
  eyebrow: 'Testimonials',
  items: [
    {
      quote:
        '“It is the first room in the house that feels entirely ours. We use it every single evening, in every season.”',
      attribution: '[INITIALS] · THE COTSWOLDS · [DATE]',
      image: null,
      imageAlt: 'Project photograph — with client permission',
    },
    {
      quote:
        '“They listened more than they spoke, then built something we couldn’t have imagined asking for.”',
      attribution: '[INITIALS] · NORTH YORKSHIRE · [DATE]',
      image: null,
      imageAlt: 'Project photograph — with client permission',
    },
  ],
};

export const ENQUIRE = {
  nationwideEyebrow: 'Nationwide',
  nationwideLine: 'Wherever you are in the UK, that is where we build.',
  eyebrow: 'Enquire',
  heading: 'Begin with a conversation.',
  body: 'Tell us a little about the space you have and the ritual you want. We reply personally, usually within a day, and every commission starts with a visit.',
  submitLabel: 'Send enquiry',
  errorMessage: 'Please complete the required fields above.',
  successHeading: 'Thank you.',
  successBody: 'Your enquiry is with us. Expect a personal reply within one working day.',
  consentLabel:
    'I agree to Álom Saunas storing my details to respond to this enquiry, in line with our',
  consentLinkLabel: 'privacy policy',
  placeholder: 'Tell us about your project…',
};

export const COOKIE_BANNER = {
  text: 'We use cookies to run this site. See our',
  linkLabel: 'privacy & cookies policy',
  accept: 'Accept',
  storageKey: 'alomCookieConsent',
};

export const PRIVACY = {
  heading: 'Privacy & cookies',
  body: [
    'We only use the details you give us to respond to your enquiry and, if your project goes ahead, to deliver it. We do not sell or share your information with third parties for marketing.',
    '[Full privacy policy and cookie notice to be confirmed with legal counsel before launch — this is placeholder copy.]',
  ],
};
