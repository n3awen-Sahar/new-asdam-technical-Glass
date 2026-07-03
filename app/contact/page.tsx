import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import Reveal from "@/components/ui/Reveal";
import ContactForm from "@/components/sections/ContactForm";
import MapGraphic from "@/components/ui/MapGraphic";
import { company } from "@/lib/data";

export const metadata: Metadata = {
  title: "Contact | Asdam Technical Glass Company",
  description:
    "Get in touch with Asdam Technical Glass Company — Asfan Industrial Area, AlHijra Road, Makkah Region, Saudi Arabia.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        kicker="Get In Touch"
        title="Let's specify your next façade."
        description="Reach our technical team directly — we respond to every inquiry with the same precision we bring to every project."
        image="/images/company-head-office.webp"
      />

      <section className="py-24 md:py-32 bg-ink">
        <div className="container-x grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7">
            <Reveal>
              <ContactForm />
            </Reveal>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-5">
            <Reveal delay={0.1}>
              <div className="glass-panel rounded-3xl p-8 space-y-6">
                <InfoRow label="Email" value={company.email} href={`mailto:${company.email}`} />
                <div className="divider-line" />
                <InfoRow
                  label="Phone"
                  value={company.phones.join(" · ")}
                  href={`tel:${company.phones[0].replace(/\s/g, "")}`}
                />
                <div className="divider-line" />
                <InfoRow label="Factory" value={company.address} />
              </div>
            </Reveal>

            <Reveal delay={0.2} className="flex-1">
              <div className="relative rounded-3xl overflow-hidden border border-white/8 h-full min-h-[260px]">
                <MapGraphic className="w-full h-full" />
                <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/10 rounded-3xl" />
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}

function InfoRow({ label, value, href }: { label: string; value: string; href?: string }) {
  const body = (
    <>
      <p className="text-[11px] tracking-[0.2em] uppercase text-silver-dim">{label}</p>
      <p className="mt-1.5 text-sm md:text-base text-mist leading-relaxed">{value}</p>
    </>
  );
  return href ? (
    <a href={href} className="block hover:opacity-80 transition-opacity">
      {body}
    </a>
  ) : (
    <div>{body}</div>
  );
}
