import type { Metadata } from "next";
import Image from "next/image";
import { Hero } from "@/components/hero";
import { NewsList } from "@/components/lists";
import { PreviewForm } from "@/components/preview-form";
import { ButtonLink, Section, SectionTitle } from "@/components/ui";
import { letters, stories } from "@/data/content";

export const metadata: Metadata = {
  title: "News",
  description: "Announcements, club stories and the Governor's Monthly Letter from District 3820.",
};

export default function News() {
  const lead = stories[0];
  return (
    <>
      <Hero title="Stories from" accent="across the district" intro="Announcements from the governor and updates from clubs across all four areas." photo="/photos/volunteers.jpg">
        <ButtonLink href="#latest">Read the latest</ButtonLink>
        <ButtonLink href="/submit/story" variant="secondary">
          Submit a story
        </ButtonLink>
      </Hero>

      <Section className="grid items-center gap-8 lg:grid-cols-[1.6fr_1fr] lg:gap-20">
        <div className="relative aspect-3/2">
          <Image src={lead.photo!} alt={lead.alt!} fill sizes="(min-width: 64rem) 58vw, 100vw" className="object-cover" />
        </div>
        <div className="space-y-6">
          <SectionTitle>{lead.title}</SectionTitle>
          <p className="text-lg leading-normal lg:text-xl">The week&apos;s main story goes here. Two or three lines are enough to say who did what, where, and why it matters.</p>
          <ButtonLink href={`/news/${lead.slug}`}>Read the story</ButtonLink>
        </div>
      </Section>

      <Section id="latest" flush>
        <NewsList />
      </Section>

      <Section id="letter" navy>
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <SectionTitle light>The Governor&apos;s Monthly Letter</SectionTitle>
          <p className="max-w-105 leading-normal">One issue each month of the Rotary year. Past years stay in the archive after the turnover.</p>
        </div>
        <ul className="mt-8 grid grid-cols-2 gap-x-5 md:grid-cols-3 lg:mt-12 lg:grid-cols-6 lg:gap-x-6">
          {letters.map((letter) => (
            <li key={letter.month} className="border-t border-white/20 py-6">
              <p className={`font-sans font-semibold ${letter.file ? "text-gold" : "text-white/80"}`}>{letter.month}</p>
              <p className="mt-2 text-sm">
                {letter.file ? (
                  <a href={letter.file} className="underline underline-offset-4">
                    Read issue
                  </a>
                ) : (
                  "Not uploaded yet"
                )}
              </p>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="newsletter" className="grid gap-6 lg:grid-cols-[1.5fr_1fr] lg:items-center lg:gap-24">
        <div className="space-y-5">
          <SectionTitle>Get district news by email</SectionTitle>
          <p className="max-w-160 text-lg leading-normal lg:text-xl">A short update each month with new projects, training dates and grant deadlines.</p>
        </div>
        <PreviewForm inline fields={[{ name: "email", label: "Email address", type: "email", placeholder: "Email address", autoComplete: "email" }]} button="Subscribe" />
      </Section>
    </>
  );
}
