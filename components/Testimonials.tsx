import Image from "next/image";
import { testimonials } from "@/lib/data";

export default function Testimonials() {
  return (
    <section id="testimoni" className="py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-5">
        <h2 className="max-w-xl font-display text-4xl font-semibold tracking-tight [font-variation-settings:'SOFT'_100] md:text-5xl">
          {testimonials.title}
        </h2>
        <ul className="mt-10 grid gap-8 md:grid-cols-3">
          {testimonials.items.map((t, i) => (
            <li key={t.name} className={i === 1 ? "md:translate-y-8" : ""}>
              <figure className="relative">
                <blockquote className="relative rounded-[2rem] rounded-bl-md bg-lime-soft p-6 text-lg leading-relaxed shadow-soft">
                  “{t.quote}”
                </blockquote>
                <figcaption className="mt-5 flex items-center gap-3 pl-2">
                  <Image
                    src={t.image.src}
                    width={t.image.width}
                    height={t.image.height}
                    alt={t.image.alt}
                    className="h-14 w-14 rounded-full object-cover ring-4 ring-paper"
                  />
                  <div>
                    <div className="font-display text-lg font-semibold leading-tight">{t.name}</div>
                    <div className="text-sm text-leaf-soft">{t.detail}</div>
                  </div>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
