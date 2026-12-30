"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import {
  BRAND,
  CORRIDORS,
  DEFAULT_WHATSAPP_MSG,
  ENQUIRY_LOOKING_TO,
  PROPERTIES,
  whatsappUrl,
} from "@/data/propangel";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import {
  ArchitecturalDraftRule,
  MagneticButton,
  ParallaxFrame,
  RiseReveal,
  SplitLinesReveal,
} from "@/components/MotionPrimitives";

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    type: ENQUIRY_LOOKING_TO[0],
    project: "Not sure yet",
    message: "",
  });
  const [errors, setErrors] = useState<{ name?: string; phone?: string }>({});
  const [shakeKey, setShakeKey] = useState(0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: { name?: string; phone?: string } = {};
    if (!form.name.trim()) nextErrors.name = "Please enter your name";
    if (!/^[+\d][\d\s-]{7,}$/.test(form.phone.trim()))
      nextErrors.phone = "Please enter a valid phone number";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) {
      setShakeKey((k) => k + 1);
      return;
    }

    const msg = [
      "Hi PropAngel, I have an enquiry.",
      `Name: ${form.name}`,
      `Phone: ${form.phone}`,
      `Looking to: ${form.type}`,
      `Project: ${form.project}`,
      form.message ? `Message: ${form.message}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    window.open(whatsappUrl(msg), "_blank", "noopener,noreferrer");
  };

  return (
    <main className="min-h-screen bg-[#EFEAE2] text-[#141311]">
      <Navbar variant="sticky" />

      {/* Header */}
      <section className="mx-auto w-full max-w-[1440px] px-5 pb-12 pt-28 sm:px-8 md:pt-36 lg:px-12">
        <p className="font-mono-meta mb-3 text-xs uppercase tracking-[0.18em] text-[#6F6A62]">
          Advisory Desk · Mira Road East
        </p>
        <SplitLinesReveal
          text="Let’s Connect"
          as="h1"
          immediate
          className="font-display text-[clamp(3.2rem,11vw,9.5rem)] font-extralight uppercase leading-[0.9] tracking-[-0.055em]"
        />
        <RiseReveal delay={0.1}>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-[#6F6A62]">
            Have a query, need RERA documentation, or want to schedule a private
            site visit? We’re here to help you every step of the way.
          </p>
        </RiseReveal>
        <ArchitecturalDraftRule className="mt-10" />
      </section>

      {/* Contact Card + WhatsApp Form */}
      <section className="mx-auto w-full max-w-[1440px] px-5 pb-16 sm:px-8 lg:px-12">
        <div className="grid items-start gap-6 lg:grid-cols-12">
          {/* Sticky Dark Contact Card */}
          <RiseReveal className="lg:sticky lg:top-28 lg:col-span-5">
            <div className="flex h-full flex-col justify-between gap-8 rounded-[26px] bg-[#141311] p-7 text-[#EFEAE2] sm:p-10">
              <div className="space-y-6">
                <div className="border-b border-white/14 pb-5">
                  <span className="font-mono-meta mb-1.5 block text-[11px] uppercase tracking-[0.14em] text-[#EFEAE2]/68">
                    Corporate Office
                  </span>
                  <a
                    href={BRAND.mapsLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-display text-lg leading-snug hover:text-[#E5C69B]"
                  >
                    {BRAND.address}
                  </a>
                </div>

                <div className="border-b border-white/14 pb-5">
                  <span className="font-mono-meta mb-1.5 block text-[11px] uppercase tracking-[0.14em] text-[#EFEAE2]/68">
                    Call Us
                  </span>
                  <a
                    href={BRAND.phoneHref}
                    className="font-display text-2xl hover:text-[#E5C69B]"
                  >
                    {BRAND.phoneDisplay}
                  </a>
                </div>

                <div className="border-b border-white/14 pb-5">
                  <span className="font-mono-meta mb-1.5 block text-[11px] uppercase tracking-[0.14em] text-[#EFEAE2]/68">
                    WhatsApp
                  </span>
                  <a
                    href={whatsappUrl(DEFAULT_WHATSAPP_MSG)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-display inline-flex items-center gap-2 text-xl text-[#E5C69B] hover:underline"
                  >
                    Chat with our team
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>

                <div className="border-b border-white/14 pb-5">
                  <span className="font-mono-meta mb-1.5 block text-[11px] uppercase tracking-[0.14em] text-[#EFEAE2]/68">
                    Email
                  </span>
                  <a
                    href={`mailto:${BRAND.email}`}
                    className="font-display text-xl hover:text-[#E5C69B]"
                  >
                    {BRAND.email}
                  </a>
                </div>

                <div>
                  <span className="font-mono-meta mb-2 block text-[11px] uppercase tracking-[0.14em] text-[#EFEAE2]/68">
                    Follow
                  </span>
                  <div className="flex gap-5">
                    {BRAND.social.map((s) => (
                      <a
                        key={s.label}
                        href={s.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-display inline-flex items-center gap-1 text-lg hover:text-[#E5C69B]"
                      >
                        {s.label}
                        <ArrowUpRight className="h-4 w-4" />
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              <p className="text-xs text-[#EFEAE2]/68">
                Our team is ready to assist with project details, investments,
                partnerships, or customer support. MahaRERA No. {BRAND.rera}.
              </p>
            </div>
          </RiseReveal>

          {/* Clean Paper Enquiry Form */}
          <RiseReveal delay={0.08} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="flex h-full flex-col justify-between gap-6 rounded-[26px] border border-[#141311]/10 bg-[#FBFAF7] p-7 sm:p-10"
            >
              <div>
                <p className="font-mono-meta mb-6 text-xs uppercase tracking-[0.16em] text-[#9E733B]">
                  Send An Enquiry
                </p>

                <div className="space-y-6">
                  <div key={`name-${errors.name ? shakeKey : "ok"}`} className={errors.name ? "t-error-shake" : ""}>
                    <label
                      htmlFor="f-name"
                      className="font-mono-meta mb-1 block text-[11px] uppercase tracking-wider text-[#6F6A62]"
                    >
                      Full Name *
                    </label>
                    <input
                      id="f-name"
                      value={form.name}
                      onChange={(e) => {
                        setForm((f) => ({ ...f, name: e.target.value }));
                        if (errors.name) setErrors((err) => ({ ...err, name: undefined }));
                      }}
                      placeholder="Your name"
                      className={`w-full border-b bg-transparent py-3 text-base outline-none transition-colors duration-[var(--duration-fast)] ${
                        errors.name
                          ? "border-[#b4472e]"
                          : "border-[#141311]/18 focus:border-[#141311]"
                      }`}
                    />
                    {errors.name && (
                      <p className="mt-1 text-xs text-[#b4472e]">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div key={`phone-${errors.phone ? shakeKey : "ok"}`} className={errors.phone ? "t-error-shake" : ""}>
                    <label
                      htmlFor="f-phone"
                      className="font-mono-meta mb-1 block text-[11px] uppercase tracking-wider text-[#6F6A62]"
                    >
                      Phone *
                    </label>
                    <input
                      id="f-phone"
                      value={form.phone}
                      onChange={(e) => {
                        setForm((f) => ({ ...f, phone: e.target.value }));
                        if (errors.phone) setErrors((err) => ({ ...err, phone: undefined }));
                      }}
                      inputMode="tel"
                      placeholder="+91"
                      className={`w-full border-b bg-transparent py-3 text-base outline-none transition-colors duration-[var(--duration-fast)] ${
                        errors.phone
                          ? "border-[#b4472e]"
                          : "border-[#141311]/18 focus:border-[#141311]"
                      }`}
                    />
                    {errors.phone && (
                      <p className="mt-1 text-xs text-[#b4472e]">
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  <div className="grid gap-6 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="f-type"
                        className="font-mono-meta mb-1 block text-[11px] uppercase tracking-wider text-[#6F6A62]"
                      >
                        I’m Looking To
                      </label>
                      <select
                        id="f-type"
                        value={form.type}
                        onChange={(e) =>
                          setForm((f) => ({ ...f, type: e.target.value }))
                        }
                        className="w-full cursor-pointer border-b border-[#141311]/18 bg-transparent py-3 text-base outline-none focus:border-[#141311]"
                      >
                        {ENQUIRY_LOOKING_TO.map((opt) => (
                          <option key={opt}>{opt}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="f-project"
                        className="font-mono-meta mb-1 block text-[11px] uppercase tracking-wider text-[#6F6A62]"
                      >
                        Project
                      </label>
                      <select
                        id="f-project"
                        value={form.project}
                        onChange={(e) =>
                          setForm((f) => ({ ...f, project: e.target.value }))
                        }
                        className="w-full cursor-pointer border-b border-[#141311]/18 bg-transparent py-3 text-base outline-none focus:border-[#141311]"
                      >
                        <option>Not sure yet</option>
                        {PROPERTIES.map((p) => (
                          <option key={p.slug}>{p.name}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="f-msg"
                      className="font-mono-meta mb-1 block text-[11px] uppercase tracking-wider text-[#6F6A62]"
                    >
                      Message
                    </label>
                    <textarea
                      id="f-msg"
                      rows={3}
                      value={form.message}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, message: e.target.value }))
                      }
                      placeholder="Budget, preferred location, timeline…"
                      className="w-full resize-y border-b border-[#141311]/18 bg-transparent py-3 text-base outline-none focus:border-[#141311]"
                    />
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <MagneticButton
                  type="submit"
                  variant="dark"
                  size="lg"
                  className="w-full justify-between"
                >
                  Send via WhatsApp
                </MagneticButton>
                <p className="mt-3 text-xs text-[#6F6A62]">
                  Your enquiry opens in WhatsApp, ready to send to our team.
                </p>
              </div>
            </form>
          </RiseReveal>
        </div>
      </section>

      {/* Embedded Office Map */}
      <section className="mx-auto w-full max-w-[1440px] px-5 pb-16 sm:px-8 lg:px-12">
        <div className="aspect-[16/7] overflow-hidden rounded-[26px] border border-[#141311]/12 bg-[#D9D2C6]">
          <iframe
            title="PropAngel office location"
            src={BRAND.mapEmbed}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-full w-full border-0 grayscale contrast-105"
          />
        </div>
      </section>

      {/* Active Corridors Full-Bleed Band */}
      <section className="mx-auto w-full max-w-[1440px] px-3 pb-4 sm:px-5 md:px-6">
        <div className="relative flex min-h-[380px] items-end overflow-hidden rounded-[26px] bg-[#141311] p-8 text-[#FBFAF7] sm:p-12 md:rounded-[32px]">
          <ParallaxFrame
            drift={9}
            reveal="none"
            className="!absolute inset-0 h-full w-full"
          >
            <div className="relative h-full w-full">
              <Image
                data-parallax-media
                src="/images/editorial/contact-corridors.jpg"
                alt="UMAYA OSIAS — Umaiya Oasis residential architecture at dusk"
                fill
                loading="eager"
                sizes="(max-width: 1440px) 100vw, 1440px"
                className="object-cover will-change-transform"
                style={{ transform: "scale(1.18)" }}
              />
            </div>
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/35 to-black/25"
            />
          </ParallaxFrame>
          <div className="relative z-10 flex w-full flex-col justify-between gap-4 md:flex-row md:items-end">
            <span className="font-mono-meta text-xs uppercase tracking-[0.18em] text-[#E5C69B]">
              Active Across
            </span>
            <h2 className="font-display max-w-3xl text-[clamp(1.8rem,4vw,3.4rem)] font-light leading-[1.05] tracking-[-0.035em] md:text-right">
              {CORRIDORS.join(" · ")}
            </h2>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
