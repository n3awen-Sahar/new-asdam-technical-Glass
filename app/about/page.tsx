import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import Reveal from "@/components/ui/Reveal";
import { intro, vision, mission, goal, values, ceoMessage } from "@/lib/data";

export const metadata: Metadata = {
  title: "About Us | Asdam Technical Glass Company",
  description:
    "Founded in 1990, Asdam Technical Glass Company has built a 30+ year reputation in architectural glass across Saudi Arabia.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        kicker="About Asdam"
        title="30+ years of engineering light."
        description="Founded in 1990 by Eng. Saad Hamid Al-Thobyty, Asdam Technical Glass Company has grown into one of the Kingdom's most trusted architectural glass manufacturers."
        image="/images/hero-building.webp"
      />

      <section className="py-24 md:py-32 bg-ink">
        <div className="container-x grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7">
            <Reveal>
              <span className="kicker">Introduction</span>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="mt-4 text-3xl md:text-4xl font-bold text-white leading-tight">
                Manufacturing trust, one pane at a time.
              </h2>
            </Reveal>
            <div className="mt-8 space-y-5">
              {intro.paragraphs.map((p, i) => (
                <Reveal key={i} delay={0.05 * i}>
                  <p className="text-silver leading-relaxed">{p}</p>
                </Reveal>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <Reveal delay={0.15}>
              <div className="glass-panel rounded-3xl p-8 md:p-10">
                <span className="kicker">Our Plan for Future Success</span>
                <ul className="mt-6 space-y-5">
                  {intro.plan.map((step, i) => (
                    <li key={i} className="flex items-start gap-4">
                      <span className="flex-none w-8 h-8 rounded-full bg-cyan-soft/10 border border-cyan-soft/25 text-cyan-soft text-xs font-semibold flex items-center justify-center">
                        {i + 1}
                      </span>
                      <p className="text-sm text-silver leading-relaxed pt-1">{step}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="py-24 md:py-32 bg-ink-2">
        <div className="container-x grid grid-cols-1 md:grid-cols-3 gap-5">
          <Reveal>
            <div className="glass-panel rounded-3xl p-9 h-full">
              <span className="text-xs tracking-[0.25em] uppercase text-cyan-soft/80">01</span>
              <h3 className="mt-3 text-2xl font-semibold text-white">Vision</h3>
              <p className="mt-4 text-silver leading-relaxed">{vision}</p>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="glass-panel rounded-3xl p-9 h-full">
              <span className="text-xs tracking-[0.25em] uppercase text-cyan-soft/80">02</span>
              <h3 className="mt-3 text-2xl font-semibold text-white">Mission</h3>
              <p className="mt-4 text-silver leading-relaxed">{mission}</p>
              <p className="mt-6 text-xs tracking-[0.15em] uppercase text-silver-dim border-t border-white/10 pt-4">
                {goal}
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.16}>
            <div className="glass-panel rounded-3xl p-9 h-full">
              <span className="text-xs tracking-[0.25em] uppercase text-cyan-soft/80">03</span>
              <h3 className="mt-3 text-2xl font-semibold text-white">Values</h3>
              <p className="mt-2 text-sm font-medium text-cyan-soft">{values.title}</p>
              <p className="mt-3 text-silver leading-relaxed">{values.body}</p>
              <ul className="mt-5 space-y-2">
                {values.commitments.map((c) => (
                  <li key={c} className="flex items-start gap-2 text-sm text-silver-dim">
                    <span className="mt-1.5 w-1 h-1 rounded-full bg-cyan-glow flex-none" />
                    {c}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="py-24 md:py-32 bg-ink relative overflow-hidden">
        <div
          className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] rounded-full opacity-20 blur-[130px]"
          style={{ background: "radial-gradient(circle, var(--color-brand-600), transparent 70%)" }}
        />
        <div className="container-x relative">
          <Reveal>
            <div className="max-w-3xl mx-auto text-center">
              <span className="kicker">Chairman&apos;s Message</span>
              <blockquote className="mt-6 text-xl md:text-2xl leading-relaxed text-white font-medium">
                &ldquo;{ceoMessage.quote}&rdquo;
              </blockquote>
              <p className="mt-8 text-cyan-soft font-semibold">{ceoMessage.name}</p>
              <p className="text-sm text-silver-dim">{ceoMessage.title}</p>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
