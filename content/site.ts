const pending = (label: string) => `[${label}_NEEDED]`;

const routes = {
  home: "/",
  about: "/about",
  books: "/books",
  media: "/media",
  contact: "/contact",
} as const;

const author = {
  name: "Rev. Curry Pikkaart",
  title: "Author of When the Going Gets Tough...",
  role: "Author / Christian Minister",
  location: "Byron Center, Michigan",
  website: "https://www.pastorcurry.com",
  portraitSrc: "/rev-curry-pikkaart.jpg",
  portraitAlt: "Portrait of Rev. Curry Pikkaart",
  portraitLabel: "Rev. Curry Pikkaart",
} as const;

const themes = [
  "Faith",
  "Hard seasons",
  "Joseph's story",
  "Stumbling blocks into stepping stones",
] as const;

export const seo = {
  siteDescription: `The official author website for ${author.name}, author of When the Going Gets Tough...`,
  home: {
    title: "Home",
    description:
      "Explore Rev. Curry Pikkaart, author of When the Going Gets Tough..., a Scripture-centered book about faith, hardship, Joseph's story, and turning stumbling blocks into stepping stones.",
  },
  about: {
    title: `About ${author.name}`,
    description:
      "Learn about Rev. Curry Pikkaart, author and Christian minister whose work draws from decades of ministry, biblical study, and pastoral care.",
  },
  books: {
    title: `Books by ${author.name}`,
    description:
      "Explore When the Going Gets Tough..., a faith-centered book helping readers find biblical perspective through difficult seasons.",
  },
  media: {
    title: "Media",
    description:
      "Watch interviews, read reflections, and find approved media updates for Rev. Curry Pikkaart and When the Going Gets Tough...",
  },
  contact: {
    title: `Contact ${author.name}`,
    description:
      "Contact Rev. Curry Pikkaart for book, ministry, media, and speaking-related inquiries.",
  },
} as const;

export const siteConfig = {
  name: author.name,
  title: author.title,
  description: seo.siteDescription,
  url: author.website,
  ogImage: "/frankfurt-pr-rev-curry-pikkaart.png",
  metadataTitleSuffix: "Author Website",
  applicationNameSuffix: "Author Site",
  keywords: [
    author.name,
    "When the Going Gets Tough",
    "Christian author",
    "Christian minister",
    "Joseph story Genesis",
    "faith through hardship",
    "stumbling blocks into stepping stones",
    "biblical encouragement",
    "Christian devotional book",
  ],
  navItems: [
    { label: "Book", href: "/#book" },
    { label: "Author", href: "/#author" },
    { label: "Reviews", href: "/#reviews" },
    { label: "Media", href: "/#media" },
    { label: "Get the Book", href: "/#buy" },
  ],
  footerLinks: [
    { label: "Book", href: "/#book" },
    { label: "Author", href: "/#author" },
    { label: "Reviews", href: "/#reviews" },
    { label: "Media", href: "/#media" },
    { label: "Get the Book", href: "/#buy" },
  ],
} as const;

export const headerContent = {
  eyebrow: author.name,
  title: author.title,
  ctaLabel: "Get the Book",
} as const;

export const footerContent = {
  eyebrow: author.name,
  body:
    "Author / Christian Minister. Official website: https://www.pastorcurry.com",
  blessing:
    "May the Lord look on you with favor and give you peace.",
} as const;

export const placeholderImageContent = {
  placeholderBadge: "Cover pending",
  portraitBadge: "Portrait pending",
  suppliedLabel: "Approved image pending",
  approvedLabel: "Approved artwork needed",
} as const;

export const bookEditions = [
  {
    title: "When the Going Gets Tough...",
    coverSrc: "/when-the-going-gets-tough-cover.png",
    coverAlt: "Book cover for When the Going Gets Tough... by Rev. Curry Pikkaart",
    isbn13: pending("ISBN_13"),
    isbn10: pending("ISBN_10"),
    publisher: pending("PUBLISHER"),
    published: pending("PUBLISH_DATE"),
    format: "Hardcover / Softcover / Ebook",
    pages: pending("PAGE_COUNT"),
    topics: ["Faith", "Joseph's story", "Hardship", "Christian living"],
    links: [
      { label: "Amazon", href: pending("AMAZON_LINK") },
      { label: "Christianbook", href: pending("CHRISTIANBOOK_LINK") },
      { label: "Barnes & Noble", href: pending("BARNES_NOBLE_LINK") },
      { label: "PastorCurry.com", href: "https://www.pastorcurry.com" },
    ],
  },
] as const;

export const featuredBook = {
  author: author.name,
  title: "When the Going Gets Tough...",
  subtitle: "Turn Your Stumbling Blocks Into Stepping Stones",
  publisher: pending("PUBLISHER"),
  publishDate: pending("PUBLISH_DATE"),
  pageCount: pending("PAGE_COUNT"),
  isbn13: pending("ISBN_13"),
  isbn10: pending("ISBN_10"),
  topics: [
    "Joseph's story",
    "Faith through hardship",
    "Forgiveness",
    "Character building",
  ],
  coverSrc: "/when-the-going-gets-tough-cover.png",
  coverAlt: "Book cover for When the Going Gets Tough... by Rev. Curry Pikkaart",
  coverPlaceholder: "/when-the-going-gets-tough-cover.png",
  coverLabel: "When the Going Gets Tough...",
  authorPortraitSrc: author.portraitSrc,
  authorPortraitAlt: author.portraitAlt,
  authorPortraitPlaceholder: author.portraitSrc,
  authorPortraitLabel: author.portraitLabel,
  retailerLinks: [
    { label: "Amazon", href: pending("AMAZON_LINK") },
    { label: "Christianbook", href: pending("CHRISTIANBOOK_LINK") },
    { label: "Barnes & Noble", href: pending("BARNES_NOBLE_LINK") },
    { label: "PastorCurry.com", href: "https://www.pastorcurry.com" },
  ],
} as const;

export const heroContent = {
  badge: author.role,
  eyebrow: themes.slice(0, 3).join(". ") + ".",
  title: "When the Going Gets Tough, God Is Still at Work.",
  body:
    "A Scripture-centered book by Rev. Curry Pikkaart helping readers see how God can turn life's stumbling blocks into stepping stones.",
  primaryCta: "Get the Book",
  secondaryCta: "Watch Interview",
  trustLine:
    "Drawn from Joseph's story in Genesis and over 40 years of ministry.",
  portraitLabel: featuredBook.authorPortraitLabel,
  portraitCaption: "Rev. Curry Pikkaart.",
  portraitFrameLabel: "Author portrait",
  featuredTitleLabel: "Featured book",
  primaryTopicsLabel: "Primary themes",
} as const;

export const credibilityItems = [
  { label: "Featured Book", value: featuredBook.title },
  { label: "Author", value: "Christian minister and author" },
  { label: "Ministry", value: "40+ years of teaching and pastoral care" },
  { label: "Focus", value: "Joseph's story and faith through hard seasons" },
] as const;

export const featuredBookContent = {
  eyebrow: "Featured Book",
  title: featuredBook.title,
  body:
    "When the Going Gets Tough... draws from Joseph's journey in Genesis to help readers understand hardship, waiting, betrayal, disappointment, and unanswered questions through the lens of faith.",
  publishedWorkLabel: "Featured Book",
  coverCaption: "When the Going Gets Tough... cover.",
  scopeEyebrow: "About The Book",
  scopeTitle: "A book for the seasons that don't make sense yet",
  scopeBody:
    "Rather than offering easy answers, Rev. Curry Pikkaart offers biblical perspective, heartfelt reflection, and encouragement for those who need strength to keep going.",
} as const;

export const bookTrailerContent = {
  eyebrow: "Book Video",
  title: "A steady word for hard seasons",
  body:
    "A video section can feature the approved book trailer, audio campaign, or interview clip when final assets are supplied.",
  frameLabel: "Featured video",
  frameTitle: "When the Going Gets Tough...",
  frameSubtitle: "Video pending approval",
  frameBody:
    "Use this space for an approved embedded trailer, interview clip, or video poster when the final asset is available.",
  badge: "Video pending",
  primaryCta: "Video asset needed",
  secondaryCta: "Explore the book",
  videoSrc: pending("APPROVED_BOOK_VIDEO"),
  posterSrc: "/when-the-going-gets-tough-poster.png",
} as const;

export const bookDetailsContent = {
  eyebrow: "Book Details",
  labels: {
    author: "Author",
    title: "Title",
    subtitle: "Subtitle",
    publisher: "Publisher",
    publishDate: "Published",
    pageCount: "Pages",
    isbn13: "ISBN-13",
    isbn10: "ISBN-10",
  },
} as const;

export const bookEditionsContent = {
  eyebrow: "Book",
  title: "Available editions and purchase links",
  body:
    "Retail links and edition metadata should be verified before launch. Pending fields remain as placeholders until approved information is supplied.",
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
  title: "For Christians walking through hard seasons",
  body:
    "The site positions When the Going Gets Tough... as a Scripture-centered resource for readers who need perspective, endurance, and hope.",
  cards: [
    {
      title: "Readers Facing Setbacks",
      body:
        "Encouragement for seasons of disappointment, delay, loss, and uncertainty.",
    },
    {
      title: "Bible Study Readers",
      body:
        "A Joseph-centered reflection on how God works through hardship and formation.",
    },
    {
      title: "Church Groups",
      body:
        "A practical resource for discussion, devotional reading, and small-group reflection.",
    },
    {
      title: "Pastoral Encouragement",
      body:
        "A steady message for people learning to trust God when life does not move in straight lines.",
    },
  ],
} as const;

export const learningSectionContent = {
  eyebrow: "Themes",
  title: "The pit is rarely the end of the story",
  body:
    "The content keeps the emphasis on biblical perspective, lived pastoral wisdom, and the hope that God can form purpose in hidden seasons.",
  items: [
    {
      title: "From Pit to Purpose",
      body:
        "Joseph's story shows that painful beginnings do not cancel God's work.",
    },
    {
      title: "Faith Through Delay",
      body:
        "What feels like delay may become formation when viewed through faith.",
    },
    {
      title: "Forgiveness & Reconciliation",
      body:
        "The book explores betrayal, guilt, forgiveness, and the difficult work of restored relationships.",
    },
  ],
} as const;

export const topicGridContent = {
  description:
    "A confirmed theme from When the Going Gets Tough... and Rev. Curry Pikkaart's ministry message.",
} as const;

export const aboutPreviewContent = {
  eyebrow: "About The Author",
  title: author.name,
  body:
    "Rev. Curry Pikkaart is an author and Christian minister whose teaching draws from decades of ministry, biblical study, and walking alongside people through life's difficult seasons.",
  portraitLabel: featuredBook.authorPortraitLabel,
  portraitCaption: "Rev. Curry Pikkaart.",
  scopeEyebrow: "Author Profile",
  scopeTitle: "A steady pastoral voice for difficult seasons",
  scopeBody:
    "His work on Joseph's story reflects more than forty years of preaching, teaching, study, and pastoral care.",
  primaryCta: "Read about the author",
  secondaryCta: "Send an inquiry",
} as const;

export const homeMediaPreviewContent = {
  eyebrow: "Media",
  title: "Watch Rev. Curry discuss the book",
  body:
    "Hear Rev. Curry share why Joseph's story continues to speak to people walking through difficult seasons.",
  buttonLabel: "View media",
} as const;

export const mediaCardContent = {
  eyebrow: "Media Link",
  buttonLabel: "Open link",
} as const;

export const mediaLinks = [
  {
    title: "Lori Moore Show Interview",
    href:
      "https://wwmt.com/features/lori-moore-show/102016-rev-curry-pikkarrt-author-of-when-the-going-gets-tough",
    body:
      "Rev. Curry discusses When the Going Gets Tough... and why Joseph's story continues to help readers understand hard seasons.",
  },
  {
    title: "Approved book trailer",
    href: pending("APPROVED_BOOK_TRAILER_LINK"),
    body:
      "Add the approved book trailer or video ad URL when available.",
  },
  {
    title: "Stop Praying for an Easier Life?",
    href: "#",
    body:
      "Hard seasons do not mean God has left. Often, they are where faith grows the most. The pit may feel like a detour, but it can become the place where God forms endurance, humility, compassion, and deeper trust.",
  },
  {
    title: "Approved articles",
    href: pending("APPROVED_ARTICLE_LINKS"),
    body:
      "Add additional approved reflection or article URLs when available.",
  },
  {
    title: "Approved social links",
    href: pending("APPROVED_SOCIAL_LINKS"),
    body:
      "Social profiles should remain unpublished until approved.",
  },
] as const;

export const contactCtaContent = {
  eyebrow: "Contact",
  title: "Book, ministry, and media inquiries",
  body:
    "Use the contact page for reader notes, media requests, speaking inquiries, and book-related messages. Direct personal contact details remain unpublished until approved.",
  primaryCta: "Contact",
  secondaryCta: "View media",
} as const;

export const aboutPageContent = {
  eyebrow: "About",
  title: `About ${author.name}`,
  body:
    "Rev. Curry Pikkaart is an author and Christian minister whose teaching draws from decades of ministry, biblical study, and walking alongside people through life's difficult seasons.",
  aside:
    "Public location: Byron Center, Michigan. Personal address and phone details should remain unpublished unless explicitly approved.",
  portraitLabel: featuredBook.authorPortraitLabel,
  portraitCaption: "Rev. Curry Pikkaart.",
  cardEyebrow: "Author Profile",
  cardTitle: "Author, Christian minister, and pastoral teacher",
  cardBody:
    "His work on Joseph's story reflects more than forty years of preaching, teaching, study, and pastoral care. His message is steady and simple: the pit is rarely the end of the story.",
  primaryCta: "Review book details",
  secondaryCta: "Send an inquiry",
  focusEyebrow: "Confirmed Focus",
  focusTitle: "Joseph's story, hardship, faith, and formation",
  focusBody:
    "His teaching helps readers see that God can use difficult seasons to form endurance, humility, compassion, forgiveness, and deeper trust.",
} as const;

export const booksPageContent = {
  eyebrow: "Book",
  title: `Books by ${author.name}`,
  body:
    "When the Going Gets Tough... is the featured work, offering biblical perspective and pastoral encouragement for readers walking through difficult seasons.",
  topicsEyebrow: "Primary Themes",
  topicsTitle: "Stumbling blocks into stepping stones",
  topicsBody:
    "The book content is structured for easy replacement as approved covers, retailer links, and publisher metadata become available.",
} as const;

export const mediaPageContent = {
  eyebrow: "Media",
  title: "Media & Updates",
  body:
    "Approved interviews, articles, videos, and social profiles for Rev. Curry Pikkaart can be added here when supplied.",
  aside:
    "No unapproved phone, email, address, social profile, interview, or press claim should be published.",
  linksEyebrow: "Media Sources",
  linksTitle: "Interview and approved media links",
  linksBody:
    "The Lori Moore Show interview is included. Additional media links should remain pending until approved.",
  portraitLabel: featuredBook.authorPortraitLabel,
  portraitCaption: "Rev. Curry Pikkaart.",
  coverLabel: featuredBook.coverLabel,
  coverCaption: "When the Going Gets Tough... cover.",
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
    "Use the placeholder form for reader notes, ministry inquiries, media requests, speaking opportunities, and book-related messages once a contact endpoint is approved.",
} as const;

export const contactFormContent = {
  panelEyebrow: "Contact",
  panelTitle: "Reader, ministry, and book-related inquiries",
  panelBody:
    "The public contact endpoint is still needed. Personal phone numbers, email addresses, and home address details are not published in this draft.",
  notes: [
    "Approved contact routing is needed before this form can send messages.",
    "Before publication, request the approved portrait, final book cover, retailer links, ISBN, publisher, page count, social links, and any biography additions.",
  ],
  formAction: pending("CONTACT_FORM_ENDPOINT"),
  fields: {
    name: { label: "Full name", placeholder: "Full name" },
    email: { label: "Email address", placeholder: "Email address" },
    subject: { label: "Subject", placeholder: "Subject" },
    message: { label: "Message", placeholder: "Your message" },
  },
  submitLabel: "Endpoint Needed",
  secondaryCta: "View the book",
} as const;
