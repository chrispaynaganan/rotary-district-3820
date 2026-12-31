import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { areas, clubs } from "@/data/clubs";
import { events, leadership, stories } from "@/data/content";
import { MAP_HEIGHT, MAP_WIDTH, provinces } from "@/data/map";
import { site } from "@/data/site";
import { ClubSearch } from "./club-finder";
import { ArrowLink, ButtonLink, Column, Columns, ItemTitle, Section, SectionTitle, TextAction } from "./ui";

export function HomeClubs() {
  return (
    <Section id="find-a-club" className="grid items-center gap-12 lg:grid-cols-[1.25fr_1fr] lg:gap-24">
      <div>
        <SectionTitle>Find the club closest to you</SectionTitle>
        <p className="mt-6 mb-8 max-w-prose leading-normal">Search by city, province or club name, or start with one of our four areas.</p>
        <Suspense fallback={<div className="min-h-26" />}>
          <ClubSearch />
        </Suspense>
        <ul className="mt-10">
          {areas.map((area) => (
            <li key={area.id} className="border-t border-hairline last:border-b">
              <Link href={`/clubs?area=${area.id}#directory`} className="group flex min-h-16 items-center gap-4 py-4">
                <span aria-hidden className={`size-3 shrink-0 rounded-sm ${area.swatch}`} />
                <span className="flex-1 font-sans text-xl font-semibold tracking-tight text-royal underline-offset-4 group-hover:underline lg:text-item">{area.name}</span>
                <span className="text-sm text-slate">{clubs.filter((club) => club.area === area.id).length} clubs listed</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <svg viewBox={`0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`} role="img" aria-label="Map of District 3820, with each of its four areas in its own color" className="mx-auto h-auto w-full max-w-120 overflow-visible lg:max-w-none">
        {provinces.map((province) => (
          <path key={province.name} d={province.d} className={`stroke-white ${areas.find((area) => area.id === province.area)?.fill ?? "fill-mist"}`} />
        ))}
      </svg>
    </Section>
  );
}

const gallery = [
  { title: "Education in action", text: "School bags and supplies for local students", photo: "/photos/students.jpg", alt: "Volunteers hand school bags to students in uniform", href: "/service#projects", place: "aspect-4/3 md:col-span-2 lg:col-span-1 lg:row-span-2 lg:aspect-auto" },
  { title: "Stronger communities", text: "Families and members plant trees", photo: "/photos/tree-planting.jpg", alt: "Volunteers and a child plant a sapling together", href: "/service#projects", place: "aspect-4/3 lg:aspect-2/1" },
  { title: "Service above self", text: "Food packs for families", photo: "/photos/volunteers.jpg", alt: "Volunteers give a food pack to a resident", href: "/service#projects", place: "aspect-4/3 lg:aspect-2/1" },
];

export function HomeService() {
  return (
    <Section id="service" flush>
      <div className="flex flex-col items-start gap-6 lg:flex-row lg:items-end lg:justify-between">
        <SectionTitle className="max-w-175">What clubs do together across the district</SectionTitle>
        <ButtonLink href="/service" variant="secondary">
          See all projects
        </ButtonLink>
      </div>
      <ul className="mt-10 grid gap-4 md:grid-cols-2 lg:mt-12 lg:grid-cols-[1.35fr_1fr]">
        {gallery.map((item) => (
          <li key={item.title} className={`relative overflow-hidden ${item.place}`}>
            <Link href={item.href} className="group absolute inset-0 -outline-offset-4">
              <Image src={item.photo} alt={item.alt} fill sizes="(min-width: 64rem) 50vw, 100vw" className="object-cover" />
              <span className="absolute inset-x-0 bottom-0 bg-linear-to-t from-navy/95 via-navy/75 to-navy/0 px-5 pt-14 pb-5 text-white">
                <span className="block font-sans text-xl font-semibold tracking-tight underline-offset-4 group-hover:underline">{item.title}</span>
                <span className="mt-1 block text-sm">{item.text}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  );
}

export function HomeLeadership() {
  return (
    <Section id="leadership" navy className="grid items-center gap-10 lg:grid-cols-[1.35fr_1fr] lg:gap-20">
      <div>
        <SectionTitle light>Leadership is service made visible</SectionTitle>
        <p className="mt-6 max-w-prose leading-normal">The governor, the district team and the assistant governors help every club plan its year, train its officers and find partners for its projects.</p>
        <div className="mt-8 border-t border-white/20 pt-6">
          <p className="font-sans text-xl font-semibold tracking-tight text-white lg:text-item">{leadership[site.rotaryYear]["District Governor"]}</p>
          <p className="mt-1.5">District Governor, {site.rotaryYear}</p>
        </div>
        <div className="mt-8 flex flex-wrap gap-2.5">
          <ButtonLink href="/our-district">Meet the district team</ButtonLink>
        </div>
      </div>
      <div className="relative aspect-3/2 lg:order-first">
        <Image src="/photos/leaders.jpg" alt="District leaders review plans around a table" fill sizes="(min-width: 64rem) 55vw, 100vw" className="object-cover" />
      </div>
    </Section>
  );
}

const tools = [
  { title: "Club directory", text: "Look up clubs by town, area or type, and see how to reach them.", link: { label: "Open the directory", href: "/clubs#directory" } },
  { title: "Digital member ID", text: "A verified profile on your phone, with a QR code for sharing your contact details.", link: null },
  { title: "NFC member card", text: "A card you tap to confirm membership or check in at an event.", link: { label: "How the card works", href: "/nfc-cards" } },
  { title: "Officer toolkit", text: "A checklist for each role and quarter, with the forms clubs need.", link: { label: "Open the toolkit", href: "/resources#toolkit" } },
];

export function HomeMembers() {
  return (
    <Section id="members">
      <div className="mb-10 grid gap-6 lg:mb-14 lg:grid-cols-2 lg:gap-24">
        <SectionTitle>Membership that moves with you</SectionTitle>
        <p className="max-w-prose leading-normal lg:self-end">Tools that help members stay connected and officers spend less time on paperwork. The digital ID and the NFC card are planned, and will open with the member portal.</p>
      </div>
      <Columns>
        {tools.map((tool) => (
          <Column key={tool.title}>
            <ItemTitle>{tool.title}</ItemTitle>
            <p className="leading-normal">{tool.text}</p>
            <div className="mt-auto pt-1 font-sans text-sm font-medium text-royal">
              {tool.link ? <TextAction href={tool.link.href}>{tool.link.label}</TextAction> : <span className="font-serif font-normal text-slate">Planned</span>}
            </div>
          </Column>
        ))}
      </Columns>
    </Section>
  );
}

function Feed({ title, items, link }: { title: string; items: { title: string; detail: string; meta: string; href: string }[]; link: { label: string; href: string } }) {
  return (
    <div>
      <SectionTitle>{title}</SectionTitle>
      <ul className="mt-8 mb-7">
        {items.map((item) => (
          <li key={item.title} className="border-t border-hairline last:border-b">
            <Link href={item.href} className="group block py-5">
              <span className="block font-sans text-xl font-semibold tracking-tight text-royal underline-offset-4 group-hover:underline lg:text-item">{item.title}</span>
              <span className="mt-1.5 block leading-normal">{item.detail}</span>
              <span className="mt-1.5 block text-sm text-slate">{item.meta}</span>
            </Link>
          </li>
        ))}
      </ul>
      <ArrowLink href={link.href}>{link.label}</ArrowLink>
    </div>
  );
}

export function HomeUpdates() {
  const picks = [...events.filter((event) => event.type === "Conference"), ...events.filter((event) => event.type !== "Conference")].slice(0, 3);
  return (
    <Section id="updates" flush className="grid gap-16 lg:grid-cols-2 lg:gap-24">
      <Feed
        title="Coming up"
        items={picks.map((event) => ({ title: event.title, detail: event.detail, meta: event.date ?? "Date to be confirmed", href: event.type === "Conference" ? "/events#conference" : "/events#upcoming" }))}
        link={{ label: "District calendar", href: "/events#upcoming" }}
      />
      <Feed
        title="Latest news"
        items={stories.slice(0, 3).map((story) => ({ title: story.title, detail: story.type, meta: story.date ?? "Date to be confirmed", href: `/news/${story.slug}` }))}
        link={{ label: "All district news", href: "/news" }}
      />
    </Section>
  );
}

export function HomeJoin() {
  return (
    <section className="bg-gold text-black">
      <div className="mx-auto flex w-full max-w-378 flex-col gap-8 px-5 py-14 md:px-10 lg:flex-row lg:items-center lg:justify-between lg:py-16 xl:px-15">
        <div>
          <h2 className="font-sans text-section font-semibold">Ready to serve with us?</h2>
          <p className="mt-3 max-w-prose leading-normal">Tell us where you live or work, and we&apos;ll suggest clubs you can visit.</p>
        </div>
        <div className="flex flex-wrap gap-2.5">
          <Link href="/membership#interest" className="squircle inline-flex min-h-11 items-center rounded-xl border border-black bg-black px-5 font-sans text-sm text-white transition duration-150 ease-out-strong hover:bg-navy active:scale-97">
            Ask a club to contact you
          </Link>
          <Link href="/membership" className="squircle inline-flex min-h-11 items-center rounded-xl border border-black px-5 font-sans text-sm transition duration-150 ease-out-strong hover:bg-black/8 active:scale-97">
            How joining works
          </Link>
        </div>
      </div>
    </section>
  );
}
