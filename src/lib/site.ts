export const siteConfig = {
  name: "BorrowBazar",
  tagline: "Rent what you need. Earn from what you own.",
  description:
    "BorrowBazar is a peer-to-peer rental marketplace for Islamabad and Rawalpindi. Find everyday products for the time you need them, or list underused items and earn from them.",
  shortDescription:
    "A peer-to-peer rental marketplace for Islamabad and Rawalpindi. Prototype preview with sample listings.",
  url: process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ?? "http://localhost:3000",
  serviceArea: ["Islamabad", "Rawalpindi"] as const,
  serviceAreaLabel: "Islamabad & Rawalpindi",
  /**
   * Optional project contact address. Deliberately has no invented default —
   * we do not publish an email that does not exist.
   */
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() || null,
  prototypeNotice:
    "BorrowBazar is a Capstone-II prototype. Listings are sample data; payments, deposits, delivery and verification are not live.",
} as const;

export const mainNav = [
  { href: "/rentals", label: "Browse Rentals" },
  { href: "/how-it-works", label: "How It Works" },
  { href: "/pricing", label: "Pricing" },
  { href: "/list-your-item", label: "List Your Item" },
] as const;

export const footerNav = [
  {
    title: "Explore",
    links: [
      { href: "/rentals", label: "Browse rentals" },
      { href: "/post-request", label: "Post a request" },
      { href: "/how-it-works", label: "How it works" },
      { href: "/categories/basic-tools", label: "Basic Tools" },
      { href: "/categories/gathering-outdoor", label: "Gathering & Outdoor" },
    ],
  },
  {
    title: "For lenders",
    links: [
      { href: "/list-your-item", label: "List your item" },
      { href: "/pricing", label: "Pricing & commission" },
      { href: "/safety", label: "Trust & safety" },
      { href: "/faq", label: "FAQs" },
    ],
  },
  {
    title: "BorrowBazar",
    links: [
      { href: "/about", label: "About us" },
      { href: "/contact", label: "Contact" },
      { href: "/terms", label: "Terms of use" },
      { href: "/privacy", label: "Privacy policy" },
    ],
  },
] as const;
