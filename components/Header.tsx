import { nav, site, waMessages } from "@/lib/data";
import { waLink } from "@/lib/utils";

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-leaf/5 bg-cream/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3">
        <a href="#" className="flex items-center gap-2.5" aria-label={site.name}>
          <span className="grid h-10 w-10 place-items-center rounded-full bg-lime font-display text-lg font-bold">S</span>
          <span className="font-display text-lg font-semibold leading-tight">
            Warung Makan
            <br className="sm:hidden" /> <span className="sm:ml-1">Sehat Makmur</span>
          </span>
        </a>
        <nav aria-label="Navigasi utama" className="hidden items-center gap-7 text-sm font-semibold md:flex">
          {nav.map((n) => (
            <a key={n.href} href={n.href} className="transition hover:text-leaf-soft">
              {n.label}
            </a>
          ))}
        </nav>
        <a
          href={waLink(waMessages.order)}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full bg-lime px-5 py-2.5 text-sm font-bold transition active:scale-[0.97] hover:brightness-95"
        >
          Pesan
        </a>
      </div>
    </header>
  );
}
