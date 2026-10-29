import type { CSSProperties } from "react";
import { site } from "@/content/site";
import { RemotePhoto } from "@/components/RemotePhoto";
import { OpenStatus } from "@/components/OpenStatus";

const d = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

/**
 * Photograph-first opening: the photo fills the screen, the header floats over it,
 * and the title/actions/contact details are anchored in the bottom third where a
 * scrim keeps them legible over any image. If the photo fails the deep-green
 * background shows instead, so the paper-coloured text is never left unreadable.
 */
export function Hero() {
  const [line1, line2] = site.hero.heading;
  const c = site.contact;
  return (
    <section aria-labelledby="hero-title" className="on-dark relative isolate flex h-[100svh] max-h-[980px] min-h-[640px] flex-col justify-end overflow-hidden bg-moss-deep text-paper">
      <div className="hero-zoom absolute inset-0 -z-20">
        <RemotePhoto src={site.images.hero.src} alt={site.images.hero.alt} fill priority sizes="100vw" className="object-cover" />
      </div>
      <div className="hero-scrim absolute inset-0 -z-10" aria-hidden="true" />

      <div className="container-x pb-10 pt-32 md:pb-14">
        <div className="grid items-end gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="eyebrow enter" style={d(0)}>
              {site.eyebrow}
            </p>
            <h1 id="hero-title" className="t-hero enter mt-5" style={d(90)}>
              <span className="block">{line1}</span> <span className="block">{line2}</span>
            </h1>
            <div className="enter mt-8 flex flex-wrap items-center gap-3" style={d(200)}>
              <a href={site.phone.href} className="btn btn-paper">
                {site.hero.callLabel}
              </a>
              <a href="#find" className="btn btn-outline-light">
                {site.search.heading} <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>

          {/* Practical details, set like a gallery label. Desktop only; phones get one line below. */}
          <dl className="enter hidden border-t border-paper/35 text-[0.9375rem] lg:col-span-4 lg:col-start-9 lg:block" style={d(300)}>
            <div className="flex gap-6 border-b border-paper/25 py-3">
              <dt className="eyebrow w-14 shrink-0 pt-0.5">Visit</dt>
              <dd>
                {c.addressLines[0]}
                <br />
                {c.addressLines[1]}
              </dd>
            </div>
            <div className="flex gap-6 border-b border-paper/25 py-3">
              <dt className="eyebrow w-14 shrink-0 pt-0.5">Call</dt>
              <dd>
                <a href={site.phone.href} className="link hit">
                  {site.phone.display}
                </a>
              </dd>
            </div>
            <div className="flex gap-6 py-3">
              <dt className="eyebrow w-14 shrink-0 pt-0.5">Hours</dt>
              <dd>
                {c.hours}
                <br />
                <OpenStatus className="mt-1 text-paper/90" />
              </dd>
            </div>
          </dl>
        </div>
        <p className="enter mt-8 flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-paper/35 pt-4 text-[0.9375rem] lg:hidden" style={d(300)}>
          <span>Pahrump, Nevada</span>
          <OpenStatus />
        </p>
      </div>
    </section>
  );
}
