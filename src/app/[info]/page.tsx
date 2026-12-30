import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Hero } from "@/components/hero";
import { ArrowLink, ButtonLink, Section } from "@/components/ui";
import { external } from "@/data/site";

type Info = { title: string; accent: string; intro: string; body: string[]; links: { label: string; href: string }[] };

const pages: Record<string, Info> = {
  "member-login": {
    title: "Member portal",
    accent: "is on its way",
    intro: "The district portal isn't open yet, so there is nothing to sign in to here.",
    body: [
      "The portal will let members keep their profile up to date, request an NFC card and check in at events. Club officers will be able to update their club page.",
      "For club goals, reports and your Rotary International record, use My Rotary.",
    ],
    links: [
      { label: "Go to My Rotary", href: external.myRotary },
      { label: "Get login help", href: "/resources#login-help" },
    ],
  },
  "nfc-cards": {
    title: "One tap",
    accent: "to say hello",
    intro: "The planned NFC membership card shares a member's Rotary profile with a phone, with no app needed.",
    body: [
      "Hold the card near a phone and the member's public profile opens in the browser: name, club, classification and the contact details they choose to share.",
      "Members will decide what appears on their profile, and a lost card can be switched off. Requests will open with the member portal.",
    ],
    links: [{ label: "About the member portal", href: "/member-login" }],
  },
  privacy: {
    title: "Privacy",
    accent: "policy",
    intro: "What this preview does with your information.",
    body: [
      "Forms on this preview do not send or store what you type.",
      "If you choose “Use my location” in the club finder, your location is used in your browser to sort clubs by distance. It is kept until you close the tab and is not sent to the district.",
      "Officer checklist ticks are saved on your own device. The district will publish its full policy, under the Data Privacy Act of 2012, before the site launches.",
    ],
    links: [{ label: "Contact the district", href: "/our-district#contact" }],
  },
  terms: {
    title: "Terms",
    accent: "of use",
    intro: "This is a design preview, not an official publication of Rotary International or District 3820.",
    body: [
      "Club names, governors and figures come from public sources and have not been confirmed by the district. Events, projects and stories are samples.",
      "Rotary names and marks belong to Rotary International. The district will publish its terms before launch.",
    ],
    links: [{ label: "Contact the district", href: "/our-district#contact" }],
  },
  accessibility: {
    title: "Built for",
    accent: "everyone",
    intro: "This site is designed to work with a keyboard, a screen reader, larger text and reduced motion.",
    body: ["If something is hard to read or use, tell us which page you were on and what happened, so it can be fixed."],
    links: [{ label: "Report a problem", href: "/submit/message" }],
  },
};

type Props = { params: Promise<{ info: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(pages).map((info) => ({ info }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const page = pages[(await params).info];
  return { title: page && `${page.title} ${page.accent}` };
}

export default async function InfoPage({ params }: Props) {
  const page = pages[(await params).info];
  if (!page) notFound();
  const [first, ...rest] = page.links;
  return (
    <>
      <Hero title={page.title} accent={page.accent} intro={page.intro} photo="/photos/leaders.jpg">
        <ButtonLink href={first.href}>{first.label}</ButtonLink>
      </Hero>
      <Section>
        <div className="max-w-prose space-y-6 text-lg leading-relaxed">
          {page.body.map((text) => (
            <p key={text}>{text}</p>
          ))}
          {rest.map((link) => (
            <ArrowLink key={link.label} href={link.href}>
              {link.label}
            </ArrowLink>
          ))}
        </div>
      </Section>
    </>
  );
}
