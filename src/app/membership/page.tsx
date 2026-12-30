import type { Metadata } from "next";
import Image from "next/image";
import { Hero } from "@/components/hero";
import { PreviewForm } from "@/components/preview-form";
import { ArrowLink, ButtonLink, Column, Columns, ItemTitle, Row, Section, SectionTitle, TextAction } from "@/components/ui";
import { joiningSteps, memberGuides, questions } from "@/data/content";
import { interestFields } from "@/data/forms";
import { external } from "@/data/site";

export const metadata: Metadata = {
  title: "Membership",
  description: "How to join a Rotary, Rotaract or Interact club in District 3820.",
};

const ways = [
  { title: "Rotary clubs", text: "For professionals, business owners and community leaders who want to serve their town.", href: "/clubs?type=rotary#directory", link: "Find a Rotary club" },
  { title: "Rotaract clubs", text: "For adults 18 and older, including university students and young professionals.", href: "/clubs?type=rotaract#directory", link: "Find a Rotaract club" },
  { title: "Interact clubs", text: "For students aged 12 to 18, usually based in a school.", href: "/clubs#youth", link: "About Interact" },
];

export default function Membership() {
  return (
    <>
      <Hero title="Meet people" accent="who show up" intro="Rotary members come from every profession and meet regularly to plan projects that help their own towns." photo="/photos/students.jpg" position="object-top lg:object-[0_30%]">
        <ButtonLink href={external.join}>Become a Rotarian</ButtonLink>
        <ButtonLink href="/clubs" variant="secondary">
          Find a club
        </ButtonLink>
      </Hero>

      <Section id="ways">
        <SectionTitle className="mb-8 lg:mb-12">Choose the club that fits you</SectionTitle>
        <Columns count={3}>
          {ways.map((way) => (
            <Column key={way.title}>
              <ItemTitle>{way.title}</ItemTitle>
              <p className="leading-normal">{way.text}</p>
              <ArrowLink href={way.href}>{way.link}</ArrowLink>
            </Column>
          ))}
        </Columns>
      </Section>

      <Section id="joining" flush className="grid items-center gap-8 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
        <div className="relative aspect-3/2 lg:aspect-square">
          <Image src="/photos/volunteers.jpg" alt="Members give a food pack to a resident" fill sizes="(min-width: 64rem) 45vw, 100vw" className="object-cover object-right" />
        </div>
        <div>
          <SectionTitle>How joining works</SectionTitle>
          <ol className="mt-4">
            {joiningSteps.map((step) => (
              <li key={step.title} className="space-y-1.5 border-b border-hairline py-6">
                <ItemTitle>{step.title}</ItemTitle>
                <p className="leading-normal">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      <Section id="interest" navy className="grid gap-8 lg:grid-cols-[1fr_1.75fr] lg:gap-24">
        <div className="space-y-6">
          <SectionTitle light>Ask a club to contact you</SectionTitle>
          <p className="text-lg leading-normal lg:text-xl">Fill this in and a membership officer from a club near you will reply. Your details go only to that club.</p>
        </div>
        <PreviewForm navy fields={interestFields} button="Send to a club" consent="I agree that the district may share these details with a nearby club." />
      </Section>

      <Section id="questions" className="grid gap-4 lg:grid-cols-[1fr_1.75fr] lg:gap-24">
        <SectionTitle>Common questions</SectionTitle>
        <dl>
          {questions.map((q) => (
            <div key={q.title} className="border-b border-hairline py-6">
              <dt className="font-sans text-xl font-semibold tracking-tight text-royal lg:text-item">{q.title}</dt>
              <dd className="mt-2 leading-normal">{q.text}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section id="guides" flush>
        <SectionTitle>Already a member?</SectionTitle>
        <ul className="mt-4 lg:mt-6">
          {memberGuides.map((guide) => (
            <Row
              key={guide.title}
              title={guide.title}
              detail={guide.detail}
              meta={guide.file ? "PDF" : "PDF, not uploaded yet"}
              action={guide.file && <TextAction href={guide.file} label={`Download ${guide.title}`}>Download</TextAction>}
            />
          ))}
        </ul>
      </Section>
    </>
  );
}
