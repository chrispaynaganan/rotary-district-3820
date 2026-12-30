import Image from "next/image";
import { external, footerColumns, site, socials } from "@/data/site";
import { SmartLink } from "./ui";

const icons = {
  Facebook: { box: "0 0 14 14", d: "M14 7.04278C14 3.15316 10.866 0 7 0C3.134 0 0 3.15316 0 7.04278C0 10.558 2.55979 13.4717 5.90625 14V9.07858H4.12891V7.04278H5.90625V5.49117C5.90625 3.72607 6.95133 2.75109 8.55025 2.75109C9.31588 2.75109 10.1172 2.88864 10.1172 2.88864V4.62182H9.23453C8.365 4.62182 8.09375 5.16475 8.09375 5.72226V7.04278H10.0352L9.7248 9.07858H8.09375V14C11.4402 13.4717 14 10.558 14 7.04278Z" },
  Instagram: { box: "0 0 14 14", d: "M4 0h6a4 4 0 0 1 4 4v6a4 4 0 0 1-4 4H4a4 4 0 0 1-4-4V4a4 4 0 0 1 4-4Zm0 1.26A2.74 2.74 0 0 0 1.26 4v6A2.74 2.74 0 0 0 4 12.74h6A2.74 2.74 0 0 0 12.74 10V4A2.74 2.74 0 0 0 10 1.26H4ZM7 3.4a3.6 3.6 0 1 1 0 7.2 3.6 3.6 0 0 1 0-7.2Zm0 1.27a2.33 2.33 0 1 0 0 4.66 2.33 2.33 0 0 0 0-4.66Zm3.74-2.25a.84.84 0 1 1 0 1.68.84.84 0 0 1 0-1.68Z" },
  LinkedIn: { box: "0 0 14 14", d: "M12.9637 0H1.03359C0.462109 0 0 0.451172 0 1.00898V12.9883C0 13.5461 0.462109 14 1.03359 14H12.9637C13.5352 14 14 13.5461 14 12.991V1.00898C14 0.451172 13.5352 0 12.9637 0ZM4.15352 11.9301H2.07539V5.24726H4.15352V11.9301ZM3.11445 4.33672C2.44727 4.33672 1.90859 3.79805 1.90859 3.13359C1.90859 2.46914 2.44727 1.93047 3.11445 1.93047C3.77891 1.93047 4.31758 2.46914 4.31758 3.13359C4.31758 3.79531 3.77891 4.33672 3.11445 4.33672ZM11.9301 11.9301H9.85469V8.68164C9.85469 7.90781 9.84101 6.90977 8.77461 6.90977C7.69453 6.90977 7.53047 7.75469 7.53047 8.62695V11.9301H5.45781V5.24726H7.44844V6.16055H7.47578C7.75195 5.63555 8.43008 5.08047 9.43906 5.08047C11.5418 5.08047 11.9301 6.46406 11.9301 8.26328V11.9301Z" },
  YouTube: { box: "0 0 17 12", d: "M16.8307 2.58928C16.8307 2.58928 16.6646 1.41294 16.1533 0.896418C15.5059 0.216607 14.782 0.213274 14.45 0.173285C12.0727 0 8.50332 0 8.50332 0C8.50332 0 4.92734 0 2.55 0.173285C2.21797 0.213274 1.49414 0.216607 0.84668 0.896418C0.335352 1.41294 0.172656 2.58928 0.172656 2.58928C0.172656 2.58928 0 3.97223 0 5.35185V6.64482C0 8.02444 0.169336 9.40739 0.169336 9.40739C0.169336 9.40739 0.335351 10.5837 0.843359 11.1003C1.49082 11.7801 2.34082 11.7567 2.71934 11.83C4.08066 11.96 8.5 12 8.5 12C8.5 12 12.0727 11.9933 14.45 11.8234C14.782 11.7834 15.5059 11.7801 16.1533 11.1003C16.6646 10.5837 16.8307 9.40739 16.8307 9.40739C16.8307 9.40739 17 8.02777 17 6.64482V5.35185C17 3.97223 16.8307 2.58928 16.8307 2.58928ZM6.74356 8.21438V3.41905L11.3355 5.82505L6.74356 8.21438Z" },
};

const legal = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Use", href: "/terms" },
  { label: "Accessibility", href: "/accessibility" },
  { label: "Rotary International", href: external.rotary },
];

export function Footer() {
  const linked = socials.filter((s) => s.url);
  return (
    <footer className="on-navy bg-navy text-white/70">
      <div className="mx-auto w-full max-w-378 px-5 py-10 md:px-10 xl:px-15 lg:pt-8 lg:pb-6">
        <div className="grid gap-10 lg:grid-cols-[13rem_1fr] xl:grid-cols-[13rem_1fr_22rem]">
          <div>
            <Image src="/logo-reversed.png" alt="Rotary District 3820" width={862} height={325} className="h-10 w-auto" />
            <p className="mt-5 max-w-md text-sm text-white/80">Connecting clubs, members, and leaders through one digital home for Rotary service, identity, and district-wide collaboration.</p>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-6 gap-y-9 md:grid-cols-4">
            {footerColumns.map((column) => (
              <div key={column.title}>
                <h2 className="font-sans text-sm font-semibold text-gold">{column.title}</h2>
                <ul className="mt-3">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <SmartLink href={link.href} className="block py-1.5 text-sm transition-colors hover:text-white lg:py-0.5">
                        {link.label}
                      </SmartLink>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>

          <div className="lg:col-start-2 xl:col-start-auto">
            <h2 className="font-sans text-sm font-semibold text-gold">Connect</h2>
            {linked.length > 0 && (
              <ul className="mt-4 flex gap-2">
                {linked.map((social) => (
                  <li key={social.name}>
                    <a href={social.url!} aria-label={`${social.name} page`} className="squircle grid size-11 place-items-center rounded-lg border border-white/30 text-white transition-colors hover:bg-white/10 lg:size-8">
                      <svg aria-hidden viewBox={icons[social.name].box} fill="currentColor" fillRule="evenodd" className="w-3.5">
                        <path d={icons[social.name].d} />
                      </svg>
                    </a>
                  </li>
                ))}
              </ul>
            )}
            <address className="mt-4 space-y-3 text-sm not-italic">
              <p className="italic">Laguna, Infanta, Batangas, Occidental Mindoro, Quezon, Marinduque and Bicolandia</p>
              <p>
                {site.email}
                <br />
                {site.office}
              </p>
            </address>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-4 text-xs md:flex-row md:justify-between">
          <p>© 2026 {site.name}. All rights reserved.</p>
          <ul className="flex flex-wrap gap-x-6 gap-y-3">
            {legal.map((link) => (
              <li key={link.label}>
                <SmartLink href={link.href} className="py-1 transition-colors hover:text-white">
                  {link.label}
                </SmartLink>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
