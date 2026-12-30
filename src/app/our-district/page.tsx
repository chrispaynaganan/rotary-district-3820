import type { Metadata } from "next";
import { Hero } from "@/components/hero";
import { LeadershipList } from "@/components/lists";
import { ArrowLink, ButtonLink, Column, Columns, ItemTitle, NavyList, Section, SectionTitle, TextAction } from "@/components/ui";
import { areas } from "@/data/clubs";
import { goals, leadership } from "@/data/content";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Our District",
  description: "The governor, leadership team and four areas of Rotary District 3820.",
};

export default function OurDistrict() {
  return (
    <>
      <Hero title="The people behind" accent="District 3820" intro="Meet the governor, the leadership team and the assistant governors who support every club across our four areas." photo="/photos/leaders.jpg">
        <ButtonLink href="#leadership">Meet the leadership</ButtonLink>
        <ButtonLink href="#contact" variant="secondary">
          Contact the district
        </ButtonLink>
      </Hero>

      <Section id="governor" className="grid items-center gap-8 md:grid-cols-[17.5rem_1fr] md:gap-10 lg:grid-cols-[27.5rem_1fr] lg:gap-24">
        <div className="grid aspect-4/3 place-items-center bg-mist text-slate md:aspect-7/9 lg:aspect-11/13">Governor&apos;s portrait</div>
        <div className="space-y-6">
          <SectionTitle>A message from the governor</SectionTitle>
          <p className="text-lg leading-normal lg:text-xl">The governor&apos;s message for the Rotary year goes here. Two or three short paragraphs work best: what the district is focused on, and what clubs can expect.</p>
          <div>
            <ItemTitle as="p">{leadership[site.rotaryYear]["District Governor"]}</ItemTitle>
            <p className="mt-1">District Governor, Rotary year {site.rotaryYear}. Member of the Rotary Club of Atimonan Sunrise.</p>
          </div>
          <div className="flex flex-wrap gap-x-8 gap-y-3">
            <ArrowLink href="/news#letter">Governor&apos;s Monthly Letter</ArrowLink>
            <ArrowLink href="#leadership">Past leadership</ArrowLink>
          </div>
        </div>
      </Section>

      <Section id="leadership" flush>
        <LeadershipList />
      </Section>

      <Section id="areas" flush>
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4 lg:mb-12">
          <SectionTitle>Four areas, one district</SectionTitle>
          <ArrowLink href="/clubs#map">See the club map</ArrowLink>
        </div>
        <Columns>
          {areas.map((area) => (
            <Column key={area.id}>
              <div className="lg:min-h-14">
                <ItemTitle>{area.name}</ItemTitle>
              </div>
              <p className="leading-normal">{area.summary}</p>
              <p className="text-sm text-slate">Assistant governors to be confirmed</p>
              <span className="font-sans text-sm font-medium text-royal">
                <TextAction href={`/clubs?area=${area.id}#directory`} label={`See clubs in ${area.name}`}>
                  See clubs
                </TextAction>
              </span>
            </Column>
          ))}
        </Columns>
      </Section>

      <Section id="goals" navy className="grid gap-8 lg:grid-cols-[1fr_1.75fr] lg:gap-24">
        <SectionTitle light>What we are working toward this year</SectionTitle>
        <NavyList items={goals} />
      </Section>

      <Section id="contact" className="grid gap-10 md:grid-cols-2 lg:gap-24">
        <div className="space-y-6">
          <SectionTitle>Contact the district</SectionTitle>
          <p className="max-w-140 text-lg leading-normal lg:text-xl">Questions about a club, a grant or an event all start here. We&apos;ll pass your message to the right committee.</p>
          <ButtonLink href="/submit/message">Send a message</ButtonLink>
        </div>
        <dl className="space-y-6">
          {[
            ["Email", site.email],
            ["Office", site.office],
            ["For media", "Ask for the public image chair"],
          ].map(([label, value]) => (
            <div key={label}>
              <dt className="font-sans font-semibold text-royal">{label}</dt>
              <dd className="mt-1.5">{value}</dd>
            </div>
          ))}
        </dl>
      </Section>
    </>
  );
}
