/**
 * PHOTOGRAPHY
 * ─────────────────────────────────────────────────────────────
 * All photos are from Unsplash (https://unsplash.com) under the
 * Unsplash License: free for commercial use, no permission needed,
 * attribution appreciated but not required. Unsplash+ (paid) and
 * sponsored images are NOT used.
 * https://unsplash.com/license
 *
 * To use your own photos instead: put the file in /public/images and
 * set `src` to e.g. "/images/my-photo.jpg" (credit/page can be removed).
 */

export type Photo = {
  src: string;
  alt: string;
  credit?: string;
  page?: string;
};

const u = (id: string) => `https://images.unsplash.com/photo-${id}`;

export const photos = {
  // Home hero
  heroDesk: {
    src: u("1487338875411-8880f74114a2"),
    alt: "A clean designer workspace with two monitors on a desk",
    credit: "Tran Mau Tri Tam",
    page: "https://unsplash.com/photos/h7v_38e3iGE",
  },
  heroWireframes: {
    src: u("1586717791821-3f44a563fa4c"),
    alt: "Website wireframe sketches on a tablet on a wooden desk",
    credit: "Alvaro Reyes",
    page: "https://unsplash.com/photos/KxVlKiqQObU",
  },

  // 01 Website Design & Development
  webPrimary: {
    src: u("1587355760421-b9de3226a046"),
    alt: "Designer planning website wireframes at a desk with a laptop",
    credit: "UX Indonesia",
    page: "https://unsplash.com/photos/pqzRfBhd9r0",
  },
  webSecondary: {
    src: u("1555066931-4365d14bab8c"),
    alt: "Laptop screen showing website code",
    credit: "Arnold Francisca",
    page: "https://unsplash.com/photos/f77Bh3inUpE",
  },

  // 02 SEO
  seoPrimary: {
    src: u("1551288049-bebda4e38f71"),
    alt: "Website performance analytics graphs on a laptop screen",
    credit: "Luke Chesser",
    page: "https://unsplash.com/photos/JKUTrJ4vK00",
  },
  seoSecondary: {
    src: u("1684835609103-57dc56e07433"),
    alt: "Sign with an arrow pointing to the word search",
    credit: "Sumaid pal Singh Bakshi",
    page: "https://unsplash.com/photos/C_ry4RM1_B4",
  },

  // 03 Google Business Profile
  gbpPrimary: {
    src: u("1768180316485-2c7306ab38ff"),
    alt: "A welcoming small business storefront with open signs and plants",
    credit: "Sara Kozak",
    page: "https://unsplash.com/photos/oQF86wU7UDc",
  },
  gbpSecondary: {
    src: u("1575663620136-5ebbfcc2c597"),
    alt: "An 'open' sign hanging in a shop window",
    credit: "Tim Mossholder",
    page: "https://unsplash.com/photos/sxb8StmTfaw",
  },

  // 04 AI Integration & Automation
  aiPrimary: {
    src: u("1677442135703-1787eea5ce01"),
    alt: "Circuit board illustration representing artificial intelligence",
    credit: "Steve A Johnson",
    page: "https://unsplash.com/photos/_0iV9LmPDn0",
  },
  aiSecondary: {
    src: u("1674027444485-cec3da58eef4"),
    alt: "Abstract network of connected points representing connected systems",
    credit: "Growtika",
    page: "https://unsplash.com/photos/nGoCBxiaRO0",
  },

  // 05 Stock Images & Video
  stockPrimary: {
    src: u("1757845524683-611470b2d7ce"),
    alt: "Professional camera, lenses and monitors set up for a shoot",
    credit: "Jakub Żerdzicki",
    page: "https://unsplash.com/photos/na8R4tWL73I",
  },
  stockSecondary: {
    src: u("1654723011680-0e037c2a4f18"),
    alt: "Camera on a tripod in a photography studio",
    credit: "Voyage Pro",
    page: "https://unsplash.com/photos/hRZhwtLEDfQ",
  },
  stockVideo: {
    src: u("1574717024653-61fd2cf4d44d"),
    alt: "Video editing timeline on a dark screen",
    credit: "Peter Stumpf",
    page: "https://unsplash.com/photos/yk9VXp4W5-Q",
  },

  // About
  aboutStory: {
    src: u("1454165804606-c3d57bc86b40"),
    alt: "Planning a business strategy with notes beside a laptop",
    credit: "Scott Graham",
    page: "https://unsplash.com/photos/5fNmWej4tAA",
  },
  aboutApproach: {
    src: u("1531403009284-440f080d1e12"),
    alt: "Planning a project with sticky notes on a board",
    credit: "Alvaro Reyes",
    page: "https://unsplash.com/photos/qWwpHwip31M",
  },

  // Portfolio (demonstration projects)
  pfServices: {
    src: u("1487523117656-d5d117ad47c5"),
    alt: "Two monitors on a wooden desk in a professional workspace",
    credit: "Tran Mau Tri Tam",
    page: "https://unsplash.com/photos/XyaFyD87o6E",
  },
  pfEcommerce: {
    src: u("1563013544-824ae1b704d3"),
    alt: "Shopping online with a laptop and a payment card",
    credit: "rupixen",
    page: "https://unsplash.com/photos/Q59HmzK38eQ",
  },
  pfSeo: {
    src: u("1526628953301-3e589a6a8b74"),
    alt: "Monitoring dashboard on a screen",
    credit: "Stephen Dawson",
    page: "https://unsplash.com/photos/qwtCeJ5cLYs",
  },
  pfAutomation: {
    src: u("1697577418970-95d99b5a55cf"),
    alt: "Close-up of a computer chip representing AI processing",
    credit: "Igor Omilaev",
    page: "https://unsplash.com/photos/eGGFZ5X2LnA",
  },
} satisfies Record<string, Photo>;

export type PhotoKey = keyof typeof photos;

export function photoCredits() {
  const seen = new Set<string>();
  return Object.values(photos).filter((p) => {
    if (!p.page || seen.has(p.page)) return false;
    seen.add(p.page);
    return true;
  });
}
