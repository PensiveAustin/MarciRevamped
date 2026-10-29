import { site } from "@/content/site";
import { Reveal } from "@/components/Reveal";
import { OfficeHours } from "@/components/OfficeHours";
import { ContactForm } from "@/components/ContactForm";
import { SocialIcon } from "@/components/SocialIcon";

/**
 * Call or Visit: who/where/when on the left (with live hours and social links),
 * an embedded map on the right with a Get Directions button, then the message form.
 */
export function Contact() {
  const c = site.contact;
  return (
    <section id="contact" aria-labelledby="contact-title" className="bg-sand py-24 md:py-32">
      <div className="container-x">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-5">
            <h2 id="contact-title" className="t-h2">
              {c.heading}
            </h2>
            <a href={site.phone.href} className="link hit mt-6 inline-block font-display text-[2.5rem] leading-none tracking-[-0.015em] md:text-[3.25rem]">
              {site.phone.display}
            </a>
            <p className="mt-8 font-semibold">{c.business}</p>
            <address className="mt-1 not-italic text-ink-soft">
              {c.addressLines.map((l) => (
                <span key={l} className="block">
                  {l}
                </span>
              ))}
            </address>
            <div className="mt-10">
              <OfficeHours />
            </div>
            <ul aria-label="Social media" className="mt-10 flex flex-wrap gap-x-7 gap-y-1 border-t border-charcoal/70 pt-4">
              {site.socials.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className="link inline-flex min-h-11 items-center gap-2 font-medium no-underline hover:underline">
                    <SocialIcon name={s.icon} />
                    {s.label}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal variant="wipe" className="lg:col-span-7">
            <div className="relative h-full min-h-[22rem] bg-[#d8d3c6] lg:min-h-[34rem]">
              <iframe title={c.mapTitle} src={c.mapSrc} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="map-tint absolute inset-0 h-full w-full border-0" />
              <a href={c.directionsHref} target="_blank" rel="noopener noreferrer" className="btn btn-paper absolute left-4 top-4">
                Get directions <span aria-hidden="true">→</span>
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </div>
          </Reveal>
        </div>

        <div className="mt-20 grid gap-8 border-t border-charcoal/70 pt-12 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-4">
            <h3 className="t-h2s">{c.form.title}</h3>
            <p className="mt-3 text-ink-soft">
              Prefer to talk? Call <a href={site.phone.href} className="link hit text-charcoal">{site.phone.display}</a>. Appointments outside office hours are available upon request.
            </p>
          </Reveal>
          <Reveal delay={100} className="lg:col-span-7 lg:col-start-6">
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
