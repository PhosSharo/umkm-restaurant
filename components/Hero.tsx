import Image from "next/image";
import { hero, waMessages } from "@/lib/data";
import { waLink } from "@/lib/utils";

export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden">
      {/* lime sweep behind the plate */}
      <div
        aria-hidden
        className="absolute -right-24 top-24 -z-10 h-[34rem] w-[34rem] rounded-full bg-lime md:-right-40 md:top-10 md:h-[52rem] md:w-[52rem]"
      />
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 pb-16 pt-8 md:grid-cols-[1.05fr_1fr] md:gap-6 md:pb-24 md:pt-14">
        <div className="reveal">
          <p className="inline-flex items-center gap-2 rounded-full bg-paper px-4 py-2 text-sm font-semibold shadow-soft">
            <span className="h-2.5 w-2.5 rounded-full bg-leaf" aria-hidden />
            {hero.badge}
          </p>
          <h1 className="mt-6 font-display text-5xl font-semibold leading-[1.02] tracking-tight [font-variation-settings:'SOFT'_100] sm:text-6xl lg:text-7xl">
            {hero.title}
          </h1>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-leaf-soft">{hero.subtitle}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={waLink(waMessages.order)}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-leaf px-7 py-3.5 font-semibold text-cream transition active:scale-[0.97] hover:bg-leaf/90"
            >
              {hero.primaryCta}
            </a>
            <a
              href="#menu"
              className="rounded-full bg-paper px-7 py-3.5 font-semibold shadow-soft transition active:scale-[0.97] hover:bg-white"
            >
              {hero.secondaryCta}
            </a>
          </div>
          <ul className="mt-10 grid gap-2 text-sm font-medium text-leaf-soft sm:grid-cols-1">
            {hero.facts.map((f) => (
              <li key={f} className="flex items-center gap-2.5">
                <svg viewBox="0 0 20 20" className="h-5 w-5 shrink-0" aria-hidden>
                  <circle cx="10" cy="10" r="10" fill="var(--color-lime)" />
                  <path d="M5.5 10.5l3 3 6-6.5" fill="none" stroke="var(--color-leaf)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                {f}
              </li>
            ))}
          </ul>
        </div>

        <div className="reveal reveal-2 relative mx-auto w-full max-w-md md:max-w-none">
          <div className="rounded-full bg-paper p-3 shadow-soft md:p-4">
            <Image
              src={hero.image.src}
              width={hero.image.width}
              height={hero.image.height}
              alt={hero.image.alt}
              priority
              sizes="(min-width: 768px) 520px, 90vw"
              className="aspect-square w-full rounded-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
