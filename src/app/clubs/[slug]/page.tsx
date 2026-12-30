import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Hero } from "@/components/hero";
import { ArrowLink, ButtonLink, Section, SectionTitle } from "@/components/ui";
import { areas, clubs } from "@/data/clubs";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return clubs.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const club = clubs.find((c) => c.slug === slug);
  return { title: club?.name, description: club && `${club.name}, ${club.city}, ${club.province}. Meeting details and officers.` };
}

const pending = "To be confirmed by the club";

export default async function ClubPage({ params }: Props) {
  const { slug } = await params;
  const club = clubs.find((c) => c.slug === slug);
  if (!club) notFound();

  const area = areas.find((a) => a.id === club.area)!;
  const nearby = clubs.filter((c) => c.area === club.area && c.slug !== club.slug);
  const { day, time, venue } = club.meeting;
  const facts = [
    ["Meeting day", day],
    ["Time", time],
    ["Venue", venue],
    ["President", club.president],
    ["Secretary", club.secretary],
  ];

  return (
    <>
      <Hero title="Rotary Club of" accent={club.name.replace("Rotary Club of ", "")} intro={`${club.city}, ${club.province}. Part of the ${area.name} area of District 3820.`} photo="/photos/volunteers.jpg">
        <ButtonLink href="/membership#interest">Ask to visit</ButtonLink>
        <ButtonLink href="/clubs#directory" variant="secondary">
          All clubs
        </ButtonLink>
      </Hero>

      <Section className="grid gap-8 lg:grid-cols-[1fr_1.75fr] lg:gap-24">
        <div className="space-y-5">
          <SectionTitle>Meetings and officers</SectionTitle>
          <p className="leading-normal">Visitors are welcome. Contact the club first so members know to expect you.</p>
          <ArrowLink href="/submit/club-update">Send an update</ArrowLink>
        </div>
        <dl>
          {facts.map(([label, value]) => (
            <div key={label} className="grid gap-1 border-b border-hairline py-5 md:grid-cols-[14rem_1fr] md:gap-8">
              <dt className="font-sans text-xl font-semibold tracking-tight text-royal">{label}</dt>
              <dd className={value ? "" : "text-slate"}>{value ?? pending}</dd>
            </div>
          ))}
        </dl>
      </Section>

      {nearby.length > 0 && (
        <Section flush>
          <SectionTitle>Other clubs in {area.name}</SectionTitle>
          <ul className="mt-8 flex flex-wrap gap-x-8 gap-y-4">
            {nearby.map((c) => (
              <li key={c.slug}>
                <ArrowLink href={`/clubs/${c.slug}`}>{c.name}</ArrowLink>
              </li>
            ))}
          </ul>
        </Section>
      )}
    </>
  );
}
