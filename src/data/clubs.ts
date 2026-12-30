import { clubList } from "./club-list";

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
    name: "Batangas & Oriental Mindoro",
    summary: "Clubs in Batangas and across the water in Oriental Mindoro.",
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

export type ClubType = "Rotary" | "Rotaract";

export type Club = {
  slug: string;
  type: ClubType;
  shortName: string;
  town: string | null;
  province: string | null;
  area: AreaId | null;
  /** Town centre, used only to sort by distance and place the map dot. */
  lat?: number;
  lng?: number;
  pin?: number[];
  /** Latest year a public source shows the club. Null when the source has no date. */
  seen: number | null;
  source?: { label: string; url: string };
  /** The club's own website. Adds a link in the directory and on the club page. */
  website?: string;
  chartered?: string;
  clubId?: string;
  /** Slug of the sponsoring Rotary club. */
  sponsor?: string;
  note?: string;
  meeting?: { day: string; time: string; venue: string };
  president?: string;
  secretary?: string;
};

export const clubs = clubList;

export const clubName = (club: Club) => `${club.type} Club of ${club.shortName}`;

export const clubPlace = (club: Club) => [club.town, club.province].filter(Boolean).join(", ") || "Town to be confirmed";

/** Clubs without a source from 2024 or later still need to be confirmed as active. */
export const isRecent = (club: Club) => (club.seen ?? 0) >= 2024;
