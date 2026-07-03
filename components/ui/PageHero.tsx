import Image from "next/image";
import Reveal from "@/components/ui/Reveal";

export default function PageHero({
  kicker,
  title,
  description,
  image,
}: {
  kicker: string;
  title: string;
  description?: string;
  image: string;
}) {
  return (
    <section className="relative h-[62vh] min-h-[420px] flex items-end overflow-hidden">
      <Image
        src={image}
        alt={title}
        fill
        priority
        className="object-cover object-center scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/70 to-ink/40" />
      <div className="absolute inset-0 bg-gradient-to-r from-ink/70 via-transparent to-ink/40" />
      <div
        className="absolute inset-0 opacity-60"
        style={{
          backgroundImage:
            "linear-gradient(rgba(111,227,224,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(111,227,224,0.05) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />
      <div className="container-x relative pb-16 md:pb-20">
        <Reveal>
          <span className="kicker">{kicker}</span>
        </Reveal>
        <Reveal delay={0.1}>
          <h1 className="mt-4 text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white max-w-4xl">
            {title}
          </h1>
        </Reveal>
        {description && (
          <Reveal delay={0.2}>
            <p className="mt-5 text-silver max-w-xl text-base md:text-lg leading-relaxed">
              {description}
            </p>
          </Reveal>
        )}
      </div>
    </section>
  );
}
