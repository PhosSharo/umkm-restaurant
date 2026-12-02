"use client";

import { useState } from "react";
import Image from "next/image";
import { menu, menuCategories, menuIntro, waMessages } from "@/lib/data";
import { rupiah, waLink } from "@/lib/utils";

export default function Menu() {
  const [active, setActive] = useState<(typeof menuCategories)[number]>("Semua");
  const items = active === "Semua" ? menu : menu.filter((m) => m.category === active);

  return (
    <section id="menu" className="bg-lime-soft/70 py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-5">
        <div className="max-w-2xl">
          <h2 className="font-display text-4xl font-semibold tracking-tight [font-variation-settings:'SOFT'_100] md:text-5xl">
            {menuIntro.title}
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-leaf-soft">{menuIntro.text}</p>
        </div>

        <div role="group" aria-label="Filter kategori menu" className="mt-8 flex flex-wrap gap-2">
          {menuCategories.map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={active === c}
              onClick={() => setActive(c)}
              className={`rounded-full px-5 py-2 text-sm font-semibold transition active:scale-[0.97] ${
                active === c ? "bg-leaf text-cream" : "bg-paper shadow-soft hover:bg-white"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((m) => (
            <li key={m.id} className="flex flex-col rounded-[2rem] rounded-tl-[4.5rem] bg-paper p-4 pt-5 shadow-soft">
              <div className="relative">
                <Image
                  src={m.image.src}
                  width={m.image.width}
                  height={m.image.height}
                  alt={m.image.alt}
                  sizes="(min-width: 1024px) 260px, (min-width: 640px) 45vw, 90vw"
                  className="mx-auto aspect-square w-[78%] rounded-full object-cover"
                />
                {m.tag && (
                  <span className="absolute right-1 top-1 rounded-full bg-sambal px-3 py-1 text-xs font-bold text-white">
                    {m.tag}
                  </span>
                )}
              </div>
              <div className="mt-4 flex flex-1 flex-col px-1">
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="font-display text-xl font-semibold leading-tight">{m.name}</h3>
                  <span className="shrink-0 rounded-full bg-lime px-3 py-1 text-sm font-bold">{rupiah(m.price)}</span>
                </div>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-leaf-soft">{m.description}</p>
                <a
                  href={waLink(waMessages.dish(m.name))}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${menuIntro.orderLabel} ${m.name} lewat WhatsApp`}
                  className="mt-4 rounded-full border-2 border-leaf px-4 py-2 text-center text-sm font-bold transition active:scale-[0.97] hover:bg-leaf hover:text-cream"
                >
                  {menuIntro.orderLabel} {m.name}
                </a>
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-8 text-sm text-leaf-soft">{menuIntro.note}</p>
      </div>
    </section>
  );
}
