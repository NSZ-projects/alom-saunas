export interface ProjectPhoto {
  src: string;
  alt: string;
  caption?: string;
}

/** Gallery photos keep their own shape, so they carry their pixel size. */
export interface GalleryPhoto extends ProjectPhoto {
  width: number;
  height: number;
}

export interface Project {
  /** Opens the project modal at /#project-<slug>. */
  slug: string;
  /** The type of space, e.g. "Garden sauna" or "Basement steam room". Projects have no names. */
  title: string;
  /** Optional: leave empty to hide the location · year line. */
  location: string;
  year: string;
  /** One line for the homepage card. */
  summary: string;
  body: string[];
  cover: ProjectPhoto;
  gallery: GalleryPhoto[];
}

/* Newest first; the homepage shows them in this order. */
export const PROJECTS: Project[] = [
  {
    slug: 'wellness-suite',
    title: 'Private wellness suite',
    location: '',
    year: '',
    summary: 'A timber sauna, steam room and shower, designed and built as one room.',
    body: [
      'A timber sauna, a mosaic-tiled steam room and a shower, brought together in one private suite. We designed it and built it from the stud framing up.',
    ],
    cover: {
      src: '/images/work/case-suite.jpg',
      alt: 'The finished suite: steam room, mosaic shower and glass-fronted timber sauna side by side',
    },
    gallery: [
      /* Chronological, by capture date: framing, fit-out, then the finished rooms. */
      {
        src: '/images/work/gallery-framing.jpg',
        width: 1800,
        height: 1350,
        alt: 'Timber stud framing and insulation boards going up for the suite',
        caption: 'Framing',
      },
      {
        src: '/images/work/gallery-insulation.jpg',
        width: 1400,
        height: 1753,
        alt: 'The sauna walls and ceiling lined with foil-faced insulation, with the first timber battens fixed',
        caption: 'Insulation',
      },
      {
        src: '/images/work/gallery-steam-base.jpg',
        width: 1400,
        height: 1494,
        alt: 'The steam room formed in waterproof board, with built-in benches and floor tiles being levelled',
        caption: 'Steam room base',
      },
      {
        src: '/images/work/gallery-lining.jpg',
        width: 1400,
        height: 1480,
        alt: 'The sauna walls and ceiling lined with vertical timber boards',
        caption: 'Timber lining',
      },
      {
        src: '/images/work/gallery-benches.jpg',
        width: 1400,
        height: 1617,
        alt: 'Tiered timber benches and backrests fitted in the sauna, before the lighting',
        caption: 'Benches',
      },
      {
        src: '/images/work/craft-mosaic.jpg',
        width: 1440,
        height: 1800,
        alt: 'Mosaic tiles being set by hand on the curved shower wall',
        caption: 'Mosaic, set by hand',
      },
      {
        src: '/images/work/gallery-sauna.jpg',
        width: 1400,
        height: 1945,
        alt: 'The finished timber sauna with lit tiered benches and a black electric heater',
        caption: 'Sauna',
      },
      {
        src: '/images/work/gallery-steam-tiled.jpg',
        width: 1400,
        height: 1710,
        alt: 'The mosaic-tiled steam room and bench before the glass door went in',
        caption: 'Steam room, before the door',
      },
      {
        src: '/images/work/gallery-shower.jpg',
        width: 1400,
        height: 1749,
        alt: 'Curved mosaic shower with a ceiling rain head and brass fittings',
        caption: 'Shower',
      },
      {
        src: '/images/work/steam.jpg',
        width: 1150,
        height: 1437,
        alt: 'Mosaic-tiled steam room with an L-shaped bench, brass fittings and a frameless glass door',
        caption: 'Steam room',
      },
      {
        src: '/images/work/gallery-lounge.jpg',
        width: 1800,
        height: 1350,
        alt: 'The lounge and sauna seen through the glass wall, with a dining table, chairs and a basin',
        caption: 'Lounge and sauna',
      },
    ],
  },
];

export const getProject = (slug: string) => PROJECTS.find((project) => project.slug === slug);
