"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState, type FormEvent } from "react";
import { areas, clubs, type AreaId, type Club } from "@/data/clubs";
import { MAP_HEIGHT, MAP_WIDTH, provinces } from "@/data/map";
import { FilterTabs } from "./filter-tabs";
import { ArrowLink, ItemTitle, buttonClass } from "./ui";

const ALL = "All areas";

function distance(a: { lat: number; lng: number }, b: Club) {
  const x = (b.lng - a.lng) * Math.cos((((a.lat + b.lat) / 2) * Math.PI) / 180);
  return Math.hypot(x, b.lat - a.lat) * 111;
}

export function ClubSearch() {
  const router = useRouter();
  const params = useSearchParams();
  const [message, setMessage] = useState("");

  function search(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const q = String(new FormData(event.currentTarget).get("q") ?? "").trim();
    setMessage("");
    router.push(q ? `/clubs?q=${encodeURIComponent(q)}#directory` : "/clubs#directory");
  }

  function locate() {
    if (!navigator.geolocation) return setMessage("Your browser can't share a location. Search by city instead.");
    setMessage("Finding your location");
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        setMessage("");
        // Kept in this tab only, never added to the address or sent anywhere.
        sessionStorage.setItem("near", JSON.stringify({ lat: coords.latitude, lng: coords.longitude }));
        router.push("/clubs?near=1#directory");
      },
      () => setMessage("We couldn't get your location. Search by city instead."),
      { timeout: 10000 },
    );
  }

  return (
    <form onSubmit={search} role="search" className="flex w-full flex-wrap items-center gap-2.5">
      <label htmlFor="club-search" className="sr-only">
        City, province or club name
      </label>
      <input
        key={params.get("q") ?? ""}
        id="club-search"
        name="q"
        type="search"
        defaultValue={params.get("q") ?? ""}
        placeholder="City, province or club name"
        className="squircle min-h-12 w-full rounded-xl border border-black bg-white px-4 text-base text-black placeholder:text-slate md:w-105"
      />
      <button type="submit" className={buttonClass()}>
        Search clubs
      </button>
      <button type="button" onClick={locate} className={buttonClass("secondary")}>
        Use my location
      </button>
      <p role="status" className="w-full text-sm empty:hidden">
        {message}
      </p>
    </form>
  );
}

function readNear() {
  try {
    return JSON.parse(sessionStorage.getItem("near") ?? "null") as { lat: number; lng: number } | null;
  } catch {
    return null;
  }
}

export function ClubFinder() {
  const router = useRouter();
  const params = useSearchParams();
  const area = areas.find((a) => a.id === params.get("area"));
  const q = params.get("q")?.toLowerCase() ?? "";
  const [picked, setPicked] = useState(clubs[0].slug);

  const setArea = (id: AreaId | null) => router.replace(id ? `/clubs?area=${id}` : "/clubs", { scroll: false });

  const near = params.get("near") && typeof window !== "undefined" ? readNear() : null;
  const results = clubs.filter((club) => {
    const areaName = areas.find((a) => a.id === club.area)!.name;
    return (!area || club.area === area.id) && (!q || `${club.name} ${club.city} ${club.province} ${areaName}`.toLowerCase().includes(q));
  });
  if (near) results.sort((a, b) => distance(near, a) - distance(near, b));
  const selected = results.find((club) => club.slug === picked) ?? results[0];

  return (
    <>
      <FilterTabs
        label="Filter clubs by area"
        options={[ALL, ...areas.map((a) => a.name)]}
        value={area?.name ?? ALL}
        onChange={(name) => setArea(areas.find((a) => a.name === name)?.id ?? null)}
      />

      <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_1.8fr] lg:gap-14">
        <div className="lg:order-last" id="map">
          <div className="relative lg:sticky lg:top-28">
            <svg viewBox={`0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`} role="img" aria-label="Map of the provinces in District 3820, colored by area. Use the area filter above for the same choices." className="h-auto w-full overflow-visible">
              {provinces.map((p) => {
                const own = areas.find((a) => a.id === p.area);
                return (
                  <path
                    key={p.name}
                    d={p.d}
                    onClick={own ? () => setArea(area?.id === own.id ? null : own.id) : undefined}
                    className={`stroke-white transition-opacity duration-200 ${own ? `${own.fill} cursor-pointer hover:opacity-80` : "fill-mist"} ${own && area && area.id !== own.id ? "opacity-25" : ""}`}
                  >
                    <title>{own ? `${p.name}, ${own.name}` : `${p.name}, outside the district`}</title>
                  </path>
                );
              })}
            </svg>
            {selected && (
              <div
                className="pointer-events-none absolute"
                style={{ left: `${(selected.pin[0] / MAP_WIDTH) * 100}%`, top: `${(selected.pin[1] / MAP_HEIGHT) * 100}%` }}
              >
                <span className="absolute size-4 -translate-1/2 rounded-full border-4 border-gold bg-white shadow" />
                <span className="squircle absolute bottom-3 left-3 rounded-xl bg-white px-3 py-2 whitespace-nowrap shadow-lg shadow-navy/20">
                  <span className="block font-sans text-sm font-semibold text-royal">{selected.name.replace("Rotary Club of ", "")}</span>
                  <span className="block text-sm">{selected.city}</span>
                </span>
              </div>
            )}
            <ul className="mt-6 flex flex-wrap gap-x-7 gap-y-3 text-sm">
              {areas.map((a) => (
                <li key={a.id} className="flex items-center gap-2">
                  <span className={`size-3 rounded-sm ${a.swatch}`} />
                  {a.name}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div id="directory">
          <p role="status" className="pb-2 text-sm text-slate">
            {results.length} {results.length === 1 ? "club" : "clubs"}
            {q && ` matching “${params.get("q")}”`}
            {near && ", nearest first"}
          </p>
          {results.length === 0 ? (
            <div className="space-y-4 border-t border-hairline py-6">
              <p>No clubs listed here yet. The directory is a sample until the district shares its full list.</p>
              <Link href="/clubs" scroll={false} className={buttonClass("secondary")}>
                Show all clubs
              </Link>
            </div>
          ) : (
            <ul>
              {results.map((club) => {
                const open = club.slug === selected?.slug;
                return (
                  <li key={club.slug} className="border-b border-hairline">
                    <button type="button" aria-expanded={open} onClick={() => setPicked(club.slug)} className="flex w-full flex-col items-start gap-1.5 py-5 text-left">
                      <ItemTitle as="p">{club.name}</ItemTitle>
                      <span>
                        {club.city}, {club.province}
                      </span>
                    </button>
                    {open && (
                      <div className="flex flex-col gap-3 pb-5">
                        <p className="text-sm text-slate">{club.meeting.day ? `Meets ${club.meeting.day}, ${club.meeting.time}` : "Meeting details to be confirmed by the club."}</p>
                        <div className="flex gap-6">
                          <ArrowLink href={`/clubs/${club.slug}`}>Club page</ArrowLink>
                          <ArrowLink href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(club.meeting.venue ?? `${club.city}, ${club.province}`)}`}>Directions</ArrowLink>
                        </div>
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </div>
    </>
  );
}
