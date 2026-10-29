/**
 * Single source of truth for every word and image on the homepage.
 *
 * Everything here was taken from https://marcimetzger.com/ (homepage).
 * Nothing is invented. Items marked "VERIFY" are places where the original
 * page was ambiguous or could not be read by the tool used to inspect it.
 */

const IMG_CDN =
  "https://img1.wsimg.com/isteam/ip/067a4d42-19e8-46d9-9bed-578bf62dd44e";

const IMG_STOCK = "https://img1.wsimg.com/isteam/stock";

const ORIGIN = "https://marcimetzger.com";

export type Photo = { src: string; alt: string };

export const site = {
  // <title> and meta description are copied verbatim from the original <head>.
  // VERIFY: the description says "over two decades" and "Licensed Broker in
  // Seattle" while the page body says "nearly 3 decades". Owner should decide.
  title: "Marci Metzger Homes - Real Estate Agent, Real Estate, Realtor",
  description:
    "Marci Metzger Homes - Pahrump, NV - Over two decades in real estate. Licensed Broker in Seattle, now serving Southern Nevada as Pahrump's top real estate agent.",

  name: "Marci Metzger",
  brokerage: "The Ridge Realty Group",
  eyebrow: "MARCI METZGER – THE RIDGE REALTY GROUP",

  phone: { display: "(206) 919-6886", href: "tel:+12069196886" },

  // The original nav points at four pages. This redesign is homepage-only,
  // so the other three keep pointing at the live site.
  nav: [
    { label: "Home", href: "/", current: true },
    { label: "Listings", href: `${ORIGIN}/listings` },
    { label: "Let’s Move", href: `${ORIGIN}/lets-move` },
    { label: "About Us", href: `${ORIGIN}/about-us` },
  ],

  hero: {
    heading: ["Pahrump", "Realtor"] as const,
    callLabel: "Call now",
    secondaryLabel: "Search listings",
  },

  agent: {
    heading: "Marci Metzger",
    tagline: "Realtor for nearly 3 decades",
    aboutLabel: "About us",
    aboutHref: `${ORIGIN}/about-us`,
  },

  getItSold: {
    heading: "Get it sold",
    // Original images of this section, in page order. Their content could not be
    // inspected, so they are treated as decorative (alt="").  VERIFY.
    entries: [
      {
        title: "Top Residential Sales Last 5 Years",
        // Original sentence, split only so the two facts can be emphasised.
        leadParts: ["We helped ", "nearly 90 clients", " in 2021, and closed ", "28.5 million", " in sales!"] as readonly string[],
        body: "Our team works hard everyday to grow and learn, so that we may continue to excel in our market. Our clients deserve our best, & we want to make sure our best is better every year.",
        image: { src: `${IMG_STOCK}/12792/:/rs=w:365,h:365,cg:true,m/cr=w:365,h:365/qt=q:85`, alt: "" } as Photo,
      },
      {
        title: "Don’t Just List it…",
        body: "Get it SOLD! We exhaust every avenue to ensure our listings are at the fingertips of every possible buyer, getting you top dollar for your home.",
        image: { src: `${IMG_STOCK}/43920/:/rs=w:365,h:365,cg:true,m/cr=w:365,h:365/qt=q:85`, alt: "" } as Photo,
      },
      {
        title: "Guide to Buyers",
        body: "Nobody knows the market like we do. Enjoy having a pro at your service. Market analysis, upgrades lists, contractors on speed dial, & more!",
        image: { src: `${IMG_STOCK}/kayaJdA/:/rs=w:365,h:365,cg:true,m/cr=w:365,h:365/qt=q:85`, alt: "" } as Photo,
      },
    ],
  },

  // Search Listings (original = Go Daddy IDX form: Location, Type, Sort By, Bedrooms,
  // Baths, Min Price, Max Price, "Search Now"). The IDX widget itself cannot be
  // reproduced, so this is a native GET form that sends the visitor to the live
  // listings page with the chosen filters as query parameters.
  // VERIFY: the live page's real parameter names and option lists are unknown.
  // Do a search on marcimetzger.com/listings, copy the URL's query string, and
  // update `params` and `options` below to match.
  search: {
    heading: "Find Your Dream Home",
    formTitle: "Search Listings",
    submitLabel: "Search Now",
    actionHref: `${ORIGIN}/listings`,
    params: { location: "location", type: "type", sort: "sort", beds: "bedrooms", baths: "baths", min: "minPrice", max: "maxPrice" },
    options: {
      types: ["Single Family", "Condo / Townhome", "Multi-Family", "Land", "Commercial"],
      sorts: ["Newest", "Price: Low to High", "Price: High to Low"],
      counts: ["1+", "2+", "3+", "4+", "5+"],
    },
  },

  galleryHeading: "Photo Gallery",
  // The original slider's 7 property photos, in thumbnail-strip order, using the
  // exact URL forms the original page loads. Alt text is generic because the
  // photos could not be inspected; replace with real descriptions.  VERIFY.
  gallery: [
    "4460%20Roseworthy-52.jpg-SMALL.JPG/:/rs=w:984,h:655",
    "5570%20Ailanto-14.jpg-SMALL.JPG/:/cr=t:0%25,l:0.05%25,w:99.9%25,h:99.9%25/rs=w:984,h:655",
    "5570%20Ailanto-45.jpg-SMALL.JPG/:/rs=w:984,h:655",
    "5570%20Ailanto-50.jpg-SMALL.JPG/:/rs=w:984,h:655",
    "4787%20E%20Beacon%20Ridge-54.jpg-SMALL.JPG/:/rs=w:984,h:655",
    "4787%20E%20Beacon%20Ridge-53.jpg-SMALL.JPG/:/rs=w:984,h:656",
    "4787%20E%20Beacon%20Ridge-41.jpg-SMALL.JPG/:/rs=w:984,h:656",
  ].map((path, i): Photo => ({ src: `${IMG_CDN}/${path}`, alt: `Property photo ${i + 1} of 7` })),

  servicesHeading: "Our Services",
  // VERIFY: the original services carousel repeated its headings (carousel
  // clones). Heading-to-paragraph pairing, and which photo belongs to which
  // service (taken from page order), is the most consistent reading.
  services: [
    {
      image: { src: `${IMG_STOCK}/3395/:/cr=t:11.02%25,l:0%25,w:100%25,h:77.95%25/rs=w:600,h:300,cg:true/qt=q:85`, alt: "White wooden coffee table with a plant and books" } as Photo,
      title: "Real Estate Done Right",
      body: "Nervous about your property adventure? Don’t be. Whether you're getting ready to buy or sell your residence, looking at investment properties, or just curious about the markets, our team ensures you get the best experience possible!",
    },
    {
      image: { src: `${IMG_STOCK}/107927/:/rs=w:600,h:300,cg:true,m/cr=w:600,h:300/qt=q:85`, alt: "Modern house with a pool and mountains behind it" } as Photo,
      title: "Commercial & Residential",
      // Copied verbatim, including "put you hard-earned" (likely meant "your").
      body: "Large or small, condo or mansion, we can find it and get at the price that's right. Fixer-uppers? Luxury? We can help with all of it! We live, work, and play in this community. Happy to help you find where to put you hard-earned dollars.",
    },
    {
      image: { src: `${IMG_STOCK}/771/:/cr=t:5.36%25,l:1.76%25,w:96.47%25,h:89.29%25/rs=w:600,h:300,cg:true,m/qt=q:85`, alt: "Two people shaking hands over a laptop" } as Photo,
      title: "Rely on Expertise",
      body: "If you have questions about affordability, credit, and loan options, trust us to connect you with the right people to get the answers you need in a timely fashion. We make sure you feel confident and educated every step of the way.",
    },
  ],

  contact: {
    heading: "Call or Visit",
    business: "Marci Metzger - THE RIDGE REALTY GROUP",
    addressLines: ["3190 HW-160, Suite F", "Pahrump, Nevada 89048", "United States"],
    // Directions link is built from the address above (original link target unknown).
    directionsHref:
      "https://www.google.com/maps/search/?api=1&query=" +
      encodeURIComponent("3190 HW-160, Suite F, Pahrump, Nevada 89048, United States"),
    hoursTitle: "Office Hours",
    hours: "Open daily 8:00 am - 7:00 pm",
    hoursNote: "Appointments outside office hours available upon request. Just call!",
    // "Open daily 8:00 am - 7:00 pm" as numbers, so the page can show live Open/Closed status.
    // Pahrump, Nevada observes Pacific Time.
    schedule: { tz: "America/Los_Angeles", openMin: 8 * 60, closeMin: 19 * 60, openLabel: "8:00 am", closeLabel: "7:00 pm" },
    // Embedded Google map of the office address (loads lazily, no API key needed).
    mapSrc: "https://www.google.com/maps?output=embed&q=" + encodeURIComponent("3190 HW-160, Suite F, Pahrump, Nevada 89048"),
    mapTitle: "Map showing the office at 3190 HW-160, Suite F, Pahrump, Nevada",
    // VERIFY: the original has a "Send Message" form; its exact fields are unknown.
    form: { title: "Send Message", name: "Name", email: "Email", message: "Message", submit: "Send message" },
  },

  socials: [
    { label: "Facebook", icon: "facebook", href: "https://www.facebook.com/MarciHomes/" },
    { label: "Instagram", icon: "instagram", href: "https://www.instagram.com/marcimetzger_theridge/" },
    { label: "LinkedIn", icon: "linkedin", href: "https://www.linkedin.com/in/marci-metzger-30642496/" },
    { label: "Yelp", icon: "yelp", href: "https://www.yelp.com/biz/xr3yQN_m2SgO0R_7S6p62w" },
  ] as { label: string; icon: "facebook" | "instagram" | "linkedin" | "yelp"; href: string }[],

  // Small logos present on the original page (file names: Equal Housing Logo,
  // Realtor Pin, Chamber). Their exact placement/meaning could not be inspected. VERIFY.
  logos: [
    { src: `${IMG_CDN}/Equal%20Housing%20Logo.png/:/cr=t:0%25,l:0%25,w:100%25,h:100%25/rs=w:100,h:100,cg:true/qt=q:85`, alt: "Equal Housing Opportunity", w: 100, h: 100 },
    { src: `${IMG_CDN}/Realtor%20Pin.jpg/:/cr=t:0%25,l:0%25,w:100%25,h:100%25/rs=w:112,h:100,cg:true/qt=q:85`, alt: "REALTOR", w: 112, h: 100 },
    { src: `${IMG_CDN}/Chamber.jpg/:/rs=w:100,h:100,cg:true,m/cr=w:100,h:100/qt=q:85`, alt: "Chamber", w: 100, h: 100 },
  ],

  copyright: "Copyright © 2026 Marci METZGER - All Rights Reserved",

  // Only two images could be read from the original page. Both URLs come
  // straight from it: the portrait <img> and the og:image.
  images: {
    hero: {
      src: `${IMG_CDN}/mtn%20falls%20pond.jpg`,
      // Alt text derived from the file name; VERIFY against the real photo.
      alt: "Pond at Mtn Falls",
    } satisfies Photo,
    // The original "Search Listings" banner (a pool with loungers at sunset) could not be
    // read. Paste its { src, alt } here; until then the first gallery photo is used.  VERIFY.
    searchBanner: undefined as Photo | undefined,
    portrait: {
      src: `${IMG_CDN}/photo-5db79f9.jpg`,
      alt: "Marci Metzger",
    } satisfies Photo,
  },
};
