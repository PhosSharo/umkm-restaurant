import Image from "next/image";
import { about } from "@/lib/data";

export default function About() {
  return (
    <section id="cerita" className="py-16 md:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 md:grid-cols-[0.85fr_1fr] md:gap-16">
        <div className="relative mx-auto w-full max-w-sm md:max-w-none">
          <div aria-hidden className="absolute -bottom-4 -left-4 h-full w-full rounded-[3rem] rounded-br-[8rem] bg-lime" />
          <Image
            src={about.image.src}
            width={about.image.width}
            height={about.image.height}
            alt={about.image.alt}
            sizes="(min-width: 768px) 440px, 90vw"
            className="relative aspect-[9/11] w-full rounded-[3rem] rounded-br-[8rem] object-cover"
          />
        </div>
        <div>
          <h2 className="font-display text-4xl font-semibold leading-[1.1] tracking-tight [font-variation-settings:'SOFT'_100] md:text-5xl">
            {about.title}
          </h2>
          <div className="mt-6 space-y-4 text-lg leading-relaxed text-leaf-soft">
            {about.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <ul className="mt-8 grid gap-4 sm:grid-cols-3">
            {about.principles.map((p) => (
              <li key={p.title} className="rounded-3xl bg-paper p-4 shadow-soft">
                <h3 className="font-display text-lg font-semibold leading-tight">{p.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-leaf-soft">{p.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
