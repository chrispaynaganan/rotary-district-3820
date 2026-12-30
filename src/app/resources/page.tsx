import type { Metadata } from "next";
import { Hero } from "@/components/hero";
import { DocumentList, OfficerToolkit } from "@/components/lists";
import { ArrowLink, ButtonLink, Column, Columns, NavyList, Section, SectionTitle } from "@/components/ui";
import { external } from "@/data/site";

export const metadata: Metadata = {
  title: "Resources",
  description: "Officer checklists, forms, templates, policies and brand resources for clubs in District 3820.",
};

const brand = [
  { title: "Club logo", text: "Make yours with the template in the Rotary Brand Center. Older club logos should be retired." },
  { title: "Colors and type", text: "Use the official colors, and keep the wheel whole and unaltered." },
  { title: "Social media", text: "Find post templates for projects, inductions and events." },
];

const links = [
  { label: "My Rotary", href: external.myRotary },
  { label: "Rotary Club Central", href: external.clubCentral },
  { label: "Learning Center", href: external.learningCenter },
  { label: "Rotary Brand Center", href: external.brandCenter },
];

export default function Resources() {
  return (
    <>
      <Hero title="Everything your" accent="club needs" intro="Forms, templates, policies and guides for club officers and members, with the latest version always first." photo="/photos/leaders.jpg">
        <ButtonLink href="#downloads">Find a form</ButtonLink>
        <ButtonLink href="#toolkit" variant="secondary">
          Officer toolkit
        </ButtonLink>
      </Hero>

      <Section id="toolkit">
        <OfficerToolkit />
      </Section>

      <Section id="downloads" flush>
        <DocumentList />
      </Section>

      <Section id="brand" navy className="grid gap-8 lg:grid-cols-[1fr_1.75fr] lg:gap-24">
        <SectionTitle light>Use the Rotary brand correctly</SectionTitle>
        <div>
          <NavyList items={brand} />
          <div className="mt-4">
            <ButtonLink href={external.brandCenter}>Open the Brand Center</ButtonLink>
          </div>
        </div>
      </Section>

      <Section>
        <Columns count={2}>
          <Column>
            <div id="links" className="mb-3">
              <SectionTitle>Rotary International links</SectionTitle>
            </div>
            {links.map((link) => (
              <ArrowLink key={link.label} href={link.href}>
                {link.label}
              </ArrowLink>
            ))}
          </Column>
          <Column>
            <div id="login-help" className="mb-3">
              <SectionTitle>Login help</SectionTitle>
            </div>
            <p className="max-w-140 leading-normal">The district member portal is not open yet. For your Rotary International account, reset your password on My Rotary.</p>
            <ArrowLink href={external.myRotary}>My Rotary sign-in</ArrowLink>
            <ArrowLink href="/submit/message">Ask the district for help</ArrowLink>
          </Column>
        </Columns>
      </Section>
    </>
  );
}
