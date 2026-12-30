"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { areas } from "@/data/clubs";
import { announcements, external, nav } from "@/data/site";
import { buttonClass } from "./ui";

function Logo({ onClick }: { onClick?: () => void }) {
  return (
    <Link href="/" onClick={onClick} aria-label="Rotary District 3820 home" className="shrink-0">
      <Image src="/logo.png" alt="Rotary District 3820" width={862} height={325} preload className="h-10 w-auto" />
    </Link>
  );
}

function Announcement() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => setIndex((i) => (i + 1) % announcements.length), 7000);
    return () => clearInterval(timer);
  }, [paused]);

  const item = announcements[index];
  return (
    <p
      className="truncate font-sans text-xs text-black/75"
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <span className="font-medium text-black">{item.label}:</span> <span className="hidden sm:inline">{item.text}</span>{" "}
      <Link href={item.href} className="font-medium text-black underline underline-offset-2">
        <span className="sm:hidden">{item.text}</span>
        <span className="hidden sm:inline">Learn more</span>
      </Link>
    </p>
  );
}

export function Header() {
  const pathname = usePathname();
  const drawer = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState<string | null>("Clubs");
  const close = () => drawer.current?.close();
  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="sticky -top-9 z-40 bg-white/90 backdrop-blur-lg short:static">
      <div className="mx-auto w-full max-w-378 px-5 md:px-10 xl:px-15">
        <div className="flex h-9 items-center justify-between gap-6">
          <Announcement />
          <nav aria-label="District areas" className="hidden lg:block">
            <ul className="flex">
              {areas.map((area) => (
                <li key={area.id}>
                  <Link href={`/clubs?area=${area.id}#directory`} className="squircle block rounded-lg px-1.5 py-1 font-sans text-xs text-slate transition-colors hover:bg-mist hover:text-black">
                    {area.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="flex h-18 items-center justify-between gap-4 lg:h-21">
          <Logo />

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex">
              {nav.map((item) => (
                <li key={item.href} className="group relative" onKeyDown={(e) => e.key === "Escape" && (document.activeElement as HTMLElement | null)?.blur()}>
                  <Link
                    href={item.href}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className="flex h-11 items-center font-sans text-xs whitespace-nowrap text-slate transition-colors hover:text-royal aria-[current=page]:text-royal xl:text-sm"
                  >
                    <span className="border-l border-hairline px-2 py-1 group-first:border-l-0 xl:px-4.5">{item.label}</span>
                  </Link>
                  <ul className="invisible absolute top-full left-0 min-w-56 origin-top scale-97 bg-white p-2 opacity-0 shadow-xl shadow-navy/10 transition duration-150 ease-out-strong group-focus-within:visible group-focus-within:scale-100 group-focus-within:opacity-100 group-hover:visible group-hover:scale-100 group-hover:opacity-100">
                    {item.links.map((link) => (
                      <li key={link.label}>
                        <Link href={link.href} className="squircle block rounded-lg px-2.5 py-2 font-sans text-sm text-black hover:bg-mist hover:text-royal">
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2.5">
            <Link href="/member-login" className={`${buttonClass()} max-md:hidden whitespace-nowrap lg:px-3 lg:text-xs xl:px-4`}>
              Member Login
            </Link>
            <a href={external.join} className={`${buttonClass("secondary")} max-md:hidden whitespace-nowrap lg:px-3 lg:text-xs xl:px-4`}>
              Become a Rotarian
            </a>
            <button type="button" aria-label="Open menu" aria-haspopup="dialog" onClick={() => drawer.current?.showModal()} className="-mr-2.5 grid size-11 place-items-center transition-transform active:scale-95 lg:hidden">
              <svg aria-hidden viewBox="0 0 24 24" fill="none" className="size-6">
                <path d="M3 6.5h18M3 12h18M3 17.5h18" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      <dialog
        ref={drawer}
        aria-label="Menu"
        onClick={(e) => e.target === e.currentTarget && close()}
        className="drawer fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-none w-full max-w-none overscroll-contain bg-white md:w-110"
      >
        <div className="flex min-h-full flex-col px-5 pt-3 pb-5 md:px-8 md:pt-6 md:pb-8">
          <div className="flex items-center justify-between pb-3">
            <Logo onClick={close} />
            <button type="button" aria-label="Close menu" onClick={close} className="-mr-2.5 grid size-11 place-items-center transition-transform active:scale-95">
              <svg aria-hidden viewBox="0 0 24 24" fill="none" className="size-6">
                <path d="m5.5 5.5 13 13m0-13-13 13" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
              </svg>
            </button>
          </div>

          <nav aria-label="Main menu">
            <ul>
              {nav.map((item) => {
                const expanded = open === item.label;
                const id = `menu-${item.href.slice(1)}`;
                return (
                  <li key={item.href} className="border-t border-hairline">
                    <button
                      type="button"
                      aria-expanded={expanded}
                      aria-controls={id}
                      onClick={() => setOpen(expanded ? null : item.label)}
                      className="flex min-h-13 w-full items-center justify-between font-sans text-xl font-semibold tracking-tight text-black/80 aria-expanded:text-royal"
                    >
                      {item.label}
                      <svg aria-hidden viewBox="0 0 20 20" fill="none" className={`size-5 text-slate transition-transform duration-200 ease-out-strong ${expanded ? "rotate-180" : ""}`}>
                        <path d="m5 7.5 5 5 5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </button>
                    <ul id={id} hidden={!expanded} className="grid grid-cols-2 gap-x-4 pb-3">
                      <li>
                        <Link href={item.href} onClick={close} className="flex min-h-11 items-center">
                          Overview
                        </Link>
                      </li>
                      {item.links
                        .filter((link) => link.href !== item.href)
                        .map((link) => (
                          <li key={link.label}>
                            <Link href={link.href} onClick={close} className="flex min-h-11 items-center">
                              {link.label}
                            </Link>
                          </li>
                        ))}
                    </ul>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="mt-auto pt-6">
            <p className="font-sans font-semibold text-royal">Browse by area</p>
            <ul className="grid grid-cols-2 gap-x-4 pb-4">
              {areas.map((area) => (
                <li key={area.id}>
                  <Link href={`/clubs?area=${area.id}#directory`} onClick={close} className="flex min-h-11 items-center text-sm text-slate">
                    {area.name}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="grid grid-cols-2 gap-2.5">
              <Link href="/member-login" onClick={close} className={buttonClass()}>
                Member Login
              </Link>
              <a href={external.join} className={`${buttonClass("secondary")} whitespace-nowrap`}>
                Become a Rotarian
              </a>
            </div>
          </div>
        </div>
      </dialog>
    </header>
  );
}
