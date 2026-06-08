"use client";

import { useState } from "react";
import { brand, contact } from "@/lib/content";
import { Reveal } from "./Reveal";

const field =
  "w-full rounded-xl border border-sand/20 bg-white/80 px-4 py-3 text-sm text-cream placeholder:text-sand/50 outline-none transition-colors duration-200 focus:border-saffron/70";

export function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `Hi Myfamily Kitchen!%0AName: ${encodeURIComponent(
      name
    )}%0AEmail: ${encodeURIComponent(email)}%0A%0A${encodeURIComponent(message)}`;
    window.open(`${brand.whatsappHref}?text=${text}`, "_blank");
  };

  return (
    <section id="contact" className="relative overflow-hidden bg-linen py-24 sm:py-32">
      <div className="relative z-10 mx-auto grid max-w-7xl gap-14 px-6 lg:grid-cols-2 lg:gap-20">
        <div>
          <Reveal>
            <p className="mb-4 text-xs uppercase tracking-[0.24em] text-saffron">
              Contact us
            </p>
            <h2 className="font-display text-4xl font-light leading-tight tracking-tight text-cream text-balance sm:text-5xl">
              {contact.heading}
            </h2>
            <p className="mt-6 max-w-md text-base leading-relaxed text-sand/80">
              {contact.body}
            </p>
          </Reveal>

          <div className="mt-10 space-y-5">
            <Reveal delay={0.05}>
              <a href={brand.phoneHref} className="press group flex items-center gap-4">
                <span className="flex h-11 w-11 items-center justify-center rounded-full border border-sand/15 text-saffron">
                  ☎
                </span>
                <span>
                  <span className="block text-xs uppercase tracking-[0.16em] text-sand/55">
                    Phone / WhatsApp
                  </span>
                  <span className="text-base text-cream group-hover:text-saffron">
                    {brand.phone}
                  </span>
                </span>
              </a>
            </Reveal>
            <Reveal delay={0.1}>
              <a href={`mailto:${brand.email}`} className="press group flex items-center gap-4">
                <span className="flex h-11 w-11 items-center justify-center rounded-full border border-sand/15 text-saffron">
                  ✉
                </span>
                <span>
                  <span className="block text-xs uppercase tracking-[0.16em] text-sand/55">
                    Email
                  </span>
                  <span className="text-base text-cream group-hover:text-saffron">
                    {brand.email}
                  </span>
                </span>
              </a>
            </Reveal>
            <Reveal delay={0.15}>
              <div className="flex items-start gap-4">
                <span className="flex h-11 w-11 flex-none items-center justify-center rounded-full border border-sand/15 text-saffron">
                  ⌖
                </span>
                <span>
                  <span className="block text-xs uppercase tracking-[0.16em] text-sand/55">
                    Kitchen
                  </span>
                  <span className="text-base text-cream">{brand.address}</span>
                  <span className="mt-1 block text-sm text-sand/65">
                    {brand.serviceAreas}
                  </span>
                </span>
              </div>
            </Reveal>
          </div>
        </div>

        <Reveal delay={0.1}>
          <form
            onSubmit={onSubmit}
            className="rounded-3xl border border-sand/12 bg-white/80 p-7 backdrop-blur-sm sm:p-9"
          >
            <div className="space-y-4">
              <div>
                <label className="mb-2 block text-xs uppercase tracking-[0.14em] text-sand/60">
                  Name
                </label>
                <input
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="First & last name"
                  className={field}
                />
              </div>
              <div>
                <label className="mb-2 block text-xs uppercase tracking-[0.14em] text-sand/60">
                  Email
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@email.com"
                  className={field}
                />
              </div>
              <div>
                <label className="mb-2 block text-xs uppercase tracking-[0.14em] text-sand/60">
                  Message
                </label>
                <textarea
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us what you'd like — subscription, à la carte, or catering."
                  className={`${field} resize-none`}
                />
              </div>
              <button
                type="submit"
                className="press w-full rounded-xl bg-saffron px-6 py-3.5 text-sm font-medium text-espresso transition-colors duration-200 hover:bg-turmeric"
              >
                Send via WhatsApp
              </button>
              <p className="text-center text-xs text-sand/45">
                Daily menus are shared on WhatsApp.
              </p>
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
