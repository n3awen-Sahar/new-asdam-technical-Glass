import Reveal from "@/components/ui/Reveal";
import { intro, vision, mission, values } from "@/lib/data";

const cards = [
  {
    title: "Introduction",
    body: intro.paragraphs[0] + " " + intro.paragraphs[2],
  },
  { title: "Vision", body: vision },
  { title: "Mission", body: mission },
  { title: "Values", body: `${values.title} — ${values.body}` },
];

export default function CompanySection() {
  return (
    <section className="relative py-28 md:py-36 bg-ink">
      <div className="container-x">
        <div className="max-w-2xl">
          <Reveal>
            <span className="kicker">Who We Are</span>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="mt-4 text-3xl md:text-5xl font-bold text-white leading-tight">
              A One-Stop Glass Company,
              <br /> Engineered for Vision 2030.
            </h2>
          </Reveal>
        </div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-5">
          {cards.map((c, i) => (
            <Reveal key={c.title} delay={i * 0.08}>
              <div className="glass-panel rounded-3xl p-8 md:p-10 h-full transition-transform duration-500 hover:-translate-y-1.5">
                <span className="text-xs tracking-[0.25em] uppercase text-cyan-soft/80">
                  0{i + 1}
                </span>
                <h3 className="mt-3 text-xl md:text-2xl font-semibold text-white">{c.title}</h3>
                <p className="mt-4 text-silver leading-relaxed text-sm md:text-base">{c.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
