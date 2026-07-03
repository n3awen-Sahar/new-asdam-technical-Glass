"use client";

import Reveal from "@/components/ui/Reveal";
import AnimatedCounter from "@/components/ui/AnimatedCounter";
import { stats } from "@/lib/data";

export default function StatsBar() {
  return (
    <section className="relative -mt-1 z-10">
      <div className="container-x">
        <Reveal>
          <div className="glass-panel rounded-3xl grid grid-cols-2 md:grid-cols-4 divide-x divide-white/8">
            {stats.map((s, i) => (
              <div key={i} className="px-4 py-8 md:py-10 text-center">
                <div className="text-3xl md:text-5xl font-bold text-white">
                  {s.label === "Since" ? (
                    <span>{s.value}</span>
                  ) : (
                    <AnimatedCounter value={s.value} suffix={s.suffix} duration={2 + i * 0.2} />
                  )}
                </div>
                <p className="mt-2 text-[11px] md:text-xs tracking-wide text-silver-dim uppercase">
                  {s.label}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
