import Link from "next/link";
import Image from "next/image";
import { company, navLinks } from "@/lib/data";

const social = [
  { label: "Instagram", href: "#", path: "M12 2.2c3.2 0 3.58.01 4.85.07 1.17.05 1.97.24 2.43.4a4.9 4.9 0 0 1 1.77 1.15 4.9 4.9 0 0 1 1.15 1.77c.16.46.35 1.26.4 2.43.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.24 1.97-.4 2.43a4.9 4.9 0 0 1-1.15 1.77 4.9 4.9 0 0 1-1.77 1.15c-.46.16-1.26.35-2.43.4-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.97-.24-2.43-.4a4.9 4.9 0 0 1-1.77-1.15 4.9 4.9 0 0 1-1.15-1.77c-.16-.46-.35-1.26-.4-2.43C2.21 15.58 2.2 15.2 2.2 12s.01-3.58.07-4.85c.05-1.17.24-1.97.4-2.43a4.9 4.9 0 0 1 1.15-1.77A4.9 4.9 0 0 1 5.6 1.8c.46-.16 1.26-.35 2.43-.4C9.3 1.34 9.68 1.33 12 1.33m0-1.33C8.74 0 8.33.01 7.05.07c-1.28.06-2.15.26-2.92.56a6.2 6.2 0 0 0-2.24 1.46A6.2 6.2 0 0 0 .43 4.33C.13 5.1-.07 5.97-.13 7.25-.19 8.53-.2 8.94-.2 12.2s.01 3.67.07 4.95c.06 1.28.26 2.15.56 2.92.3.8.71 1.48 1.38 2.15.67.67 1.35 1.08 2.15 1.38.77.3 1.64.5 2.92.56 1.28.06 1.69.07 4.95.07s3.67-.01 4.95-.07c1.28-.06 2.15-.26 2.92-.56a6.2 6.2 0 0 0 2.15-1.38 6.2 6.2 0 0 0 1.38-2.15c.3-.77.5-1.64.56-2.92.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95c-.06-1.28-.26-2.15-.56-2.92a6.2 6.2 0 0 0-1.38-2.15A6.2 6.2 0 0 0 19.87.63c-.77-.3-1.64-.5-2.92-.56C15.67.01 15.26 0 12 0Z" },
  { label: "LinkedIn", href: "#", path: "M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.03-1.85-3.03-1.86 0-2.14 1.45-2.14 2.94v5.66H9.36V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45Z" },
  { label: "X", href: "#", path: "M18.9 2H22l-7.6 8.7L23.3 22h-6.9l-5.4-6.9L4.8 22H1.7l8.1-9.3L1 2h7.1l4.9 6.3L18.9 2Zm-1.2 18h1.7L6.4 3.9H4.6L17.7 20Z" },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-white/8 bg-ink-2 pt-20 pb-8 overflow-hidden">
      <div
        className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 w-[900px] h-[400px] rounded-full opacity-20 blur-[120px]"
        style={{ background: "radial-gradient(circle, var(--color-brand-600), transparent 70%)" }}
      />
      <div className="container-x relative">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-14">
          <div className="md:col-span-5">
            <Link href="/" className="flex items-center gap-3 mb-6">
              <Image src="/images/logo.png" alt="Asdam" width={48} height={48} className="h-11 w-11 object-contain" />
              <div className="flex flex-col leading-tight">
                <span className="text-sm font-bold tracking-[0.08em]">ASDAM TECHNICAL GLASS</span>
                <span className="text-[10px] tracking-[0.2em] text-silver-dim uppercase">Company</span>
              </div>
            </Link>
            <p className="text-silver-dim text-sm leading-relaxed max-w-sm">
              Beyond Glass. Building Dreams. Premium architectural glass solutions engineered in the
              Kingdom of Saudi Arabia since 1990.
            </p>
            <div className="flex gap-3 mt-7">
              {social.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="w-9 h-9 rounded-full border border-white/12 flex items-center justify-center text-silver-dim hover:text-ink hover:bg-cyan-soft hover:border-cyan-soft transition-all duration-300"
                >
                  <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor">
                    <path d={s.path} />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          <div className="md:col-span-3 md:col-start-7">
            <h4 className="kicker mb-5">Navigate</h4>
            <ul className="space-y-3">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-sm text-silver hover:text-cyan-soft transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h4 className="kicker mb-5">Contact</h4>
            <ul className="space-y-3 text-sm text-silver">
              <li>
                <a href={`mailto:${company.email}`} className="hover:text-cyan-soft transition-colors">
                  {company.email}
                </a>
              </li>
              {company.phones.map((p) => (
                <li key={p}>
                  <a href={`tel:${p.replace(/\s/g, "")}`} className="hover:text-cyan-soft transition-colors">
                    {p}
                  </a>
                </li>
              ))}
              <li className="text-silver-dim leading-relaxed">{company.address}</li>
            </ul>
          </div>
        </div>

        <div className="divider-line" />

        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-silver-dim">
          <p>© {new Date().getFullYear()} Asdam Technical Glass Company. All rights reserved.</p>
          <p className="tracking-wide">Beyond Glass. Building Dreams.</p>
        </div>
      </div>
    </footer>
  );
}
