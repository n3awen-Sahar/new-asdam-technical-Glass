"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import Reveal from "@/components/ui/Reveal";
import InView from "@/components/ui/InView";

const ShowcaseScene = dynamic(() => import("@/components/three/ShowcaseScene"), {
  ssr: false,
  loading: () => (
    <div className="absolute inset-0 flex items-center justify-center text-silver-dim text-sm">
      Loading glass form…
    </div>
  ),
});

export default function GlassShowcase() {
  return (
    <section className="relative bg-ink py-28 md:py-36 overflow-hidden">
      <div
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[1200px] h-[600px] rounded-full opacity-25 blur-[140px]"
        style={{ background: "radial-gradient(circle, var(--color-brand-700), transparent 70%)" }}
      />

      <div className="container-x relative grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-5 order-2 lg:order-1">
          <Reveal>
            <span className="kicker">Architectural Form</span>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="mt-4 text-3xl md:text-5xl font-bold text-white leading-tight">
              Every façade begins
              <br /> as a sculpture in light.
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-6 text-silver leading-relaxed max-w-md">
              A photorealistic study of transmission, refraction and reflection — the same
              principles engineered into every curtain wall, tower and skylight Asdam
              manufactures. Rendered in real time, rotating slowly, exactly as light behaves
              on real architectural glass.
            </p>
          </Reveal>
          <Reveal delay={0.3}>
            <div className="mt-8 flex flex-wrap gap-x-10 gap-y-4">
              {["Reflection", "Refraction", "Transparency", "Realistic Materials"].map((f) => (
                <div key={f} className="flex items-center gap-2 text-sm text-silver">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-glow" />
                  {f}
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        <div className="lg:col-span-7 order-1 lg:order-2">
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative aspect-square md:aspect-[4/3] rounded-[2rem] overflow-hidden border border-white/8"
          >
            <InView className="absolute inset-0" rootMargin="150px">
              <ShowcaseScene />
            </InView>
            <div className="pointer-events-none absolute inset-0 rounded-[2rem] shadow-[inset_0_0_120px_rgba(0,0,0,0.6)]" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
