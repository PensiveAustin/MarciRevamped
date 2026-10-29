import Link from "next/link";
import { site } from "@/content/site";

export function Footer() {
  return (
    <footer className="on-dark bg-charcoal text-[#c9cfc3]">
      <div className="container-x grid gap-10 py-12 md:grid-cols-12">
        <div className="md:col-span-5 lg:col-span-5">
          <Link href="/" className="inline-block py-1 font-display text-2xl text-paper">
            {site.name}
          </Link>
          <p className="mt-1 text-sm">{site.brokerage}</p>
          <p className="mt-4 text-sm">
            {site.contact.addressLines[0]}, {site.contact.addressLines[1]}
          </p>
        </div>
        <nav aria-label="Footer" className="md:col-span-3 md:col-start-6 lg:col-start-7">
          <ul className="text-[0.9375rem]">
            {site.nav.map((item) => (
              <li key={item.label}>
                <a href={item.href} className="link block py-2">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <p className="md:col-span-3 md:text-right">
          <a href={site.phone.href} className="link hit whitespace-nowrap text-paper">
            {site.phone.display}
          </a>
        </p>
      </div>
      <div className="border-t border-white/15">
        <div className="container-x flex flex-wrap items-center justify-between gap-3 py-5 text-sm">
          <p>{site.copyright}</p>
          <a href="#main" className="link hit">
            Back to top
          </a>
        </div>
      </div>
    </footer>
  );
}
