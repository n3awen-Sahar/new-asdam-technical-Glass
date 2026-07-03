"use client";

import { useState } from "react";
import { company } from "@/lib/data";

export default function ContactForm() {
  const [sent, setSent] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") || "");
    const email = String(data.get("email") || "");
    const projectType = String(data.get("project") || "");
    const message = String(data.get("message") || "");

    const subject = encodeURIComponent(`Project Inquiry — ${name || "New Contact"}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nProject Type: ${projectType}\n\nMessage:\n${message}`
    );
    window.location.href = `mailto:${company.email}?subject=${subject}&body=${body}`;
    setSent(true);
  }

  return (
    <form onSubmit={handleSubmit} className="glass-panel rounded-3xl p-8 md:p-10 space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <Field label="Full Name" name="name" placeholder="Your name" required />
        <Field label="Email Address" name="email" type="email" placeholder="you@company.com" required />
      </div>
      <Field label="Project Type" name="project" placeholder="e.g. Curtain Wall, IGU, Tempered Glass" />
      <div>
        <label className="block text-[11px] tracking-[0.15em] uppercase text-silver-dim mb-2">
          Message
        </label>
        <textarea
          name="message"
          rows={5}
          placeholder="Tell us about your project…"
          className="w-full bg-white/[0.03] border border-white/12 rounded-2xl px-4 py-3.5 text-sm text-mist placeholder:text-silver-dim/60 focus:outline-none focus:border-cyan-soft/50 focus:bg-white/[0.05] transition-colors resize-none"
        />
      </div>
      <button type="submit" className="btn-primary w-full sm:w-auto justify-center">
        {sent ? "Message Ready — Opening Email…" : "Send Message"}
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
          <path
            d="M5 12h14M13 6l6 6-6 6"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  placeholder,
  required,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label className="block text-[11px] tracking-[0.15em] uppercase text-silver-dim mb-2">
        {label}
      </label>
      <input
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        className="w-full bg-white/[0.03] border border-white/12 rounded-2xl px-4 py-3.5 text-sm text-mist placeholder:text-silver-dim/60 focus:outline-none focus:border-cyan-soft/50 focus:bg-white/[0.05] transition-colors"
      />
    </div>
  );
}
