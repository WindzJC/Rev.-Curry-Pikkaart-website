const pending = (label: string) => `[${label}_NEEDED]`;

const routes = {
  home: "/",
  about: "/about",
  books: "/books",
  media: "/media",
  contact: "/contact",
} as const;

const author = {
  name: "Cherokee Paul McDonald",
  title: "Author of Blue Truth",
  location: "Florida",
  portraitSrc: "/author-photo.jpg",
  portraitAlt: "Portrait of Cherokee Paul McDonald",
  portraitLabel: "Cherokee Paul McDonald",
} as const;

const themes = ["Crime", "Truth", "Moral pressure", "Florida"] as const;

export const seo = {
  siteDescription: `The official author website for ${author.name}, author of Blue Truth.`,
  home: {
    title: "Home",
    description:
      "Explore Cherokee Paul McDonald, author of Blue Truth and other works shaped by crime, law enforcement, and lived experience in Florida.",
  },
  about: {
    title: `About ${author.name}`,
    description:
      "Learn about Cherokee Paul McDonald, author of Blue Truth, three novels, and articles published in the Fort Lauderdale Sun-Sentinel and other publications.",
  },
  books: {
    title: `Books by ${author.name}`,
    description:
      "Explore Blue Truth and other confirmed books by Cherokee Paul McDonald.",
  },
  media: {
    title: "Media",
    description:
      "Media, interviews, and article links for Cherokee Paul McDonald will be added after client approval.",
  },
  contact: {
    title: `Contact ${author.name}`,
    description:
      "Contact Cherokee Paul McDonald through a placeholder inquiry form for book, media, and rights-related messages.",
  },
} as const;

export const siteConfig = {
  name: author.name,
  title: author.title,
  description: seo.siteDescription,
  url: "https://placeholder.invalid",
  ogImage: pending("OG_IMAGE"),
  metadataTitleSuffix: "Author Website",
  applicationNameSuffix: "Author Site",
  keywords: [
    author.name,
    "Blue Truth",
    "crime memoir",
    "police memoir",
    "law enforcement nonfiction",
    "Florida author",
  ],
  navItems: [
    { label: "Home", href: routes.home },
    { label: "About", href: routes.about },
    { label: "Books", href: routes.books },
    { label: "Media", href: routes.media },
    { label: "Contact", href: routes.contact },
  ],
  footerLinks: [
    { label: "About", href: routes.about },
    { label: "Books", href: routes.books },
    { label: "Media", href: routes.media },
    { label: "Contact", href: routes.contact },
  ],
} as const;

export const headerContent = {
  eyebrow: author.name,
  title: author.title,
  ctaLabel: "Explore the Books",
} as const;

export const footerContent = {
  eyebrow: author.name,
  body: "Books, biography, and approved media updates for Cherokee Paul McDonald.",
} as const;

export const placeholderImageContent = {
  placeholderBadge: "Cover pending",
  portraitBadge: "Portrait pending",
  suppliedLabel: "Approved image pending",
  approvedLabel: "Approved artwork needed",
} as const;

export const bookEditions = [
  {
    title: "Blue Truth",
    coverSrc: "/book%20cover%20.png",
    coverAlt: "Book cover for Blue Truth by Cherokee Paul McDonald",
    isbn13: "978-1556112461",
    isbn10: "1556112467",
    publisher: "Dutton Books",
    published: "May 24, 1991",
    format: "Hardcover",
    pages: "212",
    topics: ["Memoir", "Law enforcement", "Crime"],
    links: [{ label: "Amazon", href: pending("AMAZON_BLUE_TRUTH_DUTTON_LINK") }],
  },
  {
    title: "Blue Truth",
    coverSrc: "/blue-truth-st-martins-cover.jpg",
    coverAlt: "Paperback cover for Blue Truth by Cherokee Paul McDonald",
    isbn13: "978-0312927738",
    isbn10: "0312927738",
    publisher: "St. Martin's Press",
    published: "1992",
    format: "Paperback",
    pages: "272",
    topics: ["Memoir", "Crime", "Police work"],
    links: [],
  },
  {
    title: "Blue Truth",
    coverSrc: "/blue-truth-iuniverse-cover.jpg",
    coverAlt: "iUniverse cover for Blue Truth by Cherokee Paul McDonald",
    isbn13: "978-1475930207",
    isbn10: "1475930208",
    publisher: "iUniverse",
    published: "August 9, 2012",
    format: "Paperback reissue",
    pages: "292",
    topics: ["Memoir", "Criminology", "Social science"],
    links: [
      { label: "Amazon reissue", href: pending("AMAZON_BLUE_TRUTH_REISSUE_LINK") },
      { label: "Barnes & Noble ebook", href: pending("BARNES_NOBLE_BLUE_TRUTH_EBOOK_LINK") },
    ],
  },
  {
    title: "Into the Green: A Reconnaissance by Fire",
    coverSrc: "/into-the-green-cover.jpg",
    coverAlt:
      "Book cover for Into the Green: A Reconnaissance by Fire by Cherokee Paul McDonald",
    isbn13: "978-0452282520",
    isbn10: "0452282527",
    publisher: "Plume",
    published: "July 1, 2001",
    format: "Paperback",
    pages: "272",
    topics: ["Memoir", "War", "Lived experience"],
    links: [],
  },
  {
    title: "The Patch",
    coverSrc: "/the-patch-cover.jpg",
    coverAlt: "Book cover for The Patch by Cherokee Paul McDonald",
    isbn13: "978-0552132459",
    isbn10: pending("ISBN_10"),
    publisher: pending("PUBLISHER"),
    published: "1986",
    format: pending("FORMAT"),
    pages: pending("PAGE_COUNT"),
    topics: ["Novel", "Crime", "Florida"],
    links: [],
  },
  {
    title: "Gulf Stream",
    coverSrc: "/gulf-stream-cover.jpg",
    coverAlt: "Book cover for Gulf Stream by Cherokee Paul McDonald",
    isbn13: pending("ISBN_13"),
    isbn10: pending("ISBN_10"),
    publisher: pending("PUBLISHER"),
    published: pending("PUBLISH_DATE"),
    format: pending("FORMAT"),
    pages: pending("PAGE_COUNT"),
    topics: ["Novel", "Florida", "Crime"],
    links: [],
  },
] as const;

export const featuredBook = {
  author: author.name,
  title: "Blue Truth",
  subtitle: "Memoir rooted in police, crime, and moral conflict",
  publisher: "Dutton Books; St. Martin's Press; iUniverse",
  publishDate: "Original hardcover: May 24, 1991",
  pageCount: "212, 272, or 292 pages by edition",
  isbn13: "978-1556112461; 978-0312927738; 978-1475930207",
  isbn10: "1556112467; 0312927738; 1475930208",
  topics: ["Police work", "Crime", "Moral pressure", "Florida"],
  coverSrc: "/book%20cover%20.png",
  coverAlt: "Book cover for Blue Truth by Cherokee Paul McDonald",
  coverPlaceholder: "/book%20cover%20.png",
  coverLabel: "Blue Truth",
  authorPortraitSrc: author.portraitSrc,
  authorPortraitAlt: author.portraitAlt,
  authorPortraitPlaceholder: author.portraitSrc,
  authorPortraitLabel: author.portraitLabel,
  retailerLinks: [
    { label: "Amazon", href: pending("AMAZON_BLUE_TRUTH_DUTTON_LINK") },
    { label: "Amazon reissue", href: pending("AMAZON_BLUE_TRUTH_REISSUE_LINK") },
    { label: "Barnes & Noble ebook", href: pending("BARNES_NOBLE_BLUE_TRUTH_EBOOK_LINK") },
  ],
} as const;

export const heroContent = {
  badge: author.title,
  eyebrow: themes.slice(0, 3).join(". ") + ".",
  title: author.name,
  body:
    "Cherokee Paul McDonald is the author of three novels and the memoir Blue Truth. His work draws from crime, law enforcement, and lived experience in Florida.",
  primaryCta: "Explore the books",
  secondaryCta: "Media updates",
  portraitLabel: featuredBook.authorPortraitLabel,
  portraitCaption: "Cherokee Paul McDonald.",
  portraitFrameLabel: "Author portrait",
  featuredTitleLabel: "Featured book",
  primaryTopicsLabel: "Primary themes",
} as const;

export const credibilityItems = [
  { label: "Featured Book", value: featuredBook.title },
  { label: "Author", value: "Three novels and a memoir" },
  { label: "Location", value: author.location },
  { label: "Published In", value: "Fort Lauderdale Sun-Sentinel and other publications" },
] as const;

export const featuredBookContent = {
  eyebrow: "Featured Book",
  title: featuredBook.title,
  body:
    "Blue Truth is Cherokee Paul McDonald's memoir, a direct work shaped by police work, crime, danger, and moral conflict.",
  publishedWorkLabel: "Featured Book",
  coverCaption: "Blue Truth cover.",
  scopeEyebrow: "About The Book",
  scopeTitle: "Pressure, danger, and complexity behind the badge",
  scopeBody:
    "Publisher and retailer records classify Blue Truth across nonfiction, biography, law enforcement, criminology, political science, and social science categories.",
} as const;

export const bookTrailerContent = {
  eyebrow: "Book Trailer",
  title: "Bring Blue Truth to the screen",
  body:
    "A cinematic trailer section for Blue Truth can introduce the book with atmosphere, stakes, and a clear path to approved video assets once supplied.",
  frameLabel: "Featured trailer",
  frameTitle: "Blue Truth",
  frameSubtitle: "Trailer pending approval",
  frameBody:
    "Use this space for an approved embedded trailer, teaser, or video poster when the final asset is available.",
  badge: "Video pending",
  primaryCta: "Trailer asset needed",
  secondaryCta: "Explore Blue Truth",
  videoSrc: pending("APPROVED_BLUE_TRUTH_TRAILER_VIDEO"),
  posterSrc: pending("APPROVED_BLUE_TRUTH_TRAILER_POSTER"),
} as const;

export const bookDetailsContent = {
  eyebrow: "Book Details",
  labels: {
    author: "Author",
    title: "Title",
    subtitle: "Description",
    publisher: "Publisher",
    publishDate: "Published",
    pageCount: "Pages",
    isbn13: "ISBN-13",
    isbn10: "ISBN-10",
  },
} as const;

export const bookEditionsContent = {
  eyebrow: "Books",
  title: "Confirmed works and editions",
  body:
    "Verified details are shown where available. Pending fields remain as placeholders until approved metadata, covers, and links are supplied.",
  formatLabel: "Format",
  publisherLabel: "Publisher",
  publishedLabel: "Published",
  pagesLabel: "Pages",
  isbn13Label: "ISBN-13",
  isbn10Label: "ISBN-10",
  topicsLabel: "Topics",
  linksLabel: "Retail links",
} as const;

export const audienceSectionContent = {
  eyebrow: "Readers",
  title: "For readers of crime memoirs and morally complex nonfiction",
  body:
    "The site positions Blue Truth as serious, grounded, and direct, with a focus on the human cost and complexity behind police work.",
  cards: [
    { title: "Crime Memoir Readers", body: "Firsthand accounts of crime, pressure, and personal reckoning." },
    { title: "Law Enforcement Nonfiction Readers", body: "Police work, law enforcement culture, and moral pressure." },
    { title: "Florida Crime Readers", body: "Serious crime writing connected to Florida and lived experience." },
    { title: "Book Clubs & Media", body: "A ready home for future approved interviews and discussion materials." },
  ],
} as const;

export const learningSectionContent = {
  eyebrow: "Themes",
  title: "Crime, truth, and pressure",
  body:
    "The content avoids sensational claims and keeps the emphasis on confirmed themes from the author intake.",
  items: [
    { title: "Police Work", body: "Connected to police and law enforcement themes without unconfirmed service-history claims." },
    { title: "Crime & Corruption", body: "Broad, confirmed thematic language around crime, corruption, and moral conflict." },
    { title: "Personal Reckoning", body: "A serious, grounded tone that leaves room for approved detail before publication." },
  ],
} as const;

export const topicGridContent = {
  description: "A confirmed or intake-supplied theme for Cherokee Paul McDonald's work.",
} as const;

export const aboutPreviewContent = {
  eyebrow: "About The Author",
  title: author.name,
  body:
    "Cherokee Paul McDonald is a novelist, memoirist, and journalist whose work draws from crime, law enforcement, and lived experience in Florida.",
  portraitLabel: featuredBook.authorPortraitLabel,
  portraitCaption: "Cherokee Paul McDonald.",
  scopeEyebrow: "Confirmed Profile",
  scopeTitle: "Author of Blue Truth and other confirmed works",
  scopeBody:
    "He is the author of three novels and the memoir Blue Truth. His articles have appeared in the Fort Lauderdale Sun-Sentinel, among other publications.",
  primaryCta: "Read about the author",
  secondaryCta: "Send an inquiry",
} as const;

export const homeMediaPreviewContent = {
  eyebrow: "Media",
  title: "Media links pending approval",
  body: "Interview, video, article, and social links will be added after approval.",
  buttonLabel: "View media",
} as const;

export const mediaCardContent = {
  eyebrow: "Pending Link",
  buttonLabel: "Open link",
} as const;

export const mediaLinks = [
  {
    title: "Approved interviews",
    href: pending("APPROVED_INTERVIEW_LINKS"),
    body: "Add approved interview URLs when available.",
  },
  {
    title: "Approved articles",
    href: pending("APPROVED_ARTICLE_LINKS"),
    body:
      "The author bio confirms articles in the Fort Lauderdale Sun-Sentinel; specific article URLs are still needed.",
  },
  {
    title: "Approved video links",
    href: pending("APPROVED_VIDEO_LINKS"),
    body: "Video links should be supplied by the client before publishing.",
  },
  {
    title: "Approved social links",
    href: pending("APPROVED_SOCIAL_LINKS"),
    body: "Social profiles should remain unpublished until approved.",
  },
] as const;

export const contactCtaContent = {
  eyebrow: "Contact",
  title: "Inquiries without public personal details",
  body:
    "Use the contact page for reader notes, media requests, and book-related messages. Direct phone and email details remain unpublished until approved.",
  primaryCta: "Contact",
  secondaryCta: "View media",
} as const;

export const aboutPageContent = {
  eyebrow: "About",
  title: `About ${author.name}`,
  body:
    "Cherokee Paul McDonald is the author of three novels and the memoir Blue Truth. His articles have appeared in the Fort Lauderdale Sun-Sentinel and other publications.",
  aside: "Public location: Florida. More specific personal details require approval.",
  portraitLabel: featuredBook.authorPortraitLabel,
  portraitCaption: "Cherokee Paul McDonald.",
  cardEyebrow: "Author Profile",
  cardTitle: "A novelist, memoirist, and journalist",
  cardBody:
    "His work draws from crime, law enforcement, and lived experience in Florida. The site avoids unconfirmed claims about service history, awards, tribal affiliation, or personal contact information.",
  primaryCta: "Review book details",
  secondaryCta: "Send an inquiry",
  focusEyebrow: "Confirmed Focus",
  focusTitle: "Crime, law enforcement, Florida, and moral pressure",
  focusBody:
    "These themes can be refined once approved biography, portrait, and media assets are supplied.",
} as const;

export const booksPageContent = {
  eyebrow: "Books",
  title: `Books by ${author.name}`,
  body:
    "Blue Truth is the featured work. Additional confirmed titles are included with placeholder metadata where approval or verification is still needed.",
  topicsEyebrow: "Primary Themes",
  topicsTitle: "Serious nonfiction and crime-centered work",
  topicsBody:
    "The book content is structured for easy replacement as approved covers, links, and publisher metadata become available.",
} as const;

export const mediaPageContent = {
  eyebrow: "Media",
  title: "Media & Updates",
  body: "Approved interviews, articles, videos, and social profiles can be added here when supplied.",
  aside: "No unapproved phone, email, social profile, interview, award, or press claim is published.",
  linksEyebrow: "Pending Sources",
  linksTitle: "Approved media links needed",
  linksBody: "These placeholders keep the page ready while avoiding unverified claims.",
  portraitLabel: featuredBook.authorPortraitLabel,
  portraitCaption: "Cherokee Paul McDonald.",
  coverLabel: featuredBook.coverLabel,
  coverCaption: "Blue Truth cover.",
  inquiriesEyebrow: "Media Inquiries",
  inquiriesTitle: "Use the contact page for approved inquiry routing",
  inquiriesBody:
    "A public contact endpoint is still needed. Until then, the form remains a placeholder and direct personal contact details remain unpublished.",
  inquiriesCta: "Open contact page",
} as const;

export const contactPageContent = {
  eyebrow: "Contact",
  title: "Get in touch",
  body:
    "Use the placeholder form for reader notes, book inquiries, media requests, and rights-related messages once a contact endpoint is approved.",
} as const;

export const contactFormContent = {
  panelEyebrow: "Contact",
  panelTitle: "Reader, media, and book-related inquiries",
  panelBody:
    "The public contact endpoint is still needed. Phone numbers, email addresses, and personal contact details are not published.",
  notes: [
    "Approved contact routing is needed before this form can send messages.",
    "Before publication, request the approved portrait, preferred Blue Truth cover edition, media links, social links, and any biography additions.",
  ],
  formAction: pending("CONTACT_FORM_ENDPOINT"),
  fields: {
    name: { label: "Full name", placeholder: "Full name" },
    email: { label: "Email address", placeholder: "Email address" },
    subject: { label: "Subject", placeholder: "Subject" },
    message: { label: "Message", placeholder: "Your message" },
  },
  submitLabel: "Endpoint Needed",
  secondaryCta: "View the books",
} as const;
