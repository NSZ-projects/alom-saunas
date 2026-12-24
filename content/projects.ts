export interface ProjectPhoto {
  src: string;
  alt: string;
  caption?: string;
}

/** Gallery photos keep their own shape, so they carry their pixel size. */
export interface GalleryPhoto extends ProjectPhoto {
  /** One plain sentence under the photo, saying what it shows. */
  description: string;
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
      /* Three of our own photos side by side: steam room, sauna and shower. */
      src: '/images/work/cover-suite.jpg',
      alt: 'The finished steam room, timber sauna and mosaic shower, side by side',
    },
    gallery: [
      /* The build in order, by capture date, in 10 photos at most: bare room, framing, fit-out, tiling, finished rooms. */
      {
        src: '/images/work/gallery-bare-room.jpg',
        width: 1400,
        height: 1120,
        alt: 'The empty room at the start, with the walls and ceiling opened up to the insulation and joists',
        caption: 'The room at the start',
        description: 'The walls and ceiling opened up, before anything was built.',
      },
      {
        src: '/images/work/gallery-framing.jpg',
        width: 1800,
        height: 1350,
        alt: 'Timber stud framing and insulation boards going up for the suite',
        caption: 'Framing',
        description: 'Timber framing marks out the steam room, shower and sauna.',
      },
      {
        src: '/images/work/gallery-insulation.jpg',
        width: 1400,
        height: 1753,
        alt: 'The sauna walls and ceiling lined with foil-faced insulation, with the first timber battens fixed',
        caption: 'Insulation',
        description:
          'Foil-faced insulation lines the sauna walls and ceiling, ready for the timber battens.',
      },
      {
        src: '/images/work/gallery-steam-base.jpg',
        width: 1400,
        height: 1494,
        alt: 'The steam room formed in waterproof board, with built-in benches and floor tiles being levelled',
        caption: 'Steam room base',
        description:
          'Waterproof boards and built-in benches, with the floor tiles being levelled around the drain.',
      },
      {
        src: '/images/work/gallery-lining.jpg',
        width: 1400,
        height: 1480,
        alt: 'The sauna walls and ceiling lined with vertical timber boards',
        caption: 'Timber lining',
        description: 'Timber boards fitted to the sauna walls and ceiling.',
      },
      {
        src: '/images/work/gallery-tiling.jpg',
        width: 1440,
        height: 1800,
        alt: 'The curved shower wall half tiled, with a sheet of mosaic being pressed into fresh adhesive',
        caption: 'Tiling',
        description: 'The shower wall half done, with the mosaic set by hand around the curve.',
      },
      {
        src: '/images/work/gallery-whole-room.jpg',
        width: 1800,
        height: 900,
        alt: 'The whole wellness room during the build, with a skylight, covered mirrors and floor protection down',
        caption: 'The whole room, mid-build',
        description:
          'The full space around the sauna, with the mirrors covered and the floor protected.',
      },
      {
        src: '/images/work/gallery-sauna.jpg',
        width: 1400,
        height: 1945,
        alt: 'The finished timber sauna with lit tiered benches and a black electric heater',
        caption: 'Sauna',
        description: 'Lit benches and an electric heater behind a glass front.',
      },
      {
        src: '/images/work/steam.jpg',
        width: 1150,
        height: 1437,
        alt: 'Mosaic-tiled steam room with an L-shaped bench, brass fittings and a frameless glass door',
        caption: 'Steam room',
        description: 'The finished steam room, with an L-shaped bench and a frameless glass door.',
      },
      {
        src: '/images/work/case-suite.jpg',
        width: 1274,
        height: 956,
        alt: 'The finished suite: steam room, mosaic shower and glass-fronted timber sauna side by side',
        caption: 'The finished suite',
        description: 'Steam room, shower and sauna, side by side behind glass.',
      },
    ],
  },
];

export const getProject = (slug: string) => PROJECTS.find((project) => project.slug === slug);
