import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

const base =
  "inline-flex min-h-11 items-center justify-center rounded-xl squircle px-4.5 font-sans text-sm text-black transition duration-150 ease-out-strong active:scale-97 lg:min-h-9 lg:px-4";

const styles = {
  primary: "border border-gold-deep/60 bg-gold hover:bg-gold-deep",
  secondary: "border border-black bg-white hover:bg-mist",
};

export function buttonClass(variant: keyof typeof styles = "primary") {
  return `${base} ${styles[variant]}`;
}

const tab = { target: "_blank", rel: "noopener" };

/** Tells screen reader users before they leave the page. */
const TabHint = () => <span className="sr-only"> (opens in a new tab)</span>;

export function ButtonLink({ variant = "primary", href, newTab, children }: { variant?: keyof typeof styles; href: string; newTab?: boolean; children: ReactNode }) {
  return (
    <SmartLink href={href} {...(newTab && tab)} className={buttonClass(variant)}>
      {children}
      {newTab && <TabHint />}
    </SmartLink>
  );
}

function isPlain(href: string) {
  return href.startsWith("http") || href.endsWith(".ics");
}

/** Next.js link for pages, plain anchor for other sites and files. */
export function SmartLink({ href, ...props }: ComponentProps<"a"> & { href: string }) {
  return isPlain(href) ? <a href={href} {...props} /> : <Link href={href} {...props} />;
}

export function ArrowLink({ href, newTab, children }: { href: string; newTab?: boolean; children: ReactNode }) {
  return (
    <SmartLink href={href} {...(newTab && tab)} className="group -my-2 inline-flex items-center gap-2 py-2 underline-offset-4 hover:underline">
      {children}
      {newTab && <TabHint />}
      <svg
        aria-hidden
        viewBox="0 0 12 12"
        fill="none"
        className="size-3 transition-transform duration-200 ease-out-strong group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
      >
        <path d="M2.8.75h8.45V9.2M11.1.9.75 11.25" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </SmartLink>
  );
}

export function Section({
  id,
  navy,
  flush,
  className = "",
  children,
}: {
  id?: string;
  navy?: boolean;
  /** Removes the top padding when the section above is also white. */
  flush?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className={`${navy ? "on-navy bg-navy text-white/80" : ""} ${flush ? "" : "pt-16 md:pt-20 lg:pt-28"} pb-16 md:pb-20 lg:pb-28`}>
      <div className={`mx-auto w-full max-w-378 px-5 md:px-10 xl:px-15 ${className}`}>{children}</div>
    </section>
  );
}

export function SectionTitle({ children, light, className = "" }: { children: ReactNode; light?: boolean; className?: string }) {
  return <h2 className={`font-sans text-section font-semibold ${light ? "text-white" : "text-royal"} ${className}`}>{children}</h2>;
}

export function ItemTitle({ children, gold, as: Tag = "h3" }: { children: ReactNode; gold?: boolean; as?: "h3" | "h4" | "p" }) {
  return <Tag className={`font-sans text-xl font-semibold tracking-tight lg:text-item ${gold ? "text-gold" : "text-royal"}`}>{children}</Tag>;
}

/** Four columns split by hairlines on desktop, two on tablet, stacked on mobile. */
export function Columns({ children, count = 4 }: { children: ReactNode; count?: 2 | 3 | 4 }) {
  const cols = { 2: "md:grid-cols-2 lg:gap-x-16", 3: "lg:grid-cols-3", 4: "md:grid-cols-2 lg:grid-cols-4" }[count];
  return <div className={`grid gap-x-8 ${cols}`}>{children}</div>;
}

export function Column({ children }: { children: ReactNode }) {
  return <div className="flex flex-col items-start gap-3 border-t border-hairline py-6 md:pb-8 lg:border-t-0 lg:border-l lg:py-0 lg:pl-8 lg:first:border-l-0 lg:first:pl-0">{children}</div>;
}

export function Row({ title, detail, meta, action }: { title: string; detail: ReactNode; meta: ReactNode; action?: ReactNode }) {
  return (
    <li className="grid grid-cols-[1fr_auto] items-center gap-x-5 gap-y-2 border-b border-hairline py-5 lg:grid-cols-12 lg:gap-x-8 lg:py-6.5">
      <div className="lg:col-span-4">
        <ItemTitle>{title}</ItemTitle>
      </div>
      <p className="col-span-2 row-start-2 lg:col-span-5 lg:row-start-auto">{detail}</p>
      <p className="col-span-2 row-start-3 text-sm text-slate lg:col-span-2 lg:row-start-auto lg:text-base">{meta}</p>
      <div className="col-start-2 row-start-1 text-right font-sans text-sm font-medium text-royal lg:col-start-auto lg:row-start-auto">{action}</div>
    </li>
  );
}

export function TextAction({ href, children, label }: { href: string; children: ReactNode; label?: string }) {
  return (
    <SmartLink href={href} aria-label={label} className="-m-3 inline-block p-3 underline-offset-4 hover:underline">
      {children}
    </SmartLink>
  );
}

/** Label and text pairs on navy, split by faint rules. */
export function NavyList({ items }: { items: { title: string; text: string }[] }) {
  return (
    <dl>
      {items.map((item) => (
        <div key={item.title} className="grid gap-2 border-t border-white/20 py-6 md:grid-cols-[15rem_1fr] md:gap-8">
          <dt className="font-sans text-xl font-semibold tracking-tight text-gold lg:text-item">{item.title}</dt>
          <dd className="leading-normal">{item.text}</dd>
        </div>
      ))}
    </dl>
  );
}
