import Link from "next/link";
import Image from "next/image";
import Reveal from "@/components/ui/Reveal";
import { projects } from "@/lib/data";

const featured = projects.slice(0, 6);

export default function ProjectsPreview() {
  return (
    <section className="relative py-28 md:py-36 bg-ink">
      <div className="container-x">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div className="max-w-xl">
            <Reveal>
              <span className="kicker">Selected Work</span>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="mt-4 text-3xl md:text-5xl font-bold text-white leading-tight">
                Landmarks across the Kingdom.
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.15}>
            <Link href="/projects" className="btn-ghost">
              View All Projects
            </Link>
          </Reveal>
        </div>

        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featured.map((p, i) => (
            <Reveal key={p.name + i} delay={i * 0.07}>
              <div className="group relative rounded-3xl overflow-hidden aspect-[4/5] border border-white/8">
                <Image
                  src={p.image}
                  alt={p.name}
                  fill
                  sizes="(max-width: 768px) 90vw, 33vw"
                  className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent opacity-80 group-hover:opacity-95 transition-opacity duration-500" />
                <div className="absolute inset-x-0 bottom-0 p-6">
                  {p.system && (
                    <span className="text-[10px] tracking-[0.2em] uppercase text-cyan-soft/80">
                      {p.system}
                    </span>
                  )}
                  <h3 className="mt-1 text-lg font-semibold text-white">{p.name}</h3>
                  <p className="text-sm text-silver-dim">{p.location}</p>
                </div>
                <div className="absolute inset-0 border border-white/0 group-hover:border-cyan-soft/30 rounded-3xl transition-colors duration-500" />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
