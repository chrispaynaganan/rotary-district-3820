import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Hero } from "@/components/hero";
import { ArrowLink, ButtonLink, Section, SectionTitle } from "@/components/ui";
import { areas, clubName, clubPlace, clubs, isRecent } from "@/data/clubs";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return clubs.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const club = clubs.find((c) => c.slug === slug);
  return club ? { title: clubName(club), description: `${clubName(club)}, ${clubPlace(club)}, District 3820.` } : {};
}

const pending = "To be confirmed by the club";

export default async function ClubPage({ params }: Props) {
  const { slug } = await params;
  const club = clubs.find((c) => c.slug === slug);
  if (!club) notFound();

  const area = areas.find((a) => a.id === club.area);
  const sponsor = clubs.find((c) => c.slug === club.sponsor);
  const sponsored = clubs.filter((c) => c.sponsor === club.slug);
  const sameTown = club.town ? clubs.filter((c) => c.town === club.town && c.slug !== club.slug) : [];

  const facts: [string, string | undefined][] = [
    ["Meetings", club.meeting && `${club.meeting.day}, ${club.meeting.time}`],
    ["Venue", club.meeting?.venue],
    ["President", club.president],
    ["Secretary", club.secretary],
  ];
  if (club.chartered) facts.push(["Chartered", club.chartered]);
  if (club.clubId) facts.push(["Club number", club.clubId]);

  return (
    <>
      <Hero
        title={`${club.type} Club of`}
        accent={club.shortName}
        intro={`${clubPlace(club)}. ${area ? `Part of the ${area.name} area of District 3820.` : "Part of District 3820. Its area is to be confirmed."}`}
        photo={club.type === "Rotaract" ? "/photos/tree-planting.jpg" : "/photos/volunteers.jpg"}
      >
        {club.website && <ButtonLink href={club.website} newTab>Go to club website</ButtonLink>}
        <ButtonLink href="/membership#interest" variant={club.website ? "secondary" : "primary"}>
          Ask to visit
        </ButtonLink>
        <ButtonLink href="/clubs#directory" variant="secondary">
          All clubs
        </ButtonLink>
      </Hero>

      <Section className="grid gap-8 lg:grid-cols-[1fr_1.75fr] lg:gap-24">
        <div className="space-y-5">
          <SectionTitle>About this club</SectionTitle>
          {club.note && <p className="leading-normal">{club.note}</p>}
          <p className="leading-normal">
            {isRecent(club) ? "Contact the club before you visit so members know to expect you." : "We haven't confirmed that this club is still active. Check with the district before you visit."}
          </p>
          <div className="flex flex-col items-start gap-3">
            {club.source && <ArrowLink href={club.source.url}>{`Source: ${club.source.label}${club.seen ? `, ${club.seen}` : ", no date"}`}</ArrowLink>}
            <ArrowLink href="/submit/club-update">Send an update</ArrowLink>
          </div>
        </div>
        <dl>
          {facts.map(([label, value]) => (
            <div key={label} className="grid gap-1 border-b border-hairline py-5 md:grid-cols-[14rem_1fr] md:gap-8">
              <dt className="font-sans text-xl font-semibold tracking-tight text-royal">{label}</dt>
              <dd className={value ? "" : "text-slate"}>{value ?? pending}</dd>
            </div>
          ))}
          {(sponsor || sponsored.length > 0) && (
            <div className="grid gap-1 border-b border-hairline py-5 md:grid-cols-[14rem_1fr] md:gap-8">
              <dt className="font-sans text-xl font-semibold tracking-tight text-royal">{sponsor ? "Sponsored by" : "Sponsors"}</dt>
              {(sponsor ? [sponsor] : sponsored).map((c) => (
                <dd key={c.slug}>
                  <ArrowLink href={`/clubs/${c.slug}`}>{clubName(c)}</ArrowLink>
                </dd>
              ))}
            </div>
          )}
        </dl>
      </Section>

      {sameTown.length > 0 && (
        <Section flush>
          <SectionTitle>Other clubs in {club.town}</SectionTitle>
          <ul className="mt-8 grid gap-x-8 gap-y-4 md:grid-cols-2">
            {sameTown.map((c) => (
              <li key={c.slug}>
                <ArrowLink href={`/clubs/${c.slug}`}>{clubName(c)}</ArrowLink>
              </li>
            ))}
          </ul>
        </Section>
      )}
    </>
  );
}
