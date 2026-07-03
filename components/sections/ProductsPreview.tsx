import Link from "next/link";
import Reveal from "@/components/ui/Reveal";
import TiltCard from "@/components/ui/TiltCard";
import { products } from "@/lib/data";

export default function ProductsPreview() {
  return (
    <section className="relative py-28 md:py-36 bg-ink-2">
      <div className="container-x">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div className="max-w-xl">
            <Reveal>
              <span className="kicker">Product Range</span>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="mt-4 text-3xl md:text-5xl font-bold text-white leading-tight">
                Precision-engineered glass, for every façade.
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.15}>
            <Link href="/products" className="btn-ghost">
              View All Products
            </Link>
          </Reveal>
        </div>

        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((p, i) => (
            <Reveal key={p.slug} delay={i * 0.06}>
              <TiltCard className="rounded-3xl h-full">
                <div className="relative rounded-3xl h-full glass-panel p-8 overflow-hidden flex flex-col">
                  <div
                    className="absolute -top-16 -right-16 w-48 h-48 rounded-full opacity-30 blur-3xl transition-opacity duration-500 group-hover:opacity-60"
                    style={{ background: "radial-gradient(circle, var(--color-cyan-glow), transparent 70%)" }}
                  />
                  <div className="relative flex items-center justify-center w-14 h-14 rounded-2xl bg-white/5 border border-white/10 mb-6">
                    <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
                      <path
                        d="M4 4h16v16H4z M8 4v16 M16 4v16 M4 12h16"
                        stroke="var(--color-cyan-soft)"
                        strokeWidth="1.1"
                        strokeLinecap="round"
                      />
                    </svg>
                  </div>
                  <span className="text-[11px] tracking-[0.2em] uppercase text-cyan-soft/70">
                    {p.short}
                  </span>
                  <h3 className="mt-2 text-xl font-semibold text-white">{p.name}</h3>
                  <p className="mt-3 text-sm text-silver-dim leading-relaxed flex-1">
                    {p.description}
                  </p>
                  <Link
                    href="/products"
                    className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-cyan-soft"
                  >
                    Learn more
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none">
                      <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </Link>
                </div>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
