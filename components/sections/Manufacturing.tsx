import Image from "next/image";
import Reveal from "@/components/ui/Reveal";
import { machines } from "@/lib/data";

export default function Manufacturing() {
  return (
    <section className="relative py-28 md:py-36 bg-ink-2 overflow-hidden">
      <div className="container-x">
        <div className="max-w-2xl">
          <Reveal>
            <span className="kicker">Manufacturing Excellence</span>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="mt-4 text-3xl md:text-5xl font-bold text-white leading-tight">
              An integrated factory, built on the latest technology.
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-5 text-silver leading-relaxed">
              From LandGlass tempering furnaces to automatic IG lines and CNC seaming — every
              plate that leaves Asfan is processed with jumbo-scale precision machinery from
              the world&apos;s leading manufacturers.
            </p>
          </Reveal>
        </div>
      </div>

      <Reveal delay={0.15} className="mt-14">
        <div className="relative">
          <div className="flex gap-5 overflow-x-auto pb-6 px-6 md:px-[max(3rem,calc((100vw-1440px)/2+3rem))] snap-x snap-mandatory scrollbar-none [&::-webkit-scrollbar]:hidden">
            {machines.map((m) => (
              <div
                key={m.name}
                className="relative flex-none w-[280px] md:w-[340px] aspect-[4/5] rounded-3xl overflow-hidden snap-start border border-white/8 group"
              >
                <Image
                  src={m.image}
                  alt={m.name}
                  fill
                  sizes="340px"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <p className="text-sm font-medium text-white leading-snug">{m.name}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="pointer-events-none absolute left-0 top-0 bottom-6 w-16 bg-gradient-to-r from-ink-2 to-transparent" />
          <div className="pointer-events-none absolute right-0 top-0 bottom-6 w-16 bg-gradient-to-l from-ink-2 to-transparent" />
        </div>
      </Reveal>
    </section>
  );
}
