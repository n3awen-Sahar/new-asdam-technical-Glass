"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { navLinks, company } from "@/lib/data";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const [prevPathname, setPrevPathname] = useState(pathname);

  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    setOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled ? "py-3" : "py-6"
      }`}
    >
      <div
        className={`container-x flex items-center justify-between rounded-full transition-all duration-500 ${
          scrolled
            ? "glass-panel !bg-ink-2/80 px-5 py-2.5 max-w-6xl"
            : "px-2 py-2"
        }`}
        style={scrolled ? { maxWidth: "1180px" } : undefined}
      >
        <Link href="/" className="flex items-center gap-3 group">
          <Image
            src="/images/logo.png"
            alt="Asdam Technical Glass Company"
            width={44}
            height={44}
            className="h-9 w-9 md:h-11 md:w-11 object-contain drop-shadow-[0_0_18px_rgba(111,227,224,0.25)] transition-transform duration-500 group-hover:scale-105"
            priority
          />
          <div className="hidden sm:flex flex-col leading-tight">
            <span className="text-[13px] font-bold tracking-[0.08em] text-mist">ASDAM</span>
            <span className="text-[9px] tracking-[0.18em] text-silver-dim uppercase">
              Technical Glass Co.
            </span>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative px-4 py-2 text-[13px] font-medium tracking-wide rounded-full transition-colors duration-300 ${
                  active ? "text-ink bg-cyan-soft" : "text-silver hover:text-white"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden md:block">
          <Link href="/contact" className="btn-ghost !py-2.5 !px-5 text-[12px]">
            Get In Touch
          </Link>
        </div>

        <button
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
          className="md:hidden relative w-10 h-10 flex items-center justify-center"
        >
          <span
            className={`absolute h-[1.5px] w-6 bg-mist transition-all duration-300 ${
              open ? "rotate-45" : "-translate-y-2"
            }`}
          />
          <span
            className={`absolute h-[1.5px] w-6 bg-mist transition-all duration-300 ${
              open ? "opacity-0" : "opacity-100"
            }`}
          />
          <span
            className={`absolute h-[1.5px] w-6 bg-mist transition-all duration-300 ${
              open ? "-rotate-45" : "translate-y-2"
            }`}
          />
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden mx-4 mt-3 glass-panel !bg-ink-2/95 rounded-3xl overflow-hidden"
          >
            <div className="flex flex-col p-4">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-4 py-3.5 text-sm font-medium rounded-2xl transition-colors ${
                    pathname === link.href
                      ? "text-ink bg-cyan-soft"
                      : "text-silver hover:bg-white/5"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <a href={`tel:${company.phones[0]}`} className="btn-primary justify-center mt-2">
                Call {company.phones[0]}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
