"use client";

import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion } from "framer-motion";
import { PROPERTIES } from "@/data/propangel";
import {
  ArchitecturalDraftRule,
  MagneticButton,
  RiseReveal,
  SplitLinesReveal,
} from "@/components/MotionPrimitives";
import { useSmoothScroll } from "@/components/SmoothScrollProvider";

gsap.registerPlugin(ScrollTrigger);

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

interface SpotlightChapter {
  num: string;
  eyebrow: string;
  title: string;
  body: string;
  specLine: string;
  image: string;
  alt: string;
  frameLabel: string;
}

export function SpotlightSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const parallaxRef = useRef<HTMLDivElement>(null);
  const chapterRefs = useRef<(HTMLElement | null)[]>([]);
  const [activeChapter, setActiveChapter] = useState(0);
  const { scrollTo } = useSmoothScroll();

  const palace = PROPERTIES[0];

  const chapters: SpotlightChapter[] = [
    {
      num: "01",
      eyebrow: "Residences",
      title: "Spacious 2, 3 & 4 bed plans",
      body: palace.overview[0],
      specLine: "2, 3 & 4 Bed Residences  ·  Open City Views",
      image: palace.image,
      alt: "The Palace Gold architectural facade off Western Express Highway",
      frameLabel: "Exterior facade, Western Express Highway",
    },
    {
      num: "02",
      eyebrow: "Amenities",
      title: "Podium leisure and fitness deck",
      body: "Amenities sit at podium level with a double-height arrival lobby, landscaped open deck, indoor lounge, and fitness studio.",
      specLine: "Skyline Viewing Deck  ·  Double-Height Lobby  ·  Fitness Studio",
      image: palace.gallery[0] ?? "/images/interior-living.jpg",
      alt: "The Palace Gold sunlit living interior and natural timber finishes",
      frameLabel: "Interior residence gallery",
    },
    {
      num: "03",
      eyebrow: "Connectivity",
      title: "Direct highway access across Mumbai",
      body: palace.overview[1],
      specLine: "WEH, Mira Road (E)  ·  24×7 Security",
      image: palace.gallery[2] ?? "/images/interior-lounge.jpg",
      alt: "The Palace Gold indoor lounge and resident arrival lobby",
      frameLabel: "Podium deck & indoor lounge",
    },
  ];

  useIsomorphicLayoutEffect(() => {
    const section = sectionRef.current;
    const parallaxEl = parallaxRef.current;
    if (!section) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      if (parallaxEl) {
        gsap.fromTo(
          parallaxEl,
          { scale: 1.12 },
          {
            scale: 1,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top bottom",
              end: "bottom bottom",
              scrub: true,
            },
          }
        );
      }

      chapterRefs.current.forEach((row, idx) => {
        if (!row) return;

        ScrollTrigger.create({
          trigger: row,
          start: "top 58%",
          end: "bottom 42%",
          onEnter: () => setActiveChapter(idx),
          onEnterBack: () => setActiveChapter(idx),
        });

        gsap.fromTo(
          row,
          { y: 18 },
          {
            y: 0,
            duration: 0.85,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: row,
              start: "top 88%",
              once: true,
            },
          }
        );
      });
    }, section);

    return () => ctx.revert();
  }, []);

  const current = chapters[activeChapter] ?? chapters[0];

  return (
    <section
      ref={sectionRef}
      id="spotlight"
      aria-label="The Palace Gold Spotlight"
      className="mx-auto w-full max-w-[1440px] px-5 py-16 sm:px-8 sm:py-24 md:py-36 lg:px-12"
    >
      {/* Top Editorial Header Row */}
      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <div className="max-w-2xl">
          <RiseReveal>
            <p className="font-display mb-3 text-lg italic text-[#6F6A62] sm:text-xl">
              Now introducing · {palace.name}
            </p>
          </RiseReveal>
          <SplitLinesReveal
            text={palace.tagline}
            as="h2"
            className="font-display text-[clamp(2.5rem,5.4vw,5.1rem)] font-normal leading-[0.96] tracking-[-0.045em] text-[#141311]"
          />
        </div>

        <RiseReveal
          delay={0.08}
          className="flex flex-col items-start gap-1.5 lg:items-end lg:text-right"
        >
          <span className="font-mono-meta text-[11px] uppercase tracking-[0.16em] text-[#6F6A62]">
            {palace.location}
          </span>
          <span className="font-display text-2xl font-normal tracking-[-0.03em] text-[#141311] sm:text-3xl">
            {palace.priceLabel}
          </span>
        </RiseReveal>
      </div>

      <ArchitecturalDraftRule className="my-8 md:my-14" />

      {/* Apple-Minimal Sticky Split Stage */}
      <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-20">
        {/* Left: Clean Unadorned Sticky Photograph + Quiet Under-Frame Caption */}
        <div className="min-w-0 lg:col-span-6 lg:sticky lg:top-[13vh]">
          <div className="relative aspect-[4/3.6] w-full overflow-hidden rounded-[22px] bg-[#D9D2C6] ring-1 ring-[#141311]/10 lg:aspect-auto lg:h-[70vh]">
            <div
              ref={parallaxRef}
              className="relative h-full w-full will-change-transform"
            >
              {chapters.map((ch, idx) => {
                const isActive = idx === activeChapter;
                return (
                  <motion.div
                    key={ch.num}
                    initial={false}
                    animate={{
                      opacity: isActive ? 1 : 0,
                      scale: isActive ? 1 : 1.05,
                    }}
                    transition={{
                      opacity: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
                      scale: { duration: 0.9, ease: [0.16, 1, 0.3, 1] },
                    }}
                    aria-hidden={!isActive}
                    className="absolute inset-0 will-change-transform"
                  >
                    <Image
                      src={ch.image}
                      alt={ch.alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 48vw"
                      className="object-cover"
                    />
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Minimal Under-Frame Caption & Numeric Switcher */}
          <div className="mt-4 flex items-center justify-between gap-4 border-b border-[#141311]/12 pb-3">
            <div className="min-w-0 flex-1">
              <AnimatePresence mode="wait">
                <motion.p
                  key={current.num}
                  initial={{ opacity: 0, y: 4, filter: "blur(2px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0, y: -4, filter: "blur(2px)" }}
                  transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                  className="truncate text-[13px] text-[#5C574F]"
                >
                  <span className="font-mono-meta mr-2.5 text-[11px] uppercase tracking-[0.14em] text-[#9E733B]">
                    {current.num}
                  </span>
                  {current.frameLabel}
                </motion.p>
              </AnimatePresence>
            </div>

            <div
              className="flex shrink-0 items-center gap-3"
              role="tablist"
              aria-label="Spotlight views"
            >
              {chapters.map((ch, idx) => {
                const selected = idx === activeChapter;
                return (
                  <button
                    key={ch.num}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    aria-label={`View ${ch.eyebrow}`}
                    onClick={() => {
                      setActiveChapter(idx);
                      const row = chapterRefs.current[idx];
                      if (row) scrollTo(row, -150);
                    }}
                    className={`relative cursor-pointer py-1 font-mono-meta text-[11px] tracking-[0.14em] transition-colors duration-[var(--duration-fast)] ${
                      selected
                        ? "text-[#141311]"
                        : "text-[#6F6A62]/65 hover:text-[#141311]"
                    }`}
                  >
                    {ch.num}
                    {selected && (
                      <motion.span
                        layoutId="spotlight-index-underline"
                        transition={{
                          type: "spring",
                          stiffness: 360,
                          damping: 32,
                        }}
                        className="absolute inset-x-0 bottom-0 h-[1.5px] bg-[#141311]"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right: Pure Open Hairline Editorial Chapters (No SaaS Cards, No Pill Clouds) */}
        <div className="flex min-w-0 flex-col lg:col-span-6">
          {chapters.map((ch, idx) => {
            const isActive = idx === activeChapter;
            return (
              <article
                key={ch.num}
                ref={(el) => {
                  chapterRefs.current[idx] = el;
                }}
                onMouseEnter={() => setActiveChapter(idx)}
                onClick={() => setActiveChapter(idx)}
                className={`relative cursor-pointer border-t border-[#141311]/12 py-6 transition-opacity duration-[var(--duration-medium)] ease-[var(--ease-smooth-out)] active:scale-[0.995] lg:py-10 ${
                  isActive ? "opacity-100" : "opacity-45 hover:opacity-85"
                }`}
              >
                {/* Sliding Active Hairline Along Top Divider */}
                {isActive && (
                  <motion.span
                    layoutId="spotlight-rule"
                    transition={{ type: "spring", stiffness: 340, damping: 32 }}
                    aria-hidden="true"
                    className="absolute left-0 right-0 top-[-1px] h-[1.5px] bg-[#141311]"
                  />
                )}

                <div className="mb-3 flex items-baseline gap-4">
                  <span className="font-mono-meta text-[11px] uppercase tracking-[0.16em] text-[#9E733B]">
                    {ch.num}
                  </span>
                  <span className="font-mono-meta text-[11px] uppercase tracking-[0.16em] text-[#6F6A62]">
                    {ch.eyebrow}
                  </span>
                </div>

                <h3 className="font-display text-[clamp(1.5rem,2.6vw,2.25rem)] font-normal leading-[1.12] tracking-[-0.03em] text-[#141311]">
                  {ch.title}
                </h3>

                <p className="mt-3 max-w-xl text-[15px] leading-[1.65] text-[#2B2926]">
                  {ch.body}
                </p>

                <p className="font-mono-meta mt-4 text-[11px] tracking-[0.06em] text-[#6F6A62]">
                  {ch.specLine}
                </p>
              </article>
            );
          })}

          {/* Open Architectural Fact Strip & Actions */}
          <div className="border-t border-[#141311]/15 pt-8">
            <dl className="grid grid-cols-2 gap-6 sm:grid-cols-4">
              {palace.facts.map((fact, idx) => (
                <RiseReveal key={fact.label} delay={0.05 * idx} y={12}>
                  <dt className="font-mono-meta text-[11px] uppercase tracking-[0.14em] text-[#6F6A62]">
                    {fact.label}
                  </dt>
                  <dd className="font-display mt-1.5 text-[17px] font-medium leading-snug text-[#141311]">
                    {fact.value}
                  </dd>
                </RiseReveal>
              ))}
            </dl>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#141311]/12 pt-7">
              <div className="flex flex-wrap items-center gap-3.5">
                <MagneticButton
                  to={`/projects/${palace.slug}`}
                  variant="dark"
                  size="md"
                >
                  View residences
                </MagneticButton>
                <MagneticButton href={palace.enquireUrl} variant="ghost" size="md">
                  Enquire
                </MagneticButton>
              </div>
              <p className="text-xs text-[#6F6A62]">{palace.note}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
