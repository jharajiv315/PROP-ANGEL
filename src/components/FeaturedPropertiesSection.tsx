"use client";

import React, { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { PROPERTIES, PropertyItem } from "@/data/propangel";
import {
  ArchitecturalDraftRule,
  MagneticButton,
  RiseReveal,
  SplitLinesReveal,
} from "@/components/MotionPrimitives";

gsap.registerPlugin(ScrollTrigger);

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

type CategoryTab = "All" | "Residential" | "Commercial" | "Ready to Move";

function buildMetaSpecs(item: PropertyItem): string[] {
  const specs: string[] = [];
  if (item.facts.length >= 2) {
    const first = item.facts[0]?.value;
    const second = item.facts[1]?.value;
    if (first && item.facts[0].label !== "Location") specs.push(first);
    if (second && !second.includes("Cr")) specs.push(second);
  }
  if (item.facts.length >= 3 && item.slug === "jp-connect") {
    specs.splice(0, specs.length, "Office & Retail", "295 – 436 sq. ft.", "1.03 Acres");
  } else if (item.slug === "kalpataru-srishti") {
    specs.splice(0, specs.length, "1, 2 & 3 BHK", "394 – 878 sq. ft.", "9.36 Acres");
  } else if (item.slug === "the-palace-gold") {
    specs.splice(0, specs.length, "2, 3 & 4 Bed", "WEH, Mira Road (E)", "Luxury Tower");
  } else if (item.slug === "jp-north-garden-city") {
    specs.splice(0, specs.length, "1, 2 & 3 BHK", "3 Clubhouses", "Kashimira");
  }
  if (specs.length === 0) {
    specs.push(item.type, item.location);
  }
  return specs.slice(0, 3);
}

/**
 * Concave quarter-circle fillet SVG that blends the notched corner cleanly
 * into the rounded image edge without sharp rectangular seams.
 */
function ConcaveCorner({ className }: { className: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={`pointer-events-none h-6 w-6 text-[#EFEAE2] ${className}`}
    >
      <path d="M24 24H0C13.255 24 24 13.255 24 0V24Z" fill="currentColor" />
    </svg>
  );
}

function FeaturedConceptCard({ item }: { item: PropertyItem }) {
  const href = item.detail ? `/projects/${item.slug}` : item.enquireUrl;
  const isExternal = !item.detail;
  const specs = buildMetaSpecs(item);

  const cardBody = (
    <>
      {/* Rounded architectural media frame with subtle curtain-in reveal, scrub parallax & hover zoom */}
      <div
        data-pcard-frame
        className="relative aspect-[1/1.02] w-full overflow-hidden rounded-[24px] bg-[#D9D2C6] transition-shadow duration-500 ease-out group-hover:shadow-[0_24px_50px_-24px_rgba(20,19,17,0.3)]"
      >
        <div data-pcard-settle className="relative h-full w-full will-change-transform">
          <div className="relative h-full w-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]">
            <Image
              src={item.image}
              alt={`${item.name}, ${item.location}`}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="pcard-parallax-img object-cover will-change-transform"
              style={{ transform: "scale(1.12)" }}
            />
          </div>
        </div>

        {/* Top subtle gradient for status pill legibility */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-black/28 to-transparent"
        />

        {/* Top-left clean status pill */}
        <span className="absolute left-4 top-4 rounded-full bg-[#FBFAF7]/95 px-3.5 py-1.5 text-[12px] font-medium tracking-[0.01em] text-[#141311] shadow-[0_6px_18px_-8px_rgba(0,0,0,0.3)] backdrop-blur-sm">
          {item.statusBadge}
        </span>

        {/* Bottom-right architectural concave cutout holding circular action button */}
        <div className="absolute bottom-0 right-0 flex items-center justify-center rounded-tl-[26px] bg-[#EFEAE2] pl-3 pt-3">
          <ConcaveCorner className="absolute -top-6 right-0" />
          <ConcaveCorner className="absolute bottom-0 -left-6" />

          <span className="flex h-12 w-12 items-center justify-center rounded-full border border-[#141311]/12 bg-[#FBFAF7] text-[#141311] shadow-[0_6px_16px_-10px_rgba(20,19,17,0.35)] transition-[transform,background-color,color,border-color] duration-[var(--duration-slow)] ease-[var(--ease-smooth-out)] group-hover:scale-105 group-hover:border-[#9E733B] group-hover:bg-[#9E733B] group-hover:text-[#FBFAF7]">
            <ArrowUpRight
              className="h-4 w-4 transition-transform duration-400 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              strokeWidth={1.8}
            />
          </span>
        </div>
      </div>

      {/* Clean Peno Lab 4-tier metadata below card */}
      <div data-pcard-meta className="mt-4 flex flex-col gap-1.5 px-0.5">
        <div className="flex flex-wrap items-center gap-y-1 text-[12px] font-medium text-[#6F6A62]">
          {specs.map((spec, idx) => (
            <React.Fragment key={`${spec}-${idx}`}>
              <span>{spec}</span>
              {idx < specs.length - 1 && (
                <span
                  aria-hidden="true"
                  className="mx-2.5 h-3 w-[1px] bg-[#141311]/18"
                />
              )}
            </React.Fragment>
          ))}
        </div>

        <h3 className="font-display mt-0.5 text-[clamp(1.35rem,1.9vw,1.75rem)] font-medium leading-[1.15] tracking-[-0.03em] text-[#141311] transition-colors duration-300 group-hover:text-[#9E733B]">
          {item.name}
        </h3>

        <p className="line-clamp-2 text-[14px] leading-[1.5] text-[#6F6A62]">
          {item.summary}
        </p>

        <div className="mt-1.5 flex items-center justify-between gap-3 pt-1">
          <span className="font-display text-[15px] font-medium text-[#141311]">
            {item.priceLabel}
          </span>
          <span className="text-[12px] font-medium text-[#6F6A62] transition-colors group-hover:text-[#141311]">
            {item.location}
          </span>
        </div>
      </div>
    </>
  );

  if (isExternal) {
    return (
      <article className="pcard-reveal flex flex-col">
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="group block cursor-pointer"
        >
          {cardBody}
        </a>
      </article>
    );
  }

  return (
    <article className="pcard-reveal flex flex-col">
      <Link href={href} className="group block cursor-pointer">
        {cardBody}
      </Link>
    </article>
  );
}

export function FeaturedPropertiesSection() {
  const [activeTab, setActiveTab] = useState<CategoryTab>("All");
  const gridRef = useRef<HTMLDivElement>(null);

  const items = useMemo(() => {
    const filtered = PROPERTIES.filter((p) => {
      if (activeTab === "Residential") return p.type === "Residential";
      if (activeTab === "Commercial") return p.type === "Commercial";
      if (activeTab === "Ready to Move") return p.statusBadge === "Ready to Move";
      return true;
    });
    return activeTab === "All" ? filtered.slice(0, 6) : filtered;
  }, [activeTab]);

  useIsomorphicLayoutEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>(".pcard-reveal", grid);
      const imgs = gsap.utils.toArray<HTMLElement>(".pcard-parallax-img", grid);

      // Staggered card & architectural image curtain-in + scale-settle reveals
      gsap.set(cards, { opacity: 0, y: 36 });
      const frames = gsap.utils.toArray<HTMLElement>("[data-pcard-frame]", grid);
      const settles = gsap.utils.toArray<HTMLElement>("[data-pcard-settle]", grid);
      const metas = gsap.utils.toArray<HTMLElement>("[data-pcard-meta]", grid);
      gsap.set(frames, { clipPath: "inset(16% 0% 0% 0% round 24px)" });
      gsap.set(settles, { scale: 1.12 });
      gsap.set(metas, { opacity: 0, y: 12, filter: "blur(2px)" });

      ScrollTrigger.batch(cards, {
        start: "top 88%",
        once: true,
        onEnter: (batch) => {
          const batchFrames = batch
            .map((card) => card.querySelector("[data-pcard-frame]"))
            .filter(Boolean);
          const batchSettles = batch
            .map((card) => card.querySelector("[data-pcard-settle]"))
            .filter(Boolean);
          const batchMetas = batch
            .map((card) => card.querySelector("[data-pcard-meta]"))
            .filter(Boolean);

          gsap.to(batch, {
            opacity: 1,
            y: 0,
            duration: 0.9,
            ease: "power3.out",
            stagger: 0.08,
            clearProps: "transform,opacity",
          });

          gsap.to(batchFrames, {
            clipPath: "inset(0% 0% 0% 0% round 24px)",
            duration: 1.05,
            ease: "expo.out",
            stagger: 0.08,
            clearProps: "clipPath",
          });

          gsap.to(batchSettles, {
            scale: 1,
            duration: 1.25,
            ease: "power3.out",
            stagger: 0.08,
            clearProps: "transform",
          });

          gsap.to(batchMetas, {
            opacity: 1,
            y: 0,
            filter: "blur(0px)",
            duration: 0.7,
            delay: 0.14,
            ease: "power3.out",
            stagger: 0.08,
            clearProps: "transform,opacity,filter",
          });
        },
      });

      // /lets-scroll continuous scrubbed inner image vertical parallax
      imgs.forEach((img) => {
        const triggerEl = img.closest("[data-pcard-frame]") ?? img.parentElement;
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
  }, [activeTab]);

  const tabs: CategoryTab[] = ["All", "Residential", "Commercial", "Ready to Move"];

  return (
    <section
      id="projects"
      className="mx-auto w-full max-w-[1440px] px-5 py-16 sm:px-8 sm:py-24 md:py-32 lg:px-12"
    >
      {/* Header Row */}
      <div className="mb-8 flex flex-col justify-between gap-6 md:mb-10 lg:flex-row lg:items-end">
        <div className="max-w-xl">
          <RiseReveal>
            <p className="font-display mb-3 text-lg italic text-[#6F6A62] sm:text-xl">
              Curated portfolio · Mira Road &amp; Mumbai
            </p>
          </RiseReveal>
          <SplitLinesReveal
            text="Discover Featured Homes"
            as="h2"
            className="font-display text-[clamp(2.3rem,5vw,4.6rem)] font-normal leading-[1.0] tracking-[-0.045em] text-[#141311]"
          />
          <RiseReveal delay={0.08}>
            <p className="mt-4 max-w-md text-[15px] leading-relaxed text-[#6F6A62]">
              Handpicked residential towers and commercial addresses selected
              for MahaRERA compliance, builder track record, and location.
            </p>
          </RiseReveal>
        </div>

        {/* Clean Filter Tabs */}
        <RiseReveal delay={0.1} className="max-w-full">
          <div className="flex max-w-full flex-nowrap items-center gap-1 overflow-x-auto rounded-full border border-[#141311]/12 bg-[#F7F4EF] p-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:w-auto sm:flex-wrap sm:gap-1.5">
            {tabs.map((tab) => {
              const selected = activeTab === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveTab(tab)}
                  className={`relative min-h-[38px] shrink-0 cursor-pointer whitespace-nowrap rounded-full px-2.5 py-1.5 text-[11.5px] font-medium transition-[color,transform] duration-[var(--duration-fast)] ease-[var(--ease-smooth-out)] active:scale-[0.98] sm:px-4 sm:text-xs ${
                    selected
                      ? "text-[#EFEAE2]"
                      : "text-[#6F6A62] hover:text-[#141311]"
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId="featured-grid-tab"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 32,
                      }}
                      className="absolute inset-0 rounded-full bg-[#141311]"
                    />
                  )}
                  <span className="relative z-10">{tab}</span>
                </button>
              );
            })}
          </div>
        </RiseReveal>
      </div>

      <ArchitecturalDraftRule className="mb-8 md:mb-12" />

      {/* Peno Lab 3x2 Notched Card Grid with Sequential Cascade & Inner Parallax */}
      <div
        ref={gridRef}
        className="grid grid-cols-1 gap-x-7 gap-y-10 sm:grid-cols-2 sm:gap-y-12 lg:grid-cols-3"
      >
        {items.map((item) => (
          <FeaturedConceptCard key={item.slug} item={item} />
        ))}
      </div>

      {/* Bottom View All Bar */}
      <div className="mt-10 flex flex-col items-start justify-between gap-5 border-t border-[#141311]/14 pt-7 sm:flex-row sm:items-center md:mt-16 md:pt-8">
        <p className="text-sm text-[#6F6A62]">
          Showing {items.length} of {PROPERTIES.length} active addresses across
          Mira Road and Mira-Bhayandar, including Mayfair &amp; Sanghavi.
        </p>
        <MagneticButton to="/projects" variant="dark" size="md">
          View all {PROPERTIES.length} projects
        </MagneticButton>
      </div>
    </section>
  );
}
