/**
 * Every piece of visible copy in the site.
 *
 * Strings marked with square brackets — [LOCATION], [£XX,XXX] and friends — are
 * placeholders carried over from the design comp. See the "Before launch"
 * checklist in README.md; none of them should survive to production.
 */

export type ProductId = 'sauna' | 'steam' | 'wellness';

export type SigilName = 'fire' | 'steam' | 'ice' | 'gym';

export type Product = {
  id: ProductId;
  numeral: string;
  sigil: SigilName;
  accent: string;
  background: string;
  borderColor: string;
  heading: string;
  body: string[];
  /** Short closing line, set in the serif below the body. */
  closing: string;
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
  title: 'Álom Saunas — Bespoke Saunas, Steam Rooms & Wellness Spaces | UK',
  description:
    'Álom designs and builds bespoke saunas, steam rooms and wellness spaces across the UK, designed around your home, your space and how you want to use it. Every project starts with a site visit.',
  ogTitle: 'Álom Saunas — Nothing we build exists twice.',
  ogDescription:
    'Bespoke saunas, steam rooms and wellness spaces, designed and built across the UK.',
  email: 'hello@alomsaunas.co.uk',
  phone: '+44 (0)100 000 0000',
  phoneHref: 'tel:+441000000000',
  phoneNote: 'Placeholder number — replace before launch.',
  footer: '© 2026 Álom Saunas · Based in Yorkshire',
  areaServed: 'United Kingdom',
};

export const NAV_LINKS = [
  { label: 'The craft', href: '#craft' },
  { label: 'Our work', href: '#creations' },
  { label: 'Process', href: '#process' },
  { label: 'Aftercare', href: '#aftercare' },
];

export const HERO = {
  eyebrow: 'Saunas, Steam, Wellness Spaces',
  heading: 'Nothing we build exists twice',
  body: 'Bespoke saunas, steam rooms, and wellness spaces, designed around your home, your space, and how you want to use it.',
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
  { icon: 'house' as const, label: 'Designed for the space' },
  { icon: 'flame' as const, label: 'Designed & built' },
  { icon: 'compass' as const, label: 'Technical experience' },
  { icon: 'pin' as const, label: 'Nationwide service' },
];

export const STORY = {
  eyebrow: 'Our story',
  heading: 'The idea behind Álom is simple: creating spaces that people genuinely want to use.',
  columnOne: [
    'Our background is in the design of swimming pools and wellness environments, where the technical side of a project is just as important as how it looks. That experience naturally led us into saunas, steam rooms and wellness spaces.',
  ],
  columnTwo: [
    'We approach them in much the same way — starting with the building, understanding how the space will be used, and designing the systems, materials and details around it.',
  ],
  pullLine: 'The finished room should feel simple. Getting it right isn’t.',
};

export const LONG_STORY = {
  eyebrow: 'The long story',
  heading: 'A sauna can look beautiful and still be badly designed.',
  columnOne: [
    'Ventilation, insulation, heater sizing, moisture, drainage, electrical requirements, materials and access all need to be considered before construction starts.',
    'That’s where our background matters.',
  ],
  columnTwo: [
    'We don’t see the sauna as an isolated product. We see it as another room within the building — one that happens to operate at a very different temperature and humidity.',
  ],
  pullLine: 'Good design considers all of it.',
};

export const CRAFT = {
  eyebrow: 'The craft',
  heading: 'Built specifically for the space.',
  body: [
    'Every project starts with a site visit and a conversation about what you want the space to do.',
    'We then develop the layout, materials, heating, lighting, ventilation and details around the building.',
    'Some projects are compact. Others become complete wellness environments.',
    'Either way, the principle is the same: design it properly before we build it.',
  ],
  image: '/images/craft-hands.webp',
  imageAlt: 'A joiner’s hands working a length of timber',
};

export const CREATIONS_INTRO = {
  eyebrow: 'Our work',
  heading: 'What we build',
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
    body: [
      'From compact indoor rooms to dedicated garden buildings, we design saunas around the space available and the way you want to use them.',
      'Electric or wood-fired heating, feature lighting, natural stone, glazing and detailed timberwork can all be brought together into one considered space.',
      'We take care of the design, technical requirements and installation.',
    ],
    closing: 'The important thing isn’t just making the room hot. It’s making the whole room work.',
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
    body: [
      'A steam room needs to be designed differently from a conventional bathroom. Waterproofing, insulation, ventilation, drainage, steam generation, lighting and finishes all need to work together.',
      'We design steam rooms from the inside out, considering the technical requirements alongside the architecture and finishes.',
      'From compact residential rooms to larger wellness suites, every element is designed around the space.',
    ],
    closing: 'Beautiful on the surface. Properly engineered underneath.',
    cta: 'Commission a steam room',
    imageSide: 'right',
    image: '/images/creation-steam.webp',
    imageAlt: 'Steam room with soft light diffused through vapour',
    enquiryLabel: 'Steam room',
  },
  {
    id: 'wellness',
    numeral: '03',
    sigil: 'ice',
    accent: 'var(--color-stone-blue)',
    background: 'var(--color-tint-ice)',
    borderColor: 'rgb(110 140 160 / 0.4)',
    heading: 'Wellness spaces',
    body: [
      'A wellness space is about more than any single piece of equipment.',
      'We design spaces that bring together elements such as saunas, steam rooms, cold-water immersion, showers, gyms and relaxation areas, creating a space that works as a whole rather than a collection of separate products.',
      'We can incorporate specialist equipment from trusted manufacturers, while taking care of the surrounding design, layout, finishes, services and installation.',
      'Whether it’s a dedicated room within a private home, a garden wellness space, a hotel, gym or larger commercial facility, we design the environment around how it will actually be used.',
    ],
    closing: 'The equipment is important. How everything works together is what makes the space.',
    cta: 'Commission a wellness space',
    imageSide: 'left',
    // Unsplash photo by Andreas Andreas Conrad (unsplash.com/@frontrowsociety_net),
    // free under the Unsplash licence. Placeholder until project photography exists.
    image: '/images/creation-wellness.webp',
    imageAlt: 'Timber-lined relaxation lounge with loungers and a stone floor',
    enquiryLabel: 'Wellness space',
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
  heading: 'From first conversation to commissioning.',
  steps: [
    {
      numeral: '01',
      accent: 'var(--color-copper)',
      name: 'Enquiry',
      body: 'Tell us what you’re thinking about. Send us a few details about the space, where you are, what you’d like to build and, if you have them, some photographs or drawings. We’ll come back to you, discuss the project and decide whether we’re the right fit.',
      closing: null,
    },
    {
      numeral: '02',
      accent: 'var(--color-terracotta)',
      name: 'Conversation',
      body: 'We visit the property before we develop the design. We’ll look at access, structure, services, orientation, privacy and the surrounding space, as well as listening to what you actually want from the project.',
      closing: 'The site tells us things a photograph can’t.',
    },
    {
      numeral: '03',
      accent: 'var(--color-stone-blue)',
      name: 'Design',
      body: 'We develop the layout, materials, finishes, heating, lighting and technical requirements together. You’ll see the design before construction begins, with drawings and material samples used to resolve the important details.',
      closing: 'Nothing goes to site until we know what we’re building.',
    },
    {
      numeral: '04',
      accent: 'var(--color-olive)',
      name: 'Build',
      body: 'Once the design is agreed, construction begins. We coordinate the installation, specialist trades and technical elements needed to complete the space. The project is tested and commissioned before handover, so you know how everything works before we leave.',
      closing: null,
    },
    {
      numeral: '05',
      accent: 'var(--color-copper-dark)',
      name: 'Commission & aftercare',
      // Drafted from the aftercare copy: the copy deck has no body for this step yet.
      body: 'Every system is tested and commissioned before handover, and we walk you through how it all works. After that, we offer ongoing servicing and aftercare for everything we install.',
      closing: null,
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
        'We work throughout the UK. We’re based in Yorkshire and travel for projects where the scope and location make sense. Every project starts with a site visit.',
    },
    {
      question: 'What kinds of property do you work on?',
      answer:
        'From private homes and garden buildings to hotels, gyms, spas and commercial wellness spaces. We work with homeowners, architects, designers and developers to create saunas, steam rooms and wellness environments for a wide range of properties. Every project starts with the same principle: understand the space, then design around it.',
    },
    {
      question: 'How long does a project take?',
      answer:
        'Every project is different. A straightforward sauna may take several weeks from agreed design to completion, while larger wellness spaces can take considerably longer. We’ll give you a realistic programme once we understand the scope and the work required at your property.',
    },
    {
      question: 'Do you handle groundwork, electrics and planning?',
      answer:
        'We can coordinate the specialist work required as part of the project, including groundworks, electrical connections and other building work. Where specialist contractors are required, we’ll coordinate them as part of the wider programme. Planning requirements are considered at the design stage and, where required, we can assist with the relevant applications and information.',
    },
    {
      question: 'Is there a minimum budget?',
      answer:
        'Our projects are individually designed and priced, but most bespoke installations begin from around [£XX,XXX]. If you already have a budget in mind, tell us. We’ll be straightforward about what can be achieved within it.',
    },
  ],
};

export const AFTERCARE = {
  eyebrow: 'Servicing & aftercare',
  heading: 'We don’t just build it and walk away.',
  columnOne: [
    'A sauna or wellness space is designed to be used, and like any other part of your home, the equipment needs looking after.',
    'We offer ongoing servicing and aftercare for the systems we install, from sauna heaters and controls to steam generators, ventilation and cold-water equipment.',
  ],
  columnTwo: [
    'We’ll also provide the information you need to look after the space properly, including operating guidance, maintenance requirements and recommended servicing intervals.',
  ],
  pullLine: 'If something needs attention, you can come back to us.',
};

/** Not shown on the page until real, permissioned quotes are in. */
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
  heading: 'Do you have a project in mind?',
  body: [
    'Tell us a little about the property, what you’re hoping to create and where you’re up to with the project.',
    'If you have drawings, photographs or inspiration, send them over too.',
    'We’ll take a look, come back to you and, if it looks like a good fit, arrange a conversation or site visit.',
  ],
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
