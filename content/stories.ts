export interface Story {
  slug: string;
  title: string;
  /** Short subtitle / dek shown on cards. */
  subtitle: string;
  /** Long-form 1-paragraph teaser shown on the homepage. */
  teaser: string;
  /** Long-form body for the feature article only (3 paragraphs typical). */
  body?: string[];
  author: string;
  illustrator: string;
  /** ISO date string (YYYY-MM-DD). */
  publishedAt: string;
  /** "Vol. I, No. 1" style. */
  edition: string;
  episode: number;
  /** Filename pattern in /public/comics/<slug>/. */
  pageCount: number;
  /** Marks the front-page lead. Exactly one story should be true. */
  isFeature?: boolean;
  /** "Coming soon" stories show in the layout but link to a placeholder. */
  status: "published" | "coming-soon";
  /** Caption shown under the front-page panel illustration. */
  panelCaption?: string;
  /** Card kicker, e.g. "The Particular Wonders Department". */
  kicker?: string;
  /** Newspaper-section bracket, e.g. "Number Three". */
  numberLabel?: string;
}

export const STORIES: Story[] = [
  {
    slug: "cephus-haimel",
    title: "Cephus Haimel's Mind Reading Computer",
    subtitle:
      "Shefflington Science Building's most peculiar experiment yet — a humble dog reads circles round the faculty.",
    teaser:
      "On a damp Tuesday last, Professor Cephus Haimel of the Shefflington Science Building threw open the doors of his fourth-floor laboratory and admitted, for the first time, a single curious witness — and one obliging dog — to the operation of an apparatus he calls, with no great modesty, the Cogitatron.",
    body: [
      "It was on a damp Tuesday last that Professor Cephus Haimel, late of the Shefflington Science Building, threw open the doors of his fourth-floor laboratory and admitted, for the first time, a single curious witness — and one obliging spaniel — to the operation of an instrument he calls, with no great modesty, the Cogitatron.",
      "The apparatus, a cabinet of brass dials and humming valves no taller than a writing-desk, is reported by the Professor to translate the unspoken thoughts of any creature placed before its receiving aerial into ordinary plain English, printed upon a ribbon of telegraph tape at the rate of nineteen words a minute. Whether by Providence or by clever wiring, the first sentence so produced was attributed to a small terrier named Rufus.",
      "Faculty reaction has, predictably, ranged from the enthusiastic to the apoplectic. The Department of Mathematics has demanded an inquiry; the Department of Letters has demanded an interview with the dog. We have obliged both, and report the findings within.",
    ],
    author: "Wm. P. Hargrove",
    illustrator: "R. T. Polk",
    publishedAt: "2026-05-05",
    edition: "Vol. I — No. 1",
    episode: 1,
    pageCount: 4,
    isFeature: true,
    status: "published",
    panelCaption:
      "FIG. I. — Prof. Cephus Haimel, of Shefflington, demonstrates his apparatus to an interested terrier.",
    kicker: "The Particular Wonders Department · Story of the Week",
  },
  {
    slug: "lamp-lighter",
    title: "The Lamp-Lighter's Curious Confession",
    subtitle:
      "Mr. Aldous Greaves spies a brass dirigible — and a smaller mystery aboard.",
    teaser:
      "Our serial returns this week to the rooftops, where a man with a long pole and a longer memory swears he saw, between the third and fourth chimney of Hadlow Row, something that could not possibly have been there.",
    author: "M. Ó Cathasaigh",
    illustrator: "R. T. Polk",
    publishedAt: "2026-05-05",
    edition: "Vol. I — No. 1",
    episode: 1,
    pageCount: 0,
    status: "coming-soon",
    panelCaption: "A NIGHT VISITOR ABOVE BARNHAM-ON-LEA",
  },
  {
    slug: "mrs-pennington",
    title: "Madame Pennington's Improbable Tea",
    subtitle: "A pot of Darjeeling, a doubting vicar, and one very unexpected guest.",
    teaser:
      "No one in the parish would believe what Mrs. Pennington has been keeping in her second-best teacup since Lent. We have, with some difficulty, persuaded her to allow our illustrator a closer look.",
    author: "Edith Whyte",
    illustrator: "R. T. Polk",
    publishedAt: "2026-05-05",
    edition: "Vol. I — No. 1",
    episode: 1,
    pageCount: 0,
    status: "coming-soon",
    panelCaption: "TEA AT MRS. PENNINGTON'S, AS USUAL",
  },
  {
    slug: "mr-quibble",
    title: "Mr. Quibble Goes a-Wheeling",
    subtitle: "In which a clerk attempts the County Loop on a borrowed velocipede.",
    teaser:
      "There were, by the postmaster's reckoning, seventeen good reasons not to let Mr. Quibble take the Hadley road that morning. He was not informed of any of them.",
    author: "A. Tinsley-Booth",
    illustrator: "R. T. Polk",
    publishedAt: "2026-05-05",
    edition: "Vol. I — No. 1",
    episode: 1,
    pageCount: 0,
    status: "coming-soon",
    panelCaption: "A WAGER, A WHEEL, AND A WAGER LOST",
    numberLabel: "Number Three",
  },
  {
    slug: "reordered-library",
    title: "The Library that Reordered Itself",
    subtitle: "A municipal mystery, told in fourteen overdue volumes.",
    teaser:
      "Patrons of the Wadhurst Free Library have lately complained that the books have, of their own accord, swapped shelves overnight. The librarian denies all involvement, but smiles too readily.",
    author: "H. R. Strood",
    illustrator: "R. T. Polk",
    publishedAt: "2026-05-05",
    edition: "Vol. I — No. 1",
    episode: 1,
    pageCount: 0,
    status: "coming-soon",
    panelCaption: "VOLUME XIV: NOT WHERE IT WAS LAST WEEK",
    numberLabel: "Number Four",
  },
  {
    slug: "pier-end-angler",
    title: "The Pier-End Angler's Reward",
    subtitle: "A patient man, a tin of bait, and an oversight in scale.",
    teaser:
      "Mr. Sallow had been fishing the same pier for thirty-one summers without incident. The thirty-second summer is, by all accounts, going somewhat differently.",
    author: "J. Sallow (post.)",
    illustrator: "R. T. Polk",
    publishedAt: "2026-05-05",
    edition: "Vol. I — No. 1",
    episode: 1,
    pageCount: 0,
    status: "coming-soon",
    panelCaption: "A LITTLE BIGGER THAN ANTICIPATED",
    numberLabel: "Number Five",
  },
];

export function getStory(slug: string): Story | undefined {
  return STORIES.find((s) => s.slug === slug);
}

export function getFeatureStory(): Story {
  const feature = STORIES.find((s) => s.isFeature);
  if (!feature) {
    throw new Error("No feature story configured. Set isFeature: true on one story.");
  }
  return feature;
}

export function getSidebarStories(): Story[] {
  return STORIES.filter((s) => !s.isFeature).slice(0, 2);
}

export function getThreeUpStories(): Story[] {
  return STORIES.filter((s) => !s.isFeature).slice(2, 5);
}

export function getPublishedStories(): Story[] {
  return STORIES.filter((s) => s.status === "published");
}

export function comicPagePath(slug: string, page: number): string {
  const padded = String(page).padStart(2, "0");
  return `/comics/${slug}/page-${padded}.jpg`;
}
