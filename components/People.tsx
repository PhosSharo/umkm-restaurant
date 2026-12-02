import Image from "next/image";
import { people } from "@/lib/data";

export default function People() {
  return (
    <section className="bg-paper py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-5">
        <div className="max-w-xl">
          <h2 className="font-display text-4xl font-semibold tracking-tight [font-variation-settings:'SOFT'_100] md:text-5xl">
            {people.title}
          </h2>
          <p className="mt-4 text-lg text-leaf-soft">{people.text}</p>
        </div>
        <div className="mt-10 grid gap-8 md:grid-cols-2">
          {people.members.map((m, i) => (
            <article
              key={m.name}
              className={`flex flex-col gap-5 rounded-[2.5rem] bg-cream p-5 shadow-soft sm:flex-row sm:items-center ${
                i % 2 ? "md:mt-12" : ""
              }`}
            >
              <Image
                src={m.image.src}
                width={m.image.width}
                height={m.image.height}
                alt={m.image.alt}
                sizes="(min-width: 640px) 200px, 90vw"
                className="aspect-[5/6] w-full shrink-0 rounded-[2rem] rounded-tr-[5rem] object-cover sm:w-44"
              />
              <div>
                <h3 className="font-display text-2xl font-semibold">{m.name}</h3>
                <p className="mt-1 inline-block rounded-full bg-lime px-3 py-0.5 text-sm font-bold">{m.role}</p>
                <p className="mt-3 leading-relaxed text-leaf-soft">{m.story}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
