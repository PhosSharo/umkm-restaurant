import { location, site, waMessages } from "@/lib/data";
import { waLink } from "@/lib/utils";

export default function Location() {
  return (
    <section id="lokasi" className="bg-lime py-16 md:py-24">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 md:grid-cols-2">
        <div>
          <h2 className="font-display text-4xl font-semibold tracking-tight [font-variation-settings:'SOFT'_100] md:text-5xl">
            {location.title}
          </h2>
          <p className="mt-4 max-w-md text-lg leading-relaxed">{location.text}</p>

          <address className="mt-6 not-italic text-lg font-semibold leading-snug">
            {site.address.map((l) => (
              <span key={l} className="block">{l}</span>
            ))}
          </address>

          <div className="mt-6 max-w-sm rounded-3xl bg-paper p-5 shadow-soft">
            <dl className="divide-y divide-leaf/10">
              {location.hours.map((h) => (
                <div key={h.day} className="flex justify-between gap-4 py-2 first:pt-0 last:pb-0">
                  <dt className="font-semibold">{h.day}</dt>
                  <dd>{h.time}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-3 text-sm text-leaf-soft">{location.hoursNote}</p>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={waLink(waMessages.reserve)}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-leaf px-6 py-3 font-semibold text-cream transition active:scale-[0.97] hover:bg-leaf/90"
            >
              {location.reserveLabel}
            </a>
            <a
              href={location.directionsHref}
              className="rounded-full bg-paper px-6 py-3 font-semibold shadow-soft transition active:scale-[0.97] hover:bg-white"
            >
              {location.directionsLabel}
            </a>
          </div>
        </div>

        <div className="overflow-hidden rounded-[2.5rem] rounded-tr-[7rem] bg-paper shadow-soft">
          {location.mapEmbedSrc ? (
            <iframe
              title={location.mapTitle}
              src={location.mapEmbedSrc}
              loading="lazy"
              className="h-full min-h-80 w-full border-0"
            />
          ) : (
            <div
              role="img"
              aria-label={location.mapTitle}
              className="grid h-full min-h-80 place-items-center bg-[radial-gradient(circle_at_1px_1px,rgb(31_61_34/0.15)_1.5px,transparent_0)] [background-size:22px_22px] p-8 text-center"
            >
              <div>
                <svg viewBox="0 0 24 24" className="mx-auto h-12 w-12" aria-hidden>
                  <path d="M12 22s7-6.2 7-12a7 7 0 10-14 0c0 5.8 7 12 7 12z" fill="var(--color-sambal)" />
                  <circle cx="12" cy="10" r="2.6" fill="white" />
                </svg>
                <p className="mt-3 font-semibold">{location.mapPlaceholder}</p>
                <p className="text-sm text-leaf-soft">{site.addressShort}</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
