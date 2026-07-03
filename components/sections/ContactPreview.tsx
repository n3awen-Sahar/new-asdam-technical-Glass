import Link from "next/link";
import Reveal from "@/components/ui/Reveal";
import MapGraphic from "@/components/ui/MapGraphic";
import { company } from "@/lib/data";

export default function ContactPreview() {
  return (
    <section className="relative py-28 md:py-36 bg-ink overflow-hidden">
      <div className="container-x">
        <Reveal>
          <div className="relative rounded-[2.5rem] overflow-hidden border border-white/8">
            <div className="absolute inset-0">
              <MapGraphic className="w-full h-full" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/85 to-ink/55" />
              <div className="absolute inset-0 bg-gradient-to-r from-ink/70 via-transparent to-ink/40" />
            </div>

            <div className="relative grid grid-cols-1 lg:grid-cols-2 gap-10 p-8 md:p-16">
              <div>
                <span className="kicker">Let&apos;s Build Together</span>
                <h2 className="mt-4 text-3xl md:text-5xl font-bold text-white leading-tight">
                  Bring your vision to glass.
                </h2>
                <p className="mt-5 text-silver leading-relaxed max-w-md">
                  From concept to curtain wall — our technical team is ready to specify,
                  fabricate and deliver the right glass for your project.
                </p>
                <div className="mt-8 flex flex-wrap gap-4">
                  <Link href="/contact" className="btn-primary">
                    Contact Us
                  </Link>
                  <a href={`tel:${company.phones[0].replace(/\s/g, "")}`} className="btn-ghost">
                    {company.phones[0]}
                  </a>
                </div>
              </div>

              <div className="glass-panel rounded-3xl p-8 flex flex-col gap-6 self-start lg:justify-self-end w-full lg:max-w-sm">
                <ContactRow
                  label="Email"
                  value={company.email}
                  href={`mailto:${company.email}`}
                  icon="mail"
                />
                <ContactRow
                  label="Phone"
                  value={company.phones.join(" · ")}
                  href={`tel:${company.phones[0].replace(/\s/g, "")}`}
                  icon="phone"
                />
                <ContactRow label="Factory" value={company.address} icon="pin" />
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function ContactRow({
  label,
  value,
  href,
  icon,
}: {
  label: string;
  value: string;
  href?: string;
  icon: "mail" | "phone" | "pin";
}) {
  const icons: Record<string, React.ReactNode> = {
    mail: (
      <path
        d="M3 6h18v12H3z M3 6l9 7 9-7"
        stroke="var(--color-cyan-soft)"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    ),
    phone: (
      <path
        d="M6.6 3h3l1.5 4.5-2.2 1.7a12 12 0 0 0 5.9 5.9l1.7-2.2L21 14.5v3a2 2 0 0 1-2.2 2A17 17 0 0 1 4.6 5.2 2 2 0 0 1 6.6 3Z"
        stroke="var(--color-cyan-soft)"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
    ),
    pin: (
      <path
        d="M12 22s7-7.4 7-12.4A7 7 0 0 0 5 9.6C5 14.6 12 22 12 22Z M12 12a2.4 2.4 0 1 0 0-4.8 2.4 2.4 0 0 0 0 4.8Z"
        stroke="var(--color-cyan-soft)"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
    ),
  };

  const content = (
    <div className="flex items-start gap-4">
      <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center flex-none">
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none">
          {icons[icon]}
        </svg>
      </div>
      <div>
        <p className="text-[10px] tracking-[0.2em] uppercase text-silver-dim">{label}</p>
        <p className="mt-1 text-sm text-mist leading-relaxed">{value}</p>
      </div>
    </div>
  );

  return href ? (
    <a href={href} className="hover:opacity-80 transition-opacity">
      {content}
    </a>
  ) : (
    content
  );
}
