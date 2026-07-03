import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/ui/PageHero";
import Reveal from "@/components/ui/Reveal";
import { projects } from "@/lib/data";

export const metadata: Metadata = {
  title: "Projects | Asdam Technical Glass Company",
  description:
    "Featured architectural glass projects by Asdam Technical Glass Company — Oscar Tower, Saudi Airlines, Yemenia Hotel and more across Saudi Arabia and Yemen.",
};

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        kicker="Featured Projects"
        title="Landmarks, made of glass."
        description="A selection of towers, hotels, medical centers and commercial façades engineered and installed by Asdam across the region."
        image="/images/project-oscar-tower-real.webp"
      />

      <section className="py-24 md:py-32 bg-ink">
        <div className="container-x">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((p, i) => (
              <Reveal key={p.name + i} delay={(i % 3) * 0.07}>
                <div className="group relative rounded-3xl overflow-hidden aspect-[4/5] border border-white/8">
                  <Image
                    src={p.image}
                    alt={p.name}
                    fill
                    sizes="(max-width: 768px) 90vw, 33vw"
                    className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/35 to-transparent opacity-85 group-hover:opacity-95 transition-opacity duration-500" />
                  <div className="absolute inset-x-0 bottom-0 p-6">
                    {p.system && (
                      <span className="text-[10px] tracking-[0.2em] uppercase text-cyan-soft/80">
                        {p.system} {p.date ? `· ${p.date}` : ""}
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
    </>
  );
}
