export type AreaId = "laguna-infanta" | "batangas-mindoro" | "quezon-marinduque" | "bicolandia";

export const areas: { id: AreaId; name: string; summary: string; fill: string; swatch: string }[] = [
  {
    id: "laguna-infanta",
    name: "Laguna & Infanta",
    summary: "Clubs across Laguna, and Infanta in northern Quezon.",
    fill: "fill-area-laguna",
    swatch: "bg-area-laguna",
  },
  {
    id: "batangas-mindoro",
    name: "Batangas & Occidental Mindoro",
    summary: "Clubs in Batangas and across the water in Occidental Mindoro.",
    fill: "fill-royal",
    swatch: "bg-royal",
  },
  {
    id: "quezon-marinduque",
    name: "Quezon & Marinduque",
    summary: "Clubs along the Quezon coast and on the island of Marinduque.",
    fill: "fill-gold",
    swatch: "bg-gold",
  },
  {
    id: "bicolandia",
    name: "Bicolandia",
    summary: "Clubs in the Bicol provinces, including Catanduanes and Masbate.",
    fill: "fill-navy",
    swatch: "bg-navy",
  },
];

export type Club = {
  slug: string;
  name: string;
  city: string;
  province: string;
  area: AreaId;
  /** Used only to sort by distance. City centre, not the meeting venue. */
  lat: number;
  lng: number;
  /** Position on the district map, in map units. */
  pin: [number, number];
  /** Leave null until the club confirms. The page shows "To be confirmed". */
  meeting: { day: string | null; time: string | null; venue: string | null };
  president: string | null;
  secretary: string | null;
};

const unconfirmed = {
  meeting: { day: null, time: null, venue: null },
  president: null,
  secretary: null,
};

const lipa = { city: "Lipa City", province: "Batangas", area: "batangas-mindoro" as const, lat: 13.9411, lng: 121.1622, pin: [188, 199] as [number, number] };
const sanPedro = { city: "San Pedro", province: "Laguna", area: "laguna-infanta" as const, lat: 14.3583, lng: 121.0583, pin: [170, 125] as [number, number] };

/** Sample of clubs. Replace with the full list from the district. */
export const clubs: Club[] = [
  { slug: "lipa-prime", name: "Rotary Club of Lipa Prime", ...lipa, ...unconfirmed },
  { slug: "metro-lipa", name: "Rotary Club of Metro Lipa", ...lipa, ...unconfirmed },
  { slug: "calamba-city", name: "Rotary Club of Calamba City", city: "Calamba City", province: "Laguna", area: "laguna-infanta", lat: 14.2117, lng: 121.1653, pin: [188, 151], ...unconfirmed },
  { slug: "cabuyao", name: "Rotary Club of Cabuyao", city: "Cabuyao", province: "Laguna", area: "laguna-infanta", lat: 14.2726, lng: 121.1262, pin: [181, 140], ...unconfirmed },
  { slug: "san-pedro", name: "Rotary Club of San Pedro", ...sanPedro, ...unconfirmed },
  { slug: "san-pedro-south", name: "Rotary Club of San Pedro South", ...sanPedro, ...unconfirmed },
];
