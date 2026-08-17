export interface NavLink {
  label: string;
  href?: string;
  subLinks?: NavLink[];
}

export const navigationLinks: NavLink[] = [
  {
    label: "About Us",

    subLinks: [
      { label: "History", href: "/about/history" },
      { label: "Mission", href: "/about/mission" },
      { label: "Leadership", href: "/about/leadership" },
      { label: "Contact Us", href: "/contact" },
      { label: "Heritage", href: "/about/heritage" },
      { label: "Spirit", href: "/about/spirit" },
    ],
  },
  {
    label: "Where We Serve",
    href: "/where-we-serve",
  },
  {
    label: "Apostolates",

    subLinks: [
      { label: "Education", href: "/apostolates/education" },
      { label: "Mission Development", href: "/apostolates/development" },
      { label: "Medical", href: "/apostolates/medical" },
      { label: "Social Services", href: "/apostolates/social-services" },
      {
        label: "Missionary Apostolate",
        href: "/apostolates/missionary-apostolate",
      },
      { label: "Pastoral Ministry", href: "/apostolates/pastoral-ministry" },
    ],
  },
  {
    label: "Events",
    href: "/events",
  },
  {
    label: "Vocations",

    subLinks: [
      { label: "Pre-novices", href: "/vocations/pre-novices" },
      { label: "Novices", href: "/vocations/novices" },
    ],
  },
  {
    label: "Photo Gallery",
    href: "/photo-gallery",
  },
  {
    label: "More",

    subLinks: [
      {
        label: "Daily Readings",
        href: "/daily-readings",
      },
      {
        label: "Your Help",
        href: "/your-help",
      },
      {
        label: "Generalate HHCJ",
        href: "https://hhcj.org",
      },
    ],
  },
];
