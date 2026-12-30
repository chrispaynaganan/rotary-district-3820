"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { documents, events, focusAreas, leadership, projects, roles, stories, toolkit, type FocusArea } from "@/data/content";
import { FilterTabs } from "./filter-tabs";
import { ArrowLink, ButtonLink, Column, Columns, ItemTitle, Row, Section, SectionTitle, SmartLink, TextAction, buttonClass } from "./ui";

const heading = "flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between";

export function LeadershipList() {
  const years = Object.keys(leadership);
  const [year, setYear] = useState(years[0]);
  return (
    <>
      <div className={heading}>
        <SectionTitle>District leadership</SectionTitle>
        <FilterTabs label="Rotary year" options={years} value={year} onChange={setYear} />
      </div>
      <ul className="mt-6 lg:mt-10">
        {roles.map((role) => (
          <Row key={role.title} title={role.title} detail={role.detail} meta={leadership[year][role.title] ?? "To be confirmed"} />
        ))}
      </ul>
    </>
  );
}

const projectFilters = ["All projects", "Looking for partners", "Completed"] as const;

export function ServiceExplorer() {
  const [status, setStatus] = useState<(typeof projectFilters)[number]>("All projects");
  const [focus, setFocus] = useState<FocusArea | null>(null);
  const shown = projects.filter((p) => (status === "All projects" || p.status === status) && (!focus || p.focus === focus));

  return (
    <>
      <Section id="focus" className="grid gap-8 lg:grid-cols-[1fr_1.75fr] lg:gap-24">
        <div>
          <SectionTitle>Seven areas where Rotary works</SectionTitle>
          <p className="mt-6 max-w-prose leading-normal">Global grants must fit one of these, and most club projects do too. Choose one to see its projects.</p>
        </div>
        <ul>
          {focusAreas.map((area) => (
            <li key={area} className="border-b border-hairline">
              <a href="#projects" onClick={() => { setFocus(area); setStatus("All projects"); }} className="group flex min-h-16 items-center justify-between gap-6 py-4 lg:min-h-17">
                <ItemTitle>{area}</ItemTitle>
                <span className="shrink-0 font-sans text-sm font-medium text-slate transition-colors group-hover:text-royal">View projects</span>
              </a>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="projects" flush>
        <div className={heading}>
          <SectionTitle>District projects</SectionTitle>
          <FilterTabs label="Project status" options={projectFilters} value={status} onChange={setStatus} />
        </div>
        {focus && (
          <p className="mt-6 flex flex-wrap items-center gap-4">
            Showing {focus.toLowerCase()}
            <button type="button" onClick={() => setFocus(null)} className={buttonClass("secondary")}>
              Show every area
            </button>
          </p>
        )}
        {shown.length === 0 ? (
          <div className="mt-8 space-y-4 border-t border-hairline pt-6">
            <p>No projects here yet. If your club has one, add it.</p>
            <ButtonLink href="/submit/project">Submit a project</ButtonLink>
          </div>
        ) : (
          <ul className={`mt-8 grid gap-8 lg:mt-10 ${shown.length === 3 ? "md:grid-cols-2 lg:grid-cols-[1.5fr_1fr]" : "md:grid-cols-2"}`}>
            {shown.map((project, i) => (
              <li key={project.title} className={shown.length === 3 && i === 0 ? "flex flex-col md:col-span-2 lg:col-span-1 lg:row-span-2" : ""}>
                <div className={`relative ${shown.length === 3 && i === 0 ? "aspect-3/2 lg:aspect-auto lg:flex-1" : shown.length === 3 ? "aspect-3/2 lg:aspect-2/1" : "aspect-3/2"}`}>
                  <Image src={project.photo} alt={project.alt} fill sizes="(min-width: 64rem) 60vw, 100vw" className="object-cover" />
                </div>
                <div className="mt-5 space-y-1.5">
                  <ItemTitle>{project.title}</ItemTitle>
                  <p>
                    {project.focus}. {project.note}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        )}
      </Section>
    </>
  );
}

const eventFilters = ["All", "Training", "Youth", "Conference", "Club events"] as const;

export function EventList() {
  const [type, setType] = useState<(typeof eventFilters)[number]>("All");
  const shown = events.filter((event) => type === "All" || event.type === type);
  return (
    <>
      <div className={heading}>
        <SectionTitle>Upcoming events</SectionTitle>
        <FilterTabs label="Event type" options={eventFilters} value={type} onChange={setType} />
      </div>
      <div className="mt-6 lg:mt-10">
        {shown.map((event) => (
          <details key={event.title} className="group border-b border-hairline">
            <summary className="grid cursor-pointer list-none grid-cols-[1fr_auto] items-center gap-x-5 gap-y-2 py-5 lg:grid-cols-12 lg:gap-x-8 lg:py-6.5 [&::-webkit-details-marker]:hidden">
              <span className="lg:col-span-4">
                <ItemTitle as="p">{event.title}</ItemTitle>
              </span>
              <span className="col-span-2 row-start-2 lg:col-span-5 lg:row-start-auto">{event.detail}</span>
              <span className="col-span-2 row-start-3 text-sm text-slate lg:col-span-2 lg:row-start-auto lg:text-base">{event.date ?? "Date to confirm"}</span>
              <span className="col-start-2 row-start-1 text-right font-sans text-sm font-medium text-royal lg:col-start-auto lg:row-start-auto">
                <span className="group-open:hidden">Details</span>
                <span className="hidden group-open:inline">Close</span>
              </span>
            </summary>
            <div className="pb-6 lg:grid lg:grid-cols-12 lg:gap-x-8">
              <p className="max-w-prose leading-normal lg:col-span-6 lg:col-start-5">{event.more} The date, venue and fee will be posted here.</p>
            </div>
          </details>
        ))}
        {shown.length === 0 && (
          <div className="space-y-4 border-t border-hairline pt-6">
            <p>No {type.toLowerCase()} listed yet. If your club is hosting one, send it in.</p>
            <ButtonLink href="/submit/event">Submit an event</ButtonLink>
          </div>
        )}
      </div>
    </>
  );
}

const docFilters = ["All", "Forms", "Templates", "Policies"] as const;

export function DocumentList() {
  const [type, setType] = useState<(typeof docFilters)[number]>("All");
  const [q, setQ] = useState("");
  const shown = documents.filter((d) => (type === "All" || d.type === type) && `${d.title} ${d.detail}`.toLowerCase().includes(q.toLowerCase().trim()));
  return (
    <>
      <div className={heading}>
        <SectionTitle>Forms and downloads</SectionTitle>
        <FilterTabs label="Document type" options={docFilters} value={type} onChange={setType} />
      </div>
      <label htmlFor="doc-search" className="sr-only">
        Search forms, guides and policies
      </label>
      <input id="doc-search" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search forms, guides and policies" className="squircle mt-6 min-h-12 w-full rounded-xl border border-black bg-white px-4 text-base text-black placeholder:text-slate md:w-105" />
      <ul className="mt-4 lg:mt-6" aria-live="polite">
        {shown.map((d) => (
          <Row
            key={d.title}
            title={d.title}
            detail={d.detail}
            meta={d.file ? d.format : `${d.format}, not uploaded yet`}
            action={
              d.file && (
                <TextAction href={d.file} label={`Open ${d.title}`}>
                  {d.format === "Online form" ? "Open form" : "Download"}
                </TextAction>
              )
            }
          />
        ))}
        {shown.length === 0 && <li className="border-t border-hairline py-6">Nothing matches that. Try a shorter word, or choose All.</li>}
      </ul>
    </>
  );
}

const toolkitKey = "district-3820-toolkit";

export function OfficerToolkit() {
  const names = Object.keys(toolkit);
  const [role, setRole] = useState(names[0]);
  const [done, setDone] = useState<string[]>([]);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(toolkitKey) ?? "[]");
      // Saved ticks only exist in the browser, so they load after the first render.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      if (Array.isArray(saved)) setDone(saved);
    } catch {}
  }, []);

  function toggle(key: string) {
    const next = done.includes(key) ? done.filter((k) => k !== key) : [...done, key];
    setDone(next);
    try {
      localStorage.setItem(toolkitKey, JSON.stringify(next));
    } catch {}
  }

  return (
    <>
      <div className={heading}>
        <SectionTitle>Your year as an officer</SectionTitle>
        <FilterTabs label="Officer role" options={names} value={role} onChange={setRole} />
      </div>
      <div className="mt-6 lg:mt-10">
        <Columns>
          {toolkit[role].map(({ quarter, tasks }) => (
            <Column key={quarter}>
              <ItemTitle>{quarter}</ItemTitle>
              <ul>
                {tasks.map((task) => {
                  const key = `${role}/${quarter}/${task}`;
                  return (
                    <li key={key}>
                      <label className="flex min-h-11 cursor-pointer items-start gap-3 py-2 lg:min-h-9 lg:py-1.5">
                        <input type="checkbox" checked={done.includes(key)} onChange={() => toggle(key)} className="peer mt-0.5 size-5 shrink-0 accent-royal" />
                        <span className="peer-checked:text-slate peer-checked:line-through">{task}</span>
                      </label>
                    </li>
                  );
                })}
              </ul>
            </Column>
          ))}
        </Columns>
      </div>
      <p className="mt-6 text-sm text-slate">Your ticks are saved on this device only.</p>
      <div className="no-print mt-5 flex flex-wrap gap-2.5">
        <ButtonLink href="/rotary-year.ics">Save key dates</ButtonLink>
        <button type="button" onClick={() => window.print()} className={buttonClass("secondary")}>
          Print the checklist
        </button>
      </div>
    </>
  );
}

const newsFilters = ["All", "Announcements", "Club stories"] as const;

export function NewsList() {
  const [type, setType] = useState<(typeof newsFilters)[number]>("All");
  const shown = stories.slice(1).filter((s) => type === "All" || s.type === type);
  const pictured = shown.filter((s) => s.photo);
  return (
    <>
      <div className={heading}>
        <SectionTitle>Latest news</SectionTitle>
        <FilterTabs label="News type" options={newsFilters} value={type} onChange={setType} />
      </div>
      <ul className="mt-8 grid gap-8 md:grid-cols-2 lg:mt-10">
        {pictured.map((story) => (
          <li key={story.slug}>
            <SmartLink href={`/news/${story.slug}`} className="group block">
              <span className="relative block aspect-8/5 overflow-hidden">
                <Image src={story.photo!} alt={story.alt!} fill sizes="(min-width: 48rem) 50vw, 100vw" className="object-cover" />
              </span>
              <span className="mt-5 block font-sans text-xl font-semibold tracking-tight text-royal underline-offset-4 group-hover:underline lg:text-item">{story.title}</span>
              <span className="mt-1.5 block">{story.type}</span>
            </SmartLink>
          </li>
        ))}
      </ul>
      <ul className="mt-6">
        {shown
          .filter((s) => !s.photo)
          .map((story) => (
            <Row
              key={story.slug}
              title={story.title}
              detail={story.type}
              meta={story.date ?? "Date to confirm"}
              action={
                <TextAction href={`/news/${story.slug}`} label={`Read ${story.title}`}>
                  Read
                </TextAction>
              }
            />
          ))}
      </ul>
      <div className="mt-8">
        <ArrowLink href="/submit/story">Submit a story from your club</ArrowLink>
      </div>
    </>
  );
}
