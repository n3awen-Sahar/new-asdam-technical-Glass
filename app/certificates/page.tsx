import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import Reveal from "@/components/ui/Reveal";
import { certificates, fabricatorPartners, materialPartners } from "@/lib/data";

export const metadata: Metadata = {
  title: "Certificates | Asdam Technical Glass Company",
  description:
    "Industrial license, VAT registration, commercial registration, environmental permit, civil defense license and manufacturer certifications held by Asdam Technical Glass Company.",
};

export default function CertificatesPage() {
  return (
    <>
      <PageHero
        kicker="Compliance & Trust"
        title="Certified at every layer."
        description="Fully licensed, tax-registered and certified by leading glass manufacturers — Guardian Glass and AGC Obeikan among them."
        image="/images/factory-premises.webp"
      />

      <section className="py-24 md:py-32 bg-ink">
        <div className="container-x">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {certificates.map((c, i) => (
              <Reveal key={c.name} delay={(i % 3) * 0.07}>
                <div className="relative rounded-3xl p-8 glass-panel h-full overflow-hidden transition-transform duration-500 hover:-translate-y-1.5">
                  <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                      <path
                        d="M12 2l2.4 4.9 5.4.8-3.9 3.8.9 5.4L12 14.4l-4.8 2.5.9-5.4L4.2 7.7l5.4-.8L12 2z"
                        stroke="var(--color-cyan-soft)"
                        strokeWidth="1.2"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                  <span className="mt-5 block text-[10px] tracking-[0.2em] uppercase text-silver-dim">
                    {c.issuer}
                  </span>
                  <h3 className="mt-2 text-lg font-semibold text-white leading-snug">{c.name}</h3>
                  <p className="mt-3 text-sm text-silver-dim leading-relaxed">{c.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 md:py-32 bg-ink-2 border-t border-white/8">
        <div className="container-x">
          <Reveal>
            <span className="kicker">Approved Fabricator For</span>
          </Reveal>
          <div className="mt-8 flex flex-wrap gap-4">
            {fabricatorPartners.map((f) => (
              <span
                key={f}
                className="px-6 py-3 rounded-full glass-panel text-sm font-medium text-silver"
              >
                {f}
              </span>
            ))}
          </div>

          <div className="mt-16">
            <Reveal>
              <span className="kicker">Raw Material Partners</span>
            </Reveal>
            <div className="mt-8 flex flex-wrap gap-4">
              {materialPartners.map((m) => (
                <span
                  key={m}
                  className="px-6 py-3 rounded-full glass-panel text-sm font-medium text-silver"
                >
                  {m}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
