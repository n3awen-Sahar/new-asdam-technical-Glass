import Link from "next/link";
import Reveal from "@/components/ui/Reveal";
import { certificates } from "@/lib/data";

const preview = certificates.slice(0, 6);

export default function CertificatesPreview() {
  return (
    <section className="relative py-28 md:py-36 bg-ink-2">
      <div className="container-x">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div className="max-w-xl">
            <Reveal>
              <span className="kicker">Compliance &amp; Trust</span>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="mt-4 text-3xl md:text-5xl font-bold text-white leading-tight">
                Certified. Licensed. Accountable.
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.15}>
            <Link href="/certificates" className="btn-ghost">
              View All Certificates
            </Link>
          </Reveal>
        </div>

        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {preview.map((c, i) => (
            <Reveal key={c.name} delay={i * 0.06}>
              <div className="relative rounded-3xl p-7 glass-panel h-full overflow-hidden">
                <div className="flex items-start justify-between gap-4">
                  <div className="w-11 h-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center flex-none">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                      <path
                        d="M12 2l2.4 4.9 5.4.8-3.9 3.8.9 5.4L12 14.4l-4.8 2.5.9-5.4L4.2 7.7l5.4-.8L12 2z"
                        stroke="var(--color-cyan-soft)"
                        strokeWidth="1.2"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                  <span className="text-[10px] tracking-[0.15em] uppercase text-silver-dim text-right leading-tight">
                    {c.issuer}
                  </span>
                </div>
                <h3 className="mt-5 text-base font-semibold text-white leading-snug">{c.name}</h3>
                <p className="mt-2 text-sm text-silver-dim leading-relaxed">{c.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
