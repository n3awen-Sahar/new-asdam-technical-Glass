import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import Reveal from "@/components/ui/Reveal";
import TiltCard from "@/components/ui/TiltCard";
import { products } from "@/lib/data";

export const metadata: Metadata = {
  title: "Products | Asdam Technical Glass Company",
  description:
    "IGU, laminated safety glass, decorative glass, tempered glass, heat-treated glass and pre-process glass — engineered by Asdam Technical Glass Company.",
};

export default function ProductsPage() {
  return (
    <>
      <PageHero
        kicker="Product Range"
        title="Six ranges. One standard of precision."
        description="From insulated units to fully toughened façades — every product is processed at our Asfan facility using certified international systems."
        image="/images/machine-tempering-furnace.webp"
      />

      <section className="py-24 md:py-32 bg-ink">
        <div className="container-x">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {products.map((p, i) => (
              <Reveal key={p.slug} delay={(i % 2) * 0.08}>
                <TiltCard className="rounded-3xl h-full">
                  <div className="relative glass-panel rounded-3xl p-8 md:p-10 h-full overflow-hidden">
                    <div
                      className="absolute -top-20 -right-20 w-56 h-56 rounded-full opacity-25 blur-3xl"
                      style={{
                        background: "radial-gradient(circle, var(--color-cyan-glow), transparent 70%)",
                      }}
                    />
                    <span className="text-xs tracking-[0.25em] uppercase text-cyan-soft/80">
                      {String(i + 1).padStart(2, "0")} — {p.short}
                    </span>
                    <h2 className="mt-3 text-2xl md:text-3xl font-semibold text-white">
                      {p.name}
                    </h2>
                    <p className="mt-4 text-silver leading-relaxed">{p.description}</p>
                    <ul className="mt-6 space-y-3 border-t border-white/10 pt-6">
                      {p.points.map((pt) => (
                        <li key={pt} className="flex items-start gap-3 text-sm text-silver-dim">
                          <svg
                            width="15"
                            height="15"
                            viewBox="0 0 24 24"
                            fill="none"
                            className="flex-none mt-0.5"
                          >
                            <path
                              d="M20 6L9 17l-5-5"
                              stroke="var(--color-cyan-soft)"
                              strokeWidth="2.4"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                          {pt}
                        </li>
                      ))}
                    </ul>
                  </div>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
