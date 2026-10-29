import type { ReactNode } from "react";
import { site } from "@/content/site";
import { Reveal } from "@/components/Reveal";
import { RemotePhoto } from "@/components/RemotePhoto";

/** The original sentence with its two facts set in heavier type; the year stays attached to the claim. */
function Lead({ parts }: { parts: readonly string[] }): ReactNode {
  return parts.map((part, k) =>
    k % 2 === 1 ? (
      <strong key={part} className="whitespace-nowrap font-semibold text-[#d9e6cf]">
        {part}
      </strong>
    ) : (
      part
    ),
  );
}

/**
 * Deep-green band. The first entry is a feature (large image + large sentence);
 * the other two sit side by side below as image-and-text pairs, so the section
 * is not just three identical columns.
 */
export function GetItSold() {
  const c = site.getItSold;
  const [feature, ...rest] = c.entries;
  return (
    <section aria-labelledby="sold-title" className="on-dark bg-moss-deep py-24 text-paper md:py-32">
      <div className="container-x">
        <h2 id="sold-title" className="t-h2">
          {c.heading}
        </h2>

        <div className="mt-12 grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <Reveal variant="wipe" className="lg:col-span-4">
            <div className="photo relative aspect-square bg-charcoal">
              <RemotePhoto src={feature.image.src} alt={feature.image.alt} fill unoptimized sizes="(min-width:1024px) 30vw, 90vw" className="object-cover" />
            </div>
          </Reveal>
          <Reveal className="lg:col-span-7 lg:col-start-6" delay={120}>
            <h3 className="eyebrow">{feature.title}</h3>
            <p className="mt-4 font-display text-[1.875rem] leading-[1.18] tracking-[-0.015em] md:text-[2.75rem]">
              {feature.leadParts && <Lead parts={feature.leadParts} />}
            </p>
            <p className="mt-6 max-w-xl text-paper/80">{feature.body}</p>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-12 border-t border-paper/25 pt-12 md:grid-cols-2 md:gap-14">
          {rest.map((e, i) => (
            <Reveal key={e.title} delay={i * 120} className="flex items-start gap-6">
              <div className="photo relative aspect-square w-28 shrink-0 bg-charcoal sm:w-40">
                <RemotePhoto src={e.image.src} alt={e.image.alt} fill unoptimized sizes="160px" className="object-cover" />
              </div>
              <div>
                <h3 className="t-h3">{e.title}</h3>
                <p className="mt-3 max-w-sm text-paper/80">{e.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
