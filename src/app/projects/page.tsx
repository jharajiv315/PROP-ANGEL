"use client";

import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { CORRIDORS, PROPERTIES } from "@/data/propangel";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import {
  DottedRule,
  MagneticButton,
  ParallaxFrame,
  RiseReveal,
  SplitLinesReveal,
} from "@/components/MotionPrimitives";

gsap.registerPlugin(ScrollTrigger);

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

export default function ProjectsPage() {
  const [filter, setFilter] = useState<"All" | "Residential" | "Commercial">(
    "All"
  );
  const moreGridRef = useRef<HTMLDivElement>(null);

  const detailed = PROPERTIES.filter(
    (p) => p.detail && (filter === "All" || p.type === filter)
  );
  const more = PROPERTIES.filter(
    (p) => !p.detail && (filter === "All" || p.type === filter)
  );

  useIsomorphicLayoutEffect(() => {
    const grid = moreGridRef.current;
    if (!grid) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>("[data-more-card]", grid);
      if (!cards.length) return;
      const frames = gsap.utils.toArray<HTMLElement>("[data-more-frame]", grid);
      const settles = gsap.utils.toArray<HTMLElement>("[data-more-settle]", grid);
      const medias = gsap.utils.toArray<HTMLElement>("[data-more-media]", grid);

      gsap.set(cards, { opacity: 0, y: 32 });
      gsap.set(frames, { clipPath: "inset(16% 0% 0% 0% round 20px)" });
      gsap.set(settles, { scale: 1.1 });

      ScrollTrigger.batch(cards, {
        start: "top 88%",
        once: true,
        onEnter: (batch) => {
          const batchFrames = batch
            .map((card) => card.querySelector("[data-more-frame]"))
            .filter(Boolean);
          const batchSettles = batch
            .map((card) => card.querySelector("[data-more-settle]"))
            .filter(Boolean);

          gsap.to(batch, {
            opacity: 1,
            y: 0,
            duration: 0.85,
            ease: "power3.out",
            stagger: 0.09,
            clearProps: "transform,opacity",
          });

          gsap.to(batchFrames, {
            clipPath: "inset(0% 0% 0% 0% round 20px)",
            duration: 1.05,
            ease: "expo.out",
            stagger: 0.09,
            clearProps: "clipPath",
          });

          gsap.to(batchSettles, {
            scale: 1,
            duration: 1.25,
            ease: "power3.out",
            stagger: 0.09,
            clearProps: "transform",
          });
        },
      });

      medias.forEach((img) => {
        const triggerEl = img.closest("[data-more-frame]") ?? img.parentElement;
        gsap.fromTo(
          img,
          { yPercent: -5 },
          {
            yPercent: 5,
            ease: "none",
            scrollTrigger: {
              trigger: triggerEl,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      });
    }, grid);

    return () => ctx.revert();
  }, [filter]);

  return (
    <main className="min-h-screen bg-[#EFEAE2] text-[#141311]">
      <Navbar variant="sticky" />

      {/* Dark Projects Hero */}
      <section className="mx-auto w-full max-w-[1440px] px-3 pt-24 sm:px-5 sm:pt-28 md:px-6">
        <div className="relative overflow-hidden rounded-[26px] bg-[#121110] px-7 pb-12 pt-20 text-[#EFEAE2] sm:px-10 md:rounded-[32px] md:px-14 md:pt-28">
          <p className="font-mono-meta mb-4 text-xs uppercase tracking-[0.18em] text-[#E5C69B]">
            Portfolio · {String(PROPERTIES.length).padStart(2, "0")} Developments
          </p>
          <SplitLinesReveal
            text="Projects"
            as="h1"
            immediate
            className="font-display text-[clamp(3.6rem,13vw,11rem)] font-extralight uppercase leading-[0.88] tracking-[-0.055em]"
          />

          <div className="mt-10 flex flex-col justify-between gap-6 border-t border-white/12 pt-8 md:flex-row md:items-end">
            <p className="max-w-md text-sm leading-relaxed text-[#EFEAE2]/70">
              {String(PROPERTIES.length).padStart(2, "0")} handpicked addresses
              across Mira Road and Mira-Bhayandar, from ready-to-move homes to
              new-launch towers and boutique commercial hubs.
            </p>

            <div className="flex shrink-0 flex-wrap gap-2">
              {(["All", "Residential", "Commercial"] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setFilter(tab)}
                  className={`relative rounded-full border px-4 py-2 text-xs font-medium transition-colors ${
                    filter === tab
                      ? "border-[#FBFAF7] bg-[#FBFAF7] text-[#141311]"
                      : "border-white/20 text-[#EFEAE2]/80 hover:border-white/50"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Flagship Alternating Rows */}
      <section className="mx-auto w-full max-w-[1440px] px-5 py-20 sm:px-8 md:py-28 lg:px-12">
        <div className="space-y-24 md:space-y-32">
          {detailed.length === 0 && more.length === 0 && (
            <div className="rounded-[24px] border border-[#141311]/12 bg-[#FBFAF7] p-10 text-center">
              <p className="font-display text-2xl text-[#141311]">
                No {filter.toLowerCase()} listings are currently displayed.
              </p>
              <p className="mt-2 text-sm text-[#6F6A62]">
                Select All to view our 10 active developments across Mira Road.
              </p>
            </div>
          )}
          {detailed.map((item, idx) => (
            <motion.article
              key={item.slug}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.65, ease: [0.19, 1, 0.22, 1] }}
              className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14"
            >
              <Link
                href={`/projects/${item.slug}`}
                className={`group relative block lg:col-span-7 ${
                  idx % 2 === 1 ? "lg:order-2" : ""
                }`}
              >
                <ParallaxFrame
                  drift={7}
                  reveal={idx % 2 === 0 ? "clip-left" : "clip-right"}
                  className="aspect-[5/4] rounded-[24px] bg-[#D9D2C6] transition-shadow duration-500 group-hover:shadow-[0_24px_54px_-22px_rgba(20,19,17,0.32)]"
                >
                  <div
                    data-parallax-settle
                    className="relative h-full w-full will-change-transform"
                  >
                    <div className="relative h-full w-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]">
                      <Image
                        data-parallax-media
                        src={item.image}
                        alt={`${item.name} — ${item.location}`}
                        fill
                        loading="eager"
                        sizes="(max-width: 1024px) 100vw, 58vw"
                        className="object-cover will-change-transform"
                        style={{ transform: "scale(1.14)" }}
                      />
                    </div>
                  </div>
                </ParallaxFrame>
                <span className="absolute right-4 top-4 rounded-full border border-white/35 bg-black/35 px-3.5 py-1 text-xs font-medium text-[#FBFAF7] backdrop-blur-md">
                  {item.type}
                </span>
              </Link>

              <div className="lg:col-span-5">
                <span className="font-mono-meta mb-3 block text-xs tracking-wider text-[#6F6A62]">
                  {String(idx + 1).padStart(2, "0")} /{" "}
                  {String(detailed.length).padStart(2, "0")}
                </span>
                <h2 className="font-display text-[clamp(2rem,4vw,3.5rem)] font-light leading-[1.02] tracking-[-0.04em] text-[#141311]">
                  {item.name}
                </h2>
                <p className="mt-2 text-sm text-[#6F6A62]">{item.location}</p>
                <p className="font-display mt-2 text-xl text-[#9E733B]">
                  {item.tagline}
                </p>

                <dl className="mt-7 grid grid-cols-2 gap-4 border-t border-[#141311]/12 pt-5">
                  {item.facts.slice(0, 4).map((f) => (
                    <div key={f.label}>
                      <dt className="font-mono-meta text-[11px] uppercase tracking-wider text-[#6F6A62]">
                        {f.label}
                      </dt>
                      <dd className="font-display mt-1 text-lg text-[#141311]">
                        {f.value}
                      </dd>
                    </div>
                  ))}
                </dl>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <MagneticButton to={`/projects/${item.slug}`} variant="dark">
                    View Project
                  </MagneticButton>
                  <MagneticButton href={item.enquireUrl} variant="ghost">
                    Enquire
                  </MagneticButton>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      {/* Also in Our Portfolio (Suntek, Vihang, Mayfair, Sanghavi) */}
      {more.length > 0 && (
        <section className="mx-auto w-full max-w-[1440px] px-5 pb-20 sm:px-8 lg:px-12">
          <DottedRule className="mb-14" />
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <RiseReveal>
                <p className="font-mono-meta mb-2 text-xs uppercase tracking-[0.18em] text-[#6F6A62]">
                  More Addresses
                </p>
              </RiseReveal>
              <SplitLinesReveal
                text="Also In Our Portfolio"
                as="h2"
                className="font-display text-[clamp(2rem,4vw,3.4rem)] font-light uppercase leading-[1.02] tracking-[-0.04em]"
              />
            </div>
            <p className="max-w-sm text-sm text-[#6F6A62]">
              Ask us for current inventory, floor plans, and developer pricing
              across these Mira Road projects.
            </p>
          </div>

          <div
            ref={moreGridRef}
            className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
          >
            {more.map((item) => (
              <a
                key={item.slug}
                data-more-card
                href={item.enquireUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group block"
              >
                <div
                  data-more-frame
                  className="relative aspect-[3/3.6] overflow-hidden rounded-[20px] bg-[#D9D2C6] transition-shadow duration-500 group-hover:shadow-[0_20px_46px_-22px_rgba(20,19,17,0.3)]"
                >
                  <div
                    data-more-settle
                    className="relative h-full w-full will-change-transform"
                  >
                    <div className="relative h-full w-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]">
                      <Image
                        data-more-media
                        src={item.image}
                        alt={`${item.name} — ${item.location}`}
                        fill
                        loading="eager"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        className="object-cover will-change-transform"
                        style={{ transform: "scale(1.12)" }}
                      />
                    </div>
                  </div>
                </div>
                <div className="mt-4 flex items-center justify-between gap-3">
                  <div>
                    <h3 className="font-display text-xl text-[#141311]">
                      {item.name}
                    </h3>
                    <p className="text-xs text-[#6F6A62]">{item.location}</p>
                  </div>
                  <span className="flex h-11 w-11 items-center justify-center rounded-full border border-[#141311]/20 transition-[transform,background-color,color,border-color] duration-[var(--duration-medium)] ease-[var(--ease-smooth-out)] group-hover:rotate-45 group-hover:border-[#141311] group-hover:bg-[#141311] group-hover:text-[#EFEAE2]">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
              </a>
            ))}
          </div>
        </section>
      )}

      {/* Corridors Marquee */}
      <div className="pa-marquee my-8 py-6">
        <div className="pa-marquee__track">
          {[0, 1].map((grp) => (
            <div key={grp} className="flex" aria-hidden={grp === 1}>
              {[...CORRIDORS, ...CORRIDORS].map((c, i) => (
                <span
                  key={`${grp}-${i}`}
                  className="font-display inline-flex items-center gap-8 pr-8 text-3xl font-light tracking-[-0.03em] text-[#141311] sm:text-5xl"
                >
                  {c}
                  <span
                    aria-hidden="true"
                    className="h-4 w-[1.2px] rotate-[24deg] bg-[#9E733B] opacity-70"
                  />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <Footer />
    </main>
  );
}
