import Link from "next/link";
import { HeroPhoto } from "@/components/hero";
import { HomeClubs, HomeJoin, HomeLeadership, HomeMembers, HomeService, HomeUpdates } from "@/components/home-sections";
import { ArrowLink, ButtonLink } from "@/components/ui";
import { programs, stats } from "@/data/site";

export default function Home() {
  return (
    <>
      <section className="relative isolate -mt-27 overflow-hidden lg:-mt-30">
        <HeroPhoto src="/photos/home.jpg" position="origin-right object-right md:max-lg:scale-135 lg:object-center" floor="home-floor" />
        <div className="mx-auto w-full max-w-378 px-5 pt-80 pb-14 md:px-10 md:pt-95 md:pb-18 xl:px-15 lg:pt-50 lg:pb-12 short:pt-36">
          <p className="font-sans text-sm text-gold italic">People of Action, District 3820</p>
          <h1 className="mt-5 font-sans text-home font-semibold text-royal lg:mt-4">
            One District. <br />
            One Identity.{" "}
            <span className="title-accent block text-gold">More Service.</span>
          </h1>

          <div className="mt-6 grid gap-9 md:mt-8 lg:mt-10 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
            <div>
              <p className="max-w-171 leading-normal">A digital home for Rotary District 3820, built to connect members, support clubs, and strengthen the people leading service forward.</p>
              <div className="mt-6 flex flex-wrap gap-2.5 lg:mt-5">
                <ButtonLink href="/member-login">Access Member Portal</ButtonLink>
                <ButtonLink href="/nfc-cards" variant="secondary">
                  Learn about NFC cards
                </ButtonLink>
              </div>
            </div>
            <div>
              <dl className="grid grid-cols-2 gap-x-5 gap-y-7 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
                {stats.map((stat) => (
                  <div key={stat.label.join()} className="flex flex-col-reverse justify-end gap-3">
                    <dt className="leading-tight">
                      {stat.label[0]}
                      <br />
                      {stat.label[1]}
                    </dt>
                    <dd className="font-sans text-4xl font-semibold tabular-nums ">{stat.value}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-9 flex flex-wrap gap-x-8 gap-y-4 lg:mt-8 lg:gap-x-6">
                <ArrowLink href="/clubs">Find a Club</ArrowLink>
                <ArrowLink href="/events#upcoming">District Calendar</ArrowLink>
                <ArrowLink href="/resources">Member Resources</ArrowLink>
              </div>
            </div>
          </div>

          <h2 className="mt-11 lg:mt-10">District Programs &amp; Rotary Initiatives</h2>
          <ul className="no-scrollbar -mx-5 mt-5 flex gap-4 overflow-x-auto px-5 md:-mx-10 md:px-10 xl:-mx-15 xl:px-15">
            {programs.map((program) => (
              <li key={program.label} className="shrink-0">
                <Link href={program.href} className="grid h-13.5 w-38 place-items-center bg-mist font-sans text-sm font-medium text-royal transition-colors hover:bg-royal hover:text-white">
                  {program.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <HomeClubs />
      <HomeService />
      <HomeLeadership />
      <HomeMembers />
      <HomeUpdates />
      <HomeJoin />
    </>
  );
}
