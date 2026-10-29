import { site } from "@/content/site";
import { Reveal } from "@/components/Reveal";
import { RemotePhoto } from "@/components/RemotePhoto";

/** Profile: portrait wipes in on the left; text, links and the logos from the original sit beside it. */
export function Agent() {
  const a = site.agent;
  return (
    <section aria-labelledby="agent-title" className="py-24 md:py-32">
      <div className="container-x grid items-center gap-12 md:grid-cols-12 md:gap-14">
        <Reveal variant="wipe" className="md:col-span-5 lg:col-span-5">
          <div className="photo relative aspect-[4/5] max-w-md bg-sand md:max-w-none">
            <RemotePhoto
              src={site.images.portrait.src}
              alt={site.images.portrait.alt}
              fill
              sizes="(min-width:1024px) 38vw, (min-width:768px) 42vw, 90vw"
              className="object-cover object-[50%_22%]"
            />
          </div>
        </Reveal>

        <Reveal className="md:col-span-7 lg:col-span-6 lg:col-start-7" delay={150}>
          <p className="eyebrow">{a.tagline}</p>
          <h2 id="agent-title" className="t-h2 mt-4 !text-[clamp(2.5rem,1.6rem+3vw,4.25rem)] !leading-[1.02]">
            {a.heading}
          </h2>
          <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-charcoal/70 pt-6">
            <a href={site.phone.href} className="t-h3 link hit text-charcoal">
              {site.phone.display}
            </a>
            <a href={a.aboutHref} className="link hit font-semibold">
              {a.aboutLabel} <span className="arr" aria-hidden="true">→</span>
            </a>
          </div>
          {/* Logos present on the original page; multiply drops their white backgrounds into the paper. */}
          <ul aria-label="Affiliation logos" className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-rule pt-8">
            {site.logos.map((l) => (
              <li key={l.alt}>
                <RemotePhoto src={l.src} alt={l.alt} width={l.w} height={l.h} unoptimized className="h-14 w-auto mix-blend-multiply" />
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
