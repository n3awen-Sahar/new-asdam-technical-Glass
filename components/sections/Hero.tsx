"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { motion } from "framer-motion";
import { company } from "@/lib/data";

const HeroScene = dynamic(() => import("@/components/three/HeroScene"), {
  ssr: false,
  loading: () => null,
});

export default function Hero() {
  return (
    <section className="relative min-h-[max(100svh,640px)] w-full overflow-hidden bg-ink">
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(80% 60% at 50% 35%, rgba(54,137,172,0.22), transparent 65%), radial-gradient(60% 50% at 20% 80%, rgba(111,227,224,0.08), transparent 60%), #07080a",
        }}
      />
      <HeroScene />

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-ink/10 via-transparent to-ink" />

      <div className="relative z-10 min-h-[max(100svh,640px)] flex flex-col justify-end pt-28 md:pt-32">
        <div className="container-x pb-16 md:pb-24">
          <motion.span
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="kicker block mb-6"
          >
            Est. 1990 · Kingdom of Saudi Arabia
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="text-glow font-bold tracking-tight text-white text-[13vw] leading-[0.98] sm:text-[9vw] md:text-[6.4vw] lg:text-[5.6rem] max-w-5xl"
          >
            Beyond Glass.
            <br />
            <span className="bg-gradient-to-r from-white via-cyan-soft to-brand-300 bg-clip-text text-transparent">
              Building Dreams.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 max-w-lg text-silver text-base md:text-lg leading-relaxed"
          >
            {company.subTagline}. Engineering architectural glass at the intersection of
            technology, precision and light.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <Link href="/projects" className="btn-primary">
              Explore Projects
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
            <Link href="/contact" className="btn-ghost">
              Contact Us
            </Link>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.3 }}
          className="hidden md:flex justify-center pb-8"
        >
          <div className="flex flex-col items-center gap-2 text-silver-dim">
            <span className="text-[10px] tracking-[0.3em] uppercase">Scroll</span>
            <div className="w-px h-10 bg-gradient-to-b from-cyan-soft/70 to-transparent" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
