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
      /* Chronological: framing, fit-out, then the finished rooms. */
      {
        src: '/images/work/gallery-framing.jpg',
        width: 1800,
        height: 1350,
        alt: 'Timber stud framing and insulation boards going up for the suite',
        caption: 'Framing',
      },
      {
        src: '/images/work/case-steam-build.jpg',
        width: 934,
        height: 1168,
        alt: 'The mosaic-tiled steam room and bench before the glass went in',
        caption: 'Steam room, before the glass',
      },
      {
        src: '/images/work/case-sauna-fitout.jpg',
        width: 1260,
        height: 1575,
        alt: 'The timber sauna during fit-out, before the heater was installed',
        caption: 'Sauna fit-out',
      },
      {
        src: '/images/work/sauna.jpg',
        width: 810,
        height: 1013,
        alt: 'The timber sauna with backlit tiered benches and a black electric heater',
        caption: 'Sauna',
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
