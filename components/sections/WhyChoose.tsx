import Reveal from "@/components/ui/Reveal";
import { whyChoose } from "@/lib/data";

export default function WhyChoose() {
  return (
    <section className="relative py-28 md:py-36 bg-ink">
      <div className="container-x">
        <div className="max-w-2xl">
          <Reveal>
            <span className="kicker">Why Asdam</span>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="mt-4 text-3xl md:text-5xl font-bold text-white leading-tight">
              Six reasons the Kingdom builds with us.
            </h2>
          </Reveal>
        </div>

        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {whyChoose.map((w, i) => (
            <Reveal key={w.title} delay={i * 0.07}>
              <div className="glass-panel rounded-3xl p-8 h-full transition-all duration-500 hover:-translate-y-1.5 hover:border-cyan-soft/25">
                <div className="w-10 h-10 rounded-full flex items-center justify-center bg-cyan-soft/10 border border-cyan-soft/25 mb-6">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                    <path d="M20 6L9 17l-5-5" stroke="var(--color-cyan-soft)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <h3 className="text-lg font-semibold text-white">{w.title}</h3>
                <p className="mt-3 text-sm text-silver-dim leading-relaxed">{w.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
