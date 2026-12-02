import { footer, nav, site, socials } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="bg-leaf pb-28 pt-14 text-cream md:pb-14">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="font-display text-2xl font-semibold">{site.name}</p>
          <p className="mt-3 max-w-xs text-cream/75">{footer.text}</p>
        </div>
        <nav aria-label="Navigasi footer">
          <ul className="space-y-2 font-semibold">
            {nav.map((n) => (
              <li key={n.href}>
                <a href={n.href} className="hover:text-lime">{n.label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <ul className="space-y-2 font-semibold">
            {socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} className="hover:text-lime">{s.label}</a>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-cream/75">{site.phoneLabel}<br />{site.email}</p>
        </div>
      </div>
      <p className="mx-auto mt-10 max-w-6xl px-5 text-sm text-cream/60">{footer.copyright}</p>
    </footer>
  );
}
