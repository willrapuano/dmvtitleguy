export interface BlogPost {
  slug: string;
  title: string;
  date: string;
  dateISO: string;
  /** Real source modification timestamp when the CMS provides one. */
  updatedAtISO?: string;
  excerpt: string;
  category: string;
  readTime: string;
  image: string;
  /** Alt text stored with the CMS image, when there is one. */
  imageAlt?: string;
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "types-of-property-surveys-dc-md-va",
    title: "Types of Property Surveys: A DMV Homebuyer and Closing Guide",
    date: "August 25, 2026",
    dateISO: "2026-08-25",
    // Deepened 2026-09-24 (#85); closing-cost links added 2026-12-17. Without this the
    // sitemap keeps the old date and Google never comes back for the new version.
    updatedAtISO: "2026-12-17T00:00:00.000Z",
    excerpt: "Compare boundary surveys, location drawings, ALTA/NSPS land title surveys, topographic surveys, and building plats—and learn which survey fits a DC, Maryland, or Virginia transaction.",
    category: "Education",
    readTime: "9 min read",
    image: "/blog/property-deeds-types-explained.jpg",
  },
  {
    slug: "title-insurance-cost-virginia-maryland",
    title: "Title Insurance Costs in Virginia and Maryland: What Buyers Actually Pay at Closing",
    date: "March 25, 2026",
    dateISO: "2026-03-25",
    excerpt: "How much does title insurance cost in Virginia, Maryland, and DC? Here's what buyers actually pay at closing, including owner's policies, lender's policies, rate formulas, and local title company considerations.",
    category: "Title Insurance",
    readTime: "7 min read",
    image: "/blog/how-much-does-title-insurance-cost.jpg",
  },
  {
    slug: "lenders-title-insurance-vs-owners-title-insurance",
    title: "Lender's vs Owner's Title Insurance: What's the Difference?",
    date: "March 17, 2026",
    dateISO: "2026-03-17",
    excerpt: "Lender's and owner's title insurance protect different parties in a real estate transaction. This guide explains how each policy works, what they cover, and why both matter when buying a home in DC, Maryland, or Virginia.",
    category: "Title Insurance",
    readTime: "6 min read",
    image: "/blog/lenders-title-insurance-vs-owners-title-insurance.jpg",
  },
  {
    slug: "what-is-a-title-settlement-fee",
    title: "What Is a Title Settlement Fee? A Complete Breakdown",
    date: "March 17, 2026",
    dateISO: "2026-03-17",
    excerpt: "Title settlement fees are one of the most common line items at closing — and one of the least understood. Here's what the fee covers, how it's calculated, and what DMV buyers and sellers should expect.",
    category: "Closing Costs",
    readTime: "5 min read",
    image: "/blog/what-is-a-title-settlement-fee.jpg",
  },
  {
    slug: "what-does-a-title-company-do",
    title: "What Does a Title Company Do? The Complete Guide",
    date: "March 17, 2026",
    dateISO: "2026-03-17",
    excerpt: "Title companies play a critical role in every real estate transaction — from conducting title searches to issuing insurance and coordinating closings. Here's exactly what a title company does and why it matters.",
    category: "Education",
    readTime: "7 min read",
    image: "/blog/what-does-a-title-company-do.jpg",
  },
  {
    slug: "standard-vs-enhanced-title-insurance",
    title: "Standard vs Enhanced Title Insurance: Which Policy Do You Need?",
    date: "March 17, 2026",
    dateISO: "2026-03-17",
    excerpt: "Standard and enhanced title insurance policies offer different levels of coverage. This guide compares the two, explains when enhanced coverage is worth it, and what DMV buyers should know before choosing a policy.",
    category: "Title Insurance",
    readTime: "6 min read",
    image: "/blog/standard-vs-enhanced-title-insurance.jpg",
  },
  {
    slug: "understanding-subject-to-transactions",
    title: "Understanding Subject-To Transactions: What Buyers and Sellers Should Know",
    date: "March 14, 2026",
    dateISO: "2026-03-14",
    excerpt: "Subject-to transactions are one of the most misunderstood deal structures in real estate. This guide explains how they work, the risks involved, and what both buyers and sellers should consider before entering a subject-to agreement.",
    category: "Education",
    readTime: "7 min read",
    image: "/blog/understanding-subject-to-transactions.jpg",
  },
  {
    slug: "using-zillow-traffic-data-to-close-more-deals",
    title: "Using Zillow Traffic Data to Close More Deals: A Strategic Guide for DMV Agents",
    date: "November 14, 2025",
    dateISO: "2025-11-14",
    excerpt: "Zillow doesn't just list homes — it generates massive data about buyer behavior in your market. Learn how smart DMV agents are using Zillow traffic data to identify hot neighborhoods and close more deals.",
    category: "Marketing",
    readTime: "6 min read",
    image: "/blog/using-zillow-traffic-data-to-close-more-deals.jpg",
  },
  {
    slug: "how-to-choose-right-title-company-dmv",
    title: "How to Choose the Right Title Company in the DMV",
    date: "November 12, 2025",
    dateISO: "2025-11-12",
    excerpt: "Not all title companies are the same. Here's what DC, Maryland, and Virginia real estate agents and buyers should look for when selecting a title and settlement company.",
    category: "Title Insurance",
    readTime: "5 min read",
    image: "/blog/how-to-choose-right-title-company-dmv.jpg",
  },
  {
    slug: "closing-costs-dmv-buyers-sellers",
    title: "Closing Costs in the DMV: What Buyers and Sellers Need to Know",
    date: "October 28, 2025",
    dateISO: "2025-10-28",
    excerpt: "Closing costs in DC, Maryland, and Virginia can vary significantly. This guide breaks down what buyers and sellers should expect to pay at the settlement table in the DMV.",
    category: "Closing Costs",
    readTime: "7 min read",
    image: "/blog/closing-costs-dmv-buyers-sellers.jpg",
  },
  {
    slug: "title-insurance-requirements-dc-md-va",
    title: "Title Insurance Requirements in DC, Maryland, and Virginia: A Comparison",
    date: "October 15, 2025",
    dateISO: "2025-10-15",
    excerpt: "Title insurance requirements differ across DC, Maryland, and Virginia. Here's a jurisdiction-by-jurisdiction comparison to help agents, lenders, and buyers understand their obligations.",
    category: "Title Insurance",
    readTime: "6 min read",
    image: "/blog/title-insurance-requirements-dc-md-va.jpg",
  },
  {
    slug: "title-companies-new-construction",
    title: "The Role of Title Companies in New Construction Transactions",
    date: "September 10, 2025",
    dateISO: "2025-09-10",
    excerpt: "New construction closings are more complex than resales. Learn how title companies protect buyers, builders, and lenders in new construction transactions across the DMV.",
    category: "New Construction",
    readTime: "5 min read",
    image: "/blog/title-companies-new-construction.jpg",
  },
  {
    slug: "title-insurance-real-estate-lenders-dmv",
    title: "Why Title Insurance Matters for Real Estate Lenders in the DMV",
    date: "August 14, 2025",
    dateISO: "2025-08-14",
    excerpt: "For mortgage lenders, title insurance isn't optional — it's essential protection. Here's why lender's title insurance matters and what DMV lenders should know about title requirements.",
    category: "Lenders",
    readTime: "5 min read",
    image: "/blog/title-insurance-real-estate-lenders-dmv.jpg",
  },
  {
    slug: "real-estate-marketing-strategies-dmv-agents",
    title: "Top 10 Real Estate Marketing Strategies for DMV Agents in 2025",
    date: "July 22, 2025",
    dateISO: "2025-07-22",
    excerpt: "The DMV real estate market is competitive. Here are ten proven marketing strategies that top-performing agents in DC, Maryland, and Virginia are using to generate leads and close more deals.",
    category: "Marketing",
    readTime: "8 min read",
    image: "/blog/real-estate-marketing-strategies-dmv-agents.jpg",
  },
  {
    slug: "first-time-homebuyer-guide-dmv",
    title: "First-Time Homebuyer Guide: What to Know in DC, Maryland & Virginia",
    date: "July 10, 2025",
    dateISO: "2025-07-10",
    excerpt: "Buying your first home in the DMV? From down payment assistance programs to understanding closing costs, this guide covers everything first-time buyers need to know.",
    category: "Education",
    readTime: "9 min read",
    image: "/blog/first-time-homebuyer-guide-dmv.jpg",
  },
  {
    slug: "video-marketing-real-estate-agents",
    title: "Video Marketing for Real Estate Agents: A Complete Guide",
    date: "June 28, 2025",
    dateISO: "2025-06-28",
    excerpt: "Video is the most powerful marketing tool for real estate agents. Learn how to create property walkthroughs, market updates, and personal brand content that actually generates leads.",
    category: "Marketing",
    readTime: "7 min read",
    image: "/blog/video-marketing-real-estate-agents.jpg",
  },
  {
    slug: "understanding-wire-fraud-real-estate",
    title: "Understanding Wire Fraud in Real Estate: How to Protect Yourself",
    date: "June 15, 2025",
    dateISO: "2025-06-15",
    excerpt: "Wire fraud is one of the biggest threats in real estate transactions. Learn the warning signs, prevention strategies, and what to do if you suspect fraudulent activity during a closing.",
    category: "Education",
    readTime: "6 min read",
    image: "/blog/understanding-wire-fraud-real-estate.jpg",
  },
  {
    slug: "nova-housing-market-update-2025",
    title: "Northern Virginia Housing Market Update: What's Happening in 2025",
    date: "June 1, 2025",
    dateISO: "2025-06-01",
    excerpt: "A data-driven look at the Northern Virginia housing market — median prices, inventory levels, days on market, and what agents and buyers should expect for the rest of 2025.",
    category: "Market Update",
    readTime: "6 min read",
    image: "/blog/nova-housing-market-update-2025.jpg",
  },
  {
    slug: "1031-exchange-guide-investors",
    title: "1031 Exchange Guide for DMV Real Estate Investors",
    date: "May 20, 2025",
    dateISO: "2025-05-20",
    excerpt: "Tax-deferred exchanges are a powerful tool for real estate investors. This guide covers the rules, timelines, qualified intermediaries, and common pitfalls of 1031 exchanges in the DMV.",
    category: "Investors",
    readTime: "8 min read",
    image: "/blog/1031-exchange-guide-investors.jpg",
  },
  {
    slug: "building-personal-brand-real-estate-agent",
    title: "Building Your Personal Brand as a Real Estate Agent",
    date: "May 5, 2025",
    dateISO: "2025-05-05",
    excerpt: "Your personal brand is your most valuable asset as an agent. Learn how top DMV agents are building recognizable, trusted brands that generate referrals and repeat business.",
    category: "Marketing",
    readTime: "6 min read",
    image: "/blog/building-personal-brand-real-estate-agent.jpg",
  },
  {
    slug: "social-media-strategies-realtors-2025",
    title: "Social Media Strategies for Realtors in 2025",
    date: "April 10, 2025",
    dateISO: "2025-04-10",
    excerpt: "From Instagram Reels to LinkedIn thought leadership, discover the social media strategies that are working for real estate professionals in 2025. Includes content ideas and posting schedules.",
    category: "Marketing",
    readTime: "7 min read",
    image: "/blog/social-media-strategies-realtors-2025.jpg",
  },
  {
    slug: "commercial-real-estate-title-insurance",
    title: "Commercial Real Estate Title Insurance: What You Need to Know",
    date: "March 28, 2025",
    dateISO: "2025-03-28",
    excerpt: "Commercial transactions have unique title insurance requirements. Learn about enhanced coverage options, due diligence considerations, and why commercial title insurance is non-negotiable.",
    category: "Title Insurance",
    readTime: "6 min read",
    image: "/blog/commercial-real-estate-title-insurance.jpg",
  },
  {
    slug: "ce-continuing-education-real-estate-agents",
    title: "The Value of Continuing Education for Real Estate Agents",
    date: "March 1, 2025",
    dateISO: "2025-03-01",
    excerpt: "CE classes are more than just a license requirement — they're an opportunity to level up your skills and network with top professionals. Here's how to make the most of your continuing education.",
    category: "Education",
    readTime: "5 min read",
    image: "/blog/ce-continuing-education-real-estate-agents.jpg",
  },
  {
    slug: "real-estate-investing-strategies-dmv",
    title: "Real Estate Investing Strategies for the DMV Market",
    date: "February 1, 2025",
    dateISO: "2025-02-01",
    excerpt: "The DMV real estate market offers unique opportunities for investors. From fix-and-flip to BRRRR to long-term rentals, explore the strategies that work best in the DC, Maryland, and Virginia market.",
    category: "Investors",
    readTime: "8 min read",
    image: "/blog/real-estate-investing-strategies-dmv.jpg",
  },
  {
    slug: "digital-closings-future-title-industry",
    title: "Digital Closings: The Future of the Title Industry",
    date: "January 18, 2025",
    dateISO: "2025-01-18",
    excerpt: "E-signatures, remote online notarization, and fully digital closings are transforming the title industry. Learn how Pruitt Title is embracing technology to make closings faster and more convenient.",
    category: "Technology",
    readTime: "5 min read",
    image: "/blog/digital-closings-future-title-industry.jpg",
  },
  {
    slug: "ai-tools-real-estate-professionals",
    title: "AI Tools Every Real Estate Professional Should Know About",
    date: "January 5, 2025",
    dateISO: "2025-01-05",
    excerpt: "Artificial intelligence is changing how real estate professionals work. From lead generation to content creation to market analysis, these AI tools can help you work smarter and close more deals.",
    category: "Technology",
    readTime: "7 min read",
    image: "/blog/ai-tools-real-estate-professionals.jpg",
  },
  {
    slug: "property-deeds-types-explained",
    title: "Types of Property Deeds Explained: General Warranty, Special Warranty & More",
    date: "December 20, 2024",
    dateISO: "2024-12-20",
    excerpt: "Not all deeds are created equal. Understanding the differences between general warranty, special warranty, quitclaim, and bargain and sale deeds is essential for any real estate professional.",
    category: "Education",
    readTime: "6 min read",
    image: "/blog/property-deeds-types-explained.jpg",
  },
  {
    slug: "working-with-builders-title-perspective",
    title: "Working with Home Builders: A Title Company's Perspective",
    date: "December 5, 2024",
    dateISO: "2024-12-05",
    excerpt: "New construction transactions have unique title requirements from lot acquisition through final sale. Here's what builders and their teams need to know about working with a title company.",
    category: "New Construction",
    readTime: "5 min read",
    image: "/blog/working-with-builders-title-perspective.jpg",
  },
  {
    slug: "direct-mail-marketing-real-estate",
    title: "Direct Mail Marketing for Real Estate: Is It Still Worth It?",
    date: "November 20, 2024",
    dateISO: "2024-11-20",
    excerpt: "In a digital world, direct mail still delivers. Learn how DMV agents are using targeted mail campaigns — including AI-powered tools like thanks.io — to generate quality leads.",
    category: "Marketing",
    readTime: "5 min read",
    image: "/blog/direct-mail-marketing-real-estate.jpg",
  },
  {
    slug: "networking-tips-real-estate-professionals",
    title: "Networking Tips for Real Estate Professionals in the DMV",
    date: "October 20, 2024",
    dateISO: "2024-10-20",
    excerpt: "Relationships drive the real estate business. Here are practical networking tips for agents and lenders in the DMV — from industry events to golf outings to building genuine connections.",
    category: "Education",
    readTime: "5 min read",
    image: "/blog/networking-tips-real-estate-professionals.jpg",
  },
];

const TODAY_ISO = new Date().toISOString().slice(0, 10);

export function isBlogPostPublished(
  post: Pick<BlogPost, "dateISO">,
  todayISO = TODAY_ISO,
): boolean {
  return post.dateISO <= todayISO;
}

export function blogPostModifiedDateISO(
  post: Pick<BlogPost, "dateISO" | "updatedAtISO">,
): string {
  const publishedAt = Date.parse(post.dateISO);
  const updatedAt = post.updatedAtISO ? Date.parse(post.updatedAtISO) : Number.NaN;

  return Number.isFinite(updatedAt) && updatedAt >= publishedAt
    ? post.updatedAtISO!
    : post.dateISO;
}

export const PUBLISHED_BLOG_POSTS: BlogPost[] = BLOG_POSTS
  .filter((post) => isBlogPostPublished(post))
  .sort((a, b) => b.dateISO.localeCompare(a.dateISO));

export function getBlogPost(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((p) => p.slug === slug);
}

export function getPublishedBlogPost(slug: string): BlogPost | undefined {
  return PUBLISHED_BLOG_POSTS.find((p) => p.slug === slug);
}
