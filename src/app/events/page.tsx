import type { Metadata } from "next";
import Image from "next/image";
import { Hero } from "@/components/hero";
import { EventList } from "@/components/lists";
import { ArrowLink, ButtonLink, Column, Columns, ItemTitle, Section, SectionTitle } from "@/components/ui";
import { themes, youthPrograms } from "@/data/content";

export const metadata: Metadata = {
  title: "Events & Training",
  description: "The District Conference, officer training, youth programs and monthly themes for the Rotary year.",
};

export default function Events() {
  return (
    <>
      <Hero title="Plan your" accent="Rotary year" intro="District events, officer training and youth programs in one calendar." photo="/photos/leaders.jpg">
        <ButtonLink href="#upcoming">View the calendar</ButtonLink>
        <ButtonLink href="/submit/event" variant="secondary">
          Submit an event
        </ButtonLink>
      </Hero>

      <Section id="conference" className="grid items-center gap-8 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
        <div className="relative aspect-3/2">
          <Image src="/photos/volunteers.jpg" alt="Rotary members at a community event" fill sizes="(min-width: 64rem) 50vw, 100vw" className="object-cover" />
        </div>
        <div className="space-y-6">
          <SectionTitle>District Conference registration is open</SectionTitle>
          <p className="text-lg leading-normal lg:text-xl">Club awards, project stories and fellowship with members from all four areas.</p>
          <dl className="space-y-3">
            {[
              ["When", "Dates to confirm"],
              ["Where", "Venue to confirm"],
              ["Who", "Members, partners and guests"],
            ].map(([label, value]) => (
              <div key={label} className="flex gap-6">
                <dt className="w-16 font-sans font-semibold text-royal">{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
          <ButtonLink href="/submit/conference">Register</ButtonLink>
        </div>
      </Section>

      <Section id="upcoming" flush>
        <EventList />
        <div className="mt-8">
          <ArrowLink href="/rotary-year.ics">Add Rotary key dates to your phone</ArrowLink>
        </div>
      </Section>

      <Section id="themes" navy>
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <SectionTitle light>Monthly themes for the Rotary year</SectionTitle>
          <p className="max-w-105 leading-normal">Use these to time your projects, speakers and club posts.</p>
        </div>
        <dl className="mt-8 grid grid-cols-2 gap-x-5 lg:mt-12 lg:grid-cols-4 lg:gap-x-8">
          {themes.map(([month, theme]) => (
            <div key={month} className="border-t border-white/20 py-6">
              <dt className="font-sans text-xl font-semibold tracking-tight text-gold lg:text-item">{month}</dt>
              <dd className="mt-2">{theme}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section id="youth">
        <SectionTitle className="mb-8 lg:mb-12">Youth programs</SectionTitle>
        <Columns>
          {youthPrograms.map((program) => (
            <Column key={program.title}>
              <ItemTitle>{program.title}</ItemTitle>
              <p className="leading-normal">{program.text}</p>
            </Column>
          ))}
        </Columns>
      </Section>

      <Section flush className="flex flex-col items-start gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-190 space-y-5">
          <SectionTitle>Hosting something?</SectionTitle>
          <p className="text-lg leading-normal lg:text-xl">Send your event early. The district reviews it, then it appears on the calendar and on your club page.</p>
        </div>
        <ButtonLink href="/submit/event">Submit an event</ButtonLink>
      </Section>
    </>
  );
}
