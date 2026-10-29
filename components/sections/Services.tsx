import { site } from "@/content/site";
import { Reveal } from "@/components/Reveal";
import { RemotePhoto } from "@/components/RemotePhoto";

/** Ruled rows: a large photograph wipes in beside each service. No cards, numerals or icons. */
export function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="py-24 md:py-32">
      <div className="container-x">
        <h2 id="services-title" className="t-h2">
          {site.servicesHeading}
        </h2>
        <div className="mt-12 border-t border-charcoal/70">
          {site.services.map((s) => (
            <article key={s.title} className="grid items-center gap-6 border-b border-rule py-10 md:grid-cols-12 md:gap-14 md:py-14">
              <Reveal variant="wipe" className="md:col-span-6">
                <div className="photo relative aspect-[2/1] bg-sand">
                  <RemotePhoto src={s.image.src} alt={s.image.alt} fill unoptimized sizes="(min-width:768px) 50vw, 90vw" className="object-cover" />
                </div>
              </Reveal>
              <Reveal delay={120} className="md:col-span-5 md:col-start-8">
                <h3 className="t-h3 !text-[1.75rem] md:!text-[2rem]">{s.title}</h3>
                <p className="mt-4 max-w-md text-ink-soft">{s.body}</p>
              </Reveal>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
