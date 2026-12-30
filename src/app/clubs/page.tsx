import type { Metadata } from "next";
import Image from "next/image";
import { Suspense } from "react";
import { ClubFinder, ClubSearch } from "@/components/club-finder";
import { Hero } from "@/components/hero";
import { ButtonLink, ItemTitle, Section, SectionTitle } from "@/components/ui";

export const metadata: Metadata = {
  title: "Clubs",
  description: "Find a Rotary, Rotaract or Interact club in Laguna, Batangas, Quezon, Marinduque, Occidental Mindoro and Bicolandia.",
};

export default function Clubs() {
  return (
    <>
      <Hero title="Find a Rotary" accent="club near you" intro="Search by city, province or club name. Every club in the directory has a page for its meeting details and projects." photo="/photos/volunteers.jpg">
        <Suspense fallback={<div className="h-12" />}>
          <ClubSearch />
        </Suspense>
      </Hero>

      <Section className="min-h-200">
        <Suspense>
          <ClubFinder />
        </Suspense>
      </Section>

      <Section id="youth" navy className="grid items-center gap-10 lg:grid-cols-2 lg:gap-24">
        <div className="space-y-9">
          <SectionTitle light>Clubs for students and young professionals</SectionTitle>
          <div className="space-y-2">
            <ItemTitle gold>Rotaract</ItemTitle>
            <p className="leading-normal">For adults 18 and older who want to lead projects and build a network early in their careers.</p>
          </div>
          <div className="space-y-2">
            <ItemTitle gold>Interact</ItemTitle>
            <p className="leading-normal">For students aged 12 to 18, sponsored by a local Rotary club and based in a school or community.</p>
          </div>
          <ButtonLink href="/submit/message">Ask about a youth club</ButtonLink>
        </div>
        <div className="relative aspect-4/3">
          <Image src="/photos/students.jpg" alt="Volunteers hand school bags to students in uniform" fill sizes="(min-width: 64rem) 45vw, 100vw" className="object-cover" />
        </div>
      </Section>

      <Section className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-190 space-y-5">
          <SectionTitle>Is your club page out of date?</SectionTitle>
          <p className="text-lg leading-normal lg:text-xl">Club presidents and secretaries can send changes to meeting times, officers and projects. Your assistant governor can help.</p>
        </div>
        <div className="flex flex-wrap gap-2.5">
          <ButtonLink href="/submit/club-update">Update club page</ButtonLink>
          <ButtonLink href="/resources#login-help" variant="secondary">
            Get login help
          </ButtonLink>
        </div>
      </Section>
    </>
  );
}
