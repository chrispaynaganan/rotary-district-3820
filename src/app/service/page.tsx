import type { Metadata } from "next";
import { Hero } from "@/components/hero";
import { ServiceExplorer } from "@/components/lists";
import { ArrowLink, ButtonLink, Column, Columns, ItemTitle, Section, SectionTitle, TextAction } from "@/components/ui";
import { grants, requests } from "@/data/content";
import { external } from "@/data/site";

export const metadata: Metadata = {
  title: "Service & Impact",
  description: "Club projects, requests for help, Rotary Foundation grants and disaster response in District 3820.",
};

export default function Service() {
  return (
    <>
      <Hero title="See the work" accent="our clubs do" intro="Browse projects by area of focus, find a club to partner with, or learn how to fund a project of your own." photo="/photos/tree-planting.jpg">
        <ButtonLink href="#projects">Browse projects</ButtonLink>
        <ButtonLink href="/submit/project" variant="secondary">
          Submit a project
        </ButtonLink>
      </Hero>

      <ServiceExplorer />

      <Section id="requests" navy>
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <SectionTitle light>What clubs need right now</SectionTitle>
          <p className="max-w-105 leading-normal">Clubs post what a project is missing. Any club in the district can respond.</p>
        </div>
        <ul className="mt-8 lg:mt-12">
          {requests.map((request) => (
            <li key={request.type} className="grid gap-2 border-t border-white/20 py-6 md:grid-cols-[13rem_1fr_auto] md:items-center md:gap-8">
              <ItemTitle gold>{request.type}</ItemTitle>
              <p>{request.text}</p>
              <span className="font-sans text-sm font-medium text-white">
                <TextAction href="/submit/offer" label={`Offer help: ${request.text}`}>
                  Offer help
                </TextAction>
              </span>
            </li>
          ))}
        </ul>
        <div className="mt-6">
          <ButtonLink href="/submit/request">Post a request</ButtonLink>
        </div>
      </Section>

      <Section id="grants">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <SectionTitle className="max-w-160">Fund a project with a Rotary Foundation grant</SectionTitle>
          <ArrowLink href="/resources#downloads">Grant forms</ArrowLink>
        </div>
        <table className="mt-8 w-full table-fixed text-left lg:mt-12">
          <caption className="sr-only">District grants compared with global grants</caption>
          <thead>
            <tr className="border-b border-hairline font-sans text-xl tracking-tight text-royal lg:text-item">
              <td className="hidden w-32 md:table-cell lg:w-68" />
              <th scope="col" className="py-5 pr-5 font-semibold">
                District grant
              </th>
              <th scope="col" className="py-5 font-semibold">
                Global grant
              </th>
            </tr>
          </thead>
          {grants.map((row) => (
            <tbody key={row.label} className="border-b border-hairline align-top leading-normal">
              <tr className="md:hidden">
                <th scope="rowgroup" colSpan={2} className="pt-5 font-sans font-semibold text-royal">
                  {row.label}
                </th>
              </tr>
              <tr>
                <th scope="row" className="hidden py-5 pr-5 font-sans font-semibold text-royal md:table-cell">
                  {row.label}
                </th>
                <td className="pt-2 pr-5 pb-5 md:pt-5">{row.district}</td>
                <td className="pt-2 pb-5 md:pt-5">{row.global}</td>
              </tr>
            </tbody>
          ))}
        </table>
      </Section>

      <Section flush>
        <Columns count={2}>
          <Column>
            <div id="polio">
              <SectionTitle>End polio for good</SectionTitle>
            </div>
            <p className="max-w-140 leading-normal">Rotary has worked to end polio since 1979, when its first project began in the Philippines. See how your club can take part on World Polio Day, October 24.</p>
            <ArrowLink href={external.endPolio}>Support PolioPlus</ArrowLink>
          </Column>
          <Column>
            <div id="disaster">
              <SectionTitle>When disaster strikes</SectionTitle>
            </div>
            <p className="max-w-140 leading-normal">During a typhoon or volcanic activity, this space will list what is needed, where to bring it, and which club to call. There is no active response posted.</p>
            <ArrowLink href="/submit/message">Tell the district</ArrowLink>
          </Column>
        </Columns>
      </Section>
    </>
  );
}
