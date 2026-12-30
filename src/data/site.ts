export const site = {
  name: "Rotary District 3820",
  description:
    "A digital home for Rotary District 3820, built to connect members, support clubs, and strengthen the people leading service forward.",
  /**
   * While true, a notice sits above every page, search engines are told not to
   * index the site, and forms do not send anything. Set to false at launch.
   */
  isPreview: true,
  email: "district3820@gmail.com",
  office: "123 Street, Batangas City, Batangas",
  rotaryYear: "2026–27",
};

export const external = {
  rotary: "https://www.rotary.org",
  join: "https://www.rotary.org/en/get-involved/join",
  endPolio: "https://www.endpolio.org",
  myRotary: "https://my.rotary.org",
  clubCentral: "https://rcc.rotary.org",
  learningCenter: "https://learn.rotary.org",
  brandCenter: "https://brandcenter.rotary.org",
};

/** Add a full URL to switch each icon on. */
export const socials: { name: "Facebook" | "Instagram" | "LinkedIn" | "YouTube"; url: string | null }[] = [
  { name: "Facebook", url: null },
  { name: "Instagram", url: null },
  { name: "LinkedIn", url: null },
  { name: "YouTube", url: null },
];

export const announcements = [
  { label: "Event", text: "District Conference registration is now open.", href: "/events#conference" },
  { label: "Training", text: "Upcoming district training session for club officers.", href: "/events#upcoming" },
  { label: "Grants", text: "Rotary Foundation grant applications are now being accepted.", href: "/service#grants" },
  { label: "Impact", text: "See the latest service stories from District 3820.", href: "/news" },
  { label: "Membership", text: "New member orientation resources are now available.", href: "/membership#guides" },
];

export type NavItem = { label: string; href: string; links: { label: string; href: string }[] };

export const nav: NavItem[] = [
  {
    label: "Our District",
    href: "/our-district",
    links: [
      { label: "District Governor", href: "/our-district#governor" },
      { label: "District Leadership", href: "/our-district#leadership" },
      { label: "Four Areas", href: "/our-district#areas" },
      { label: "District Goals", href: "/our-district#goals" },
      { label: "Contact the District", href: "/our-district#contact" },
    ],
  },
  {
    label: "Clubs",
    href: "/clubs",
    links: [
      { label: "Find a Club", href: "/clubs" },
      { label: "Club Directory", href: "/clubs#directory" },
      { label: "Club Map", href: "/clubs#map" },
      { label: "Rotaract Clubs", href: "/clubs?type=rotaract#directory" },
      { label: "Interact Clubs", href: "/clubs#youth" },
      { label: "Assistant Governors", href: "/our-district#areas" },
    ],
  },
  {
    label: "Service & Impact",
    href: "/service",
    links: [
      { label: "District Projects", href: "/service#projects" },
      { label: "Areas of Focus", href: "/service#focus" },
      { label: "Requests from Clubs", href: "/service#requests" },
      { label: "Grants", href: "/service#grants" },
      { label: "PolioPlus", href: "/service#polio" },
      { label: "Disaster Response", href: "/service#disaster" },
    ],
  },
  {
    label: "Events & Training",
    href: "/events",
    links: [
      { label: "District Conference", href: "/events#conference" },
      { label: "Upcoming Events", href: "/events#upcoming" },
      { label: "Monthly Themes", href: "/events#themes" },
      { label: "Youth Programs", href: "/events#youth" },
      { label: "Submit an Event", href: "/submit/event" },
    ],
  },
  {
    label: "Membership",
    href: "/membership",
    links: [
      { label: "Ways to Join", href: "/membership#ways" },
      { label: "How Joining Works", href: "/membership#joining" },
      { label: "Ask a Club to Contact You", href: "/membership#interest" },
      { label: "Common Questions", href: "/membership#questions" },
      { label: "Member Guides", href: "/membership#guides" },
    ],
  },
  {
    label: "Resources",
    href: "/resources",
    links: [
      { label: "Officer Toolkit", href: "/resources#toolkit" },
      { label: "Forms & Downloads", href: "/resources#downloads" },
      { label: "Brand Resources", href: "/resources#brand" },
      { label: "Rotary Links", href: "/resources#links" },
      { label: "Login Help", href: "/resources#login-help" },
    ],
  },
  {
    label: "News",
    href: "/news",
    links: [
      { label: "Latest News", href: "/news#latest" },
      { label: "Governor's Monthly Letter", href: "/news#letter" },
      { label: "District News by Email", href: "/news#newsletter" },
      { label: "Submit a Story", href: "/submit/story" },
    ],
  },
];

export const footerColumns = [
  {
    title: "Our District",
    links: [
      { label: "District Governor", href: "/our-district#governor" },
      { label: "District Leadership", href: "/our-district#leadership" },
      { label: "District Goals", href: "/our-district#goals" },
      { label: "Contact the District", href: "/our-district#contact" },
    ],
  },
  {
    title: "Clubs",
    links: [
      { label: "Find a Club", href: "/clubs" },
      { label: "Club Directory", href: "/clubs#directory" },
      { label: "Rotaract Clubs", href: "/clubs?type=rotaract#directory" },
      { label: "Interact Clubs", href: "/clubs#youth" },
      { label: "Assistant Governors", href: "/our-district#areas" },
    ],
  },
  {
    title: "Member Services",
    links: [
      { label: "Member Portal", href: "/member-login" },
      { label: "NFC Membership Cards", href: "/nfc-cards" },
      { label: "Member Guides", href: "/membership#guides" },
      { label: "Login Help", href: "/resources#login-help" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Forms & Downloads", href: "/resources#downloads" },
      { label: "District Calendar", href: "/events#upcoming" },
      { label: "District News", href: "/news" },
      { label: "Brand Resources", href: "/resources#brand" },
      { label: "Rotary International", href: external.rotary },
    ],
  },
];

/**
 * Clubs and members: undated Rotary Philippines microsite, yeaps.com/rotaryphilippinesdigitaltransformation/district3820
 * Rotaract: Rotaract Philippines, February 2022. Confirm all with the district before launch.
 */
export const stats = [
  { value: "129", label: ["Rotary", "Clubs"] },
  { value: "4,097", label: ["Rotary", "Members"] },
  { value: "115", label: ["Rotaract", "Clubs"] },
  { value: "4", label: ["District", "Areas"] },
];

export const programs = [
  { label: "Rotaract", href: "/clubs?type=rotaract#directory" },
  { label: "Interact", href: "/clubs#youth" },
  { label: "RYLA", href: "/events#youth" },
  { label: "Youth Exchange", href: "/events#youth" },
  { label: "End Polio Now", href: "/service#polio" },
  { label: "Rotary Foundation", href: "/service#grants" },
  { label: "District Grants", href: "/service#grants" },
  { label: "Global Grants", href: "/service#grants" },
];
