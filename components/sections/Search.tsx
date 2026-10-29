import { site } from "@/content/site";
import { Reveal } from "@/components/Reveal";
import { RemotePhoto } from "@/components/RemotePhoto";

/**
 * Search Listings: the original's fields (Location, Type, Sort By, Bedrooms,
 * Baths, Min Price, Max Price, Search Now) as a native GET form that opens the
 * live listings page with the chosen filters in the URL. No JavaScript needed.
 * Sits on a darkened photo (the original's banner if provided, else the first
 * gallery photo) with a gentle scroll parallax.
 */
export function Search() {
  const s = site.search;
  const banner = site.images.searchBanner ?? site.gallery[0];
  const p = s.params;
  const count = (id: string, name: string, label: string) => (
    <div className="col-span-2 min-[400px]:col-span-1">
      <label htmlFor={id} className="field-label">
        {label}
      </label>
      <select id={id} name={name} className="input" defaultValue="">
        <option value="">Any Number</option>
        {s.options.counts.map((n) => (
          <option key={n} value={n.replace("+", "")}>
            {n}
          </option>
        ))}
      </select>
    </div>
  );

  return (
    <section id="find" aria-labelledby="find-title" className="on-dark relative isolate overflow-hidden bg-moss-deep text-paper">
      {banner && (
        <div aria-hidden="true" className="absolute inset-0 -z-10 overflow-hidden">
          <div className="parallax-img absolute inset-x-0 -inset-y-[8%]">
            <RemotePhoto src={banner.src} alt="" fill unoptimized sizes="100vw" className="object-cover" loading="lazy" />
          </div>
          <div className="banner-scrim absolute inset-0" />
        </div>
      )}

      <div className="container-x grid gap-12 py-24 md:py-32 lg:grid-cols-12 lg:items-center lg:gap-14">
        <Reveal className="lg:col-span-5">
          <h2 id="find-title" className="t-h2 !text-[clamp(2.25rem,1.5rem+2.6vw,3.75rem)]">
            {s.heading}
          </h2>
        </Reveal>

        <Reveal delay={120} className="lg:col-span-6 lg:col-start-7">
          <form action={s.actionHref} method="get" aria-labelledby="search-form-title" className="on-light bg-paper p-6 sm:p-8">
            <h3 id="search-form-title" className="t-h3">
              {s.formTitle}
            </h3>
            <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-5">
              <div className="col-span-2">
                <label htmlFor="sf-location" className="field-label">
                  Location
                </label>
                <input id="sf-location" name={p.location} type="text" autoComplete="off" placeholder="Any" className="input" />
              </div>
              <div className="col-span-2">
                <label htmlFor="sf-type" className="field-label">
                  Type
                </label>
                <select id="sf-type" name={p.type} className="input" defaultValue="">
                  <option value="">Any</option>
                  {s.options.types.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>
              <div className="col-span-2">
                <label htmlFor="sf-sort" className="field-label">
                  Sort By
                </label>
                <select id="sf-sort" name={p.sort} className="input" defaultValue="">
                  <option value="">Default</option>
                  {s.options.sorts.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>
              {count("sf-beds", p.beds, "Bedrooms")}
              {count("sf-baths", p.baths, "Baths")}
              <div>
                <label htmlFor="sf-min" className="field-label">
                  Min Price
                </label>
                <input id="sf-min" name={p.min} type="text" inputMode="numeric" pattern="[0-9]*" placeholder="No min" className="input" />
              </div>
              <div>
                <label htmlFor="sf-max" className="field-label">
                  Max Price
                </label>
                <input id="sf-max" name={p.max} type="text" inputMode="numeric" pattern="[0-9]*" placeholder="No max" className="input" />
              </div>
              <button type="submit" className="btn btn-primary col-span-2 mt-1">
                {s.submitLabel}
              </button>
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
