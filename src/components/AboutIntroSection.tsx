"use client";

import React, { useEffect, useId, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { BRAND, STATS } from "@/data/propangel";
import {
  CountUp,
  MagneticButton,
  RiseReveal,
} from "@/components/MotionPrimitives";

gsap.registerPlugin(ScrollTrigger);

interface MilestoneMedia {
  image: string;
  alt: string;
  description: string;
}

const MILESTONE_DETAILS: Record<string, MilestoneMedia> = {
  "Years of expertise": {
    image: "/images/editorial/about-expertise.jpg",
    alt: "SANGHVI Skygreens cantilevered balconies and green facade in Mira Road",
    description:
      "Over 15 years of hands-on advisory led by founder Pardeep Madhyani across Mira Road, Thane, Andheri, Navi Mumbai, and South Mumbai.",
  },
  "Broker network": {
    image: "/images/editorial/about-network.jpg",
    alt: "Aerial view of MAYFAIR Codename Coral and surrounding Mira Road skyline",
    description:
      "Active co-broking across 3,200+ Mumbai brokers connects buyers, tenants, and sellers to verified units beyond single-office inventory.",
  },
  "Happy clients": {
    image: "/images/editorial/about-clients.jpg",
    alt: "KALPATARU Srishti Namaah sunlit living and dining residence interior",
    description:
      "End-to-end representation covering site inspections, documented pricing negotiations, loan coordination, and final registration.",
  },
  "RERA compliant": {
    image: "/images/editorial/about-rera.jpg",
    alt: "MAYFAIR Codename Coral sculptural arrival canopy and glass lobby entrance",
    description:
      "Registered under MahaRERA No. A51700042696. Every recommended project goes through public RERA filing and title checks upfront.",
  },
};

export function AboutIntroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const stampId = useId().replace(/:/g, "");

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      // Top stepped title horizontal convergence (Dev.UN Studio ABOUT / COMPANY motion)
      const leftWord = section.querySelector<HTMLElement>("[data-about-word-left]");
      const rightWord = section.querySelector<HTMLElement>("[data-about-word-right]");
      const stampRing = section.querySelector<HTMLElement>("[data-about-stamp]");

      if (leftWord && rightWord) {
        gsap.fromTo(
          leftWord,
          { xPercent: -9, opacity: 0.25 },
          {
            xPercent: 0,
            opacity: 1,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top 92%",
              end: "top 34%",
              scrub: true,
            },
          }
        );

        gsap.fromTo(
          rightWord,
          { xPercent: 9, opacity: 0.25 },
          {
            xPercent: 0,
            opacity: 1,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top 92%",
              end: "top 34%",
              scrub: true,
            },
          }
        );
      }

      // Rotating circular editorial seal scrubbed cleanly with scroll
      if (stampRing) {
        gsap.fromTo(
          stampRing,
          { rotate: -24 },
          {
            rotate: 165,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      }

      // Left rail hollow-to-ink watermark progress fill while scrolling rows
      const railFill = section.querySelector<HTMLElement>("[data-rail-fill]");
      const railList = section.querySelector<HTMLElement>("[data-about-rows]");
      if (railFill && railList) {
        gsap.fromTo(
          railFill,
          { clipPath: "inset(0% 0% 100% 0%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            ease: "none",
            scrollTrigger: {
              trigger: railList,
              start: "top 72%",
              end: "bottom 68%",
              scrub: true,
            },
          }
        );
      }

      // Row-by-row alternating Left -> Right -> Left -> Right /lets-scroll entrance + text reveals
      const rows = gsap.utils.toArray<HTMLElement>("[data-about-row]", section);
      rows.forEach((row, idx) => {
        const frame = row.querySelector<HTMLElement>("[data-row-frame]");
        const settle = row.querySelector<HTMLElement>("[data-row-settle]");
        const media = row.querySelector<HTMLElement>("[data-row-media]");
        const statEl = row.querySelector<HTMLElement>("[data-row-stat]");
        const labelEl = row.querySelector<HTMLElement>("[data-row-label]");
        const rule = row.querySelector<HTMLElement>("[data-row-rule]");
        const words = row.querySelectorAll<HTMLElement>("[data-row-word]");

        const fromLeft = idx % 2 === 0;
        const slideDist = window.innerWidth < 768 ? 24 : 96;

        if (frame) {
          gsap.fromTo(
            frame,
            {
              x: fromLeft ? -slideDist : slideDist,
              clipPath: fromLeft
                ? "inset(0% 100% 0% 0% round 6px)"
                : "inset(0% 0% 0% 100% round 6px)",
              opacity: 0.2,
            },
            {
              x: 0,
              clipPath: "inset(0% 0% 0% 0% round 6px)",
              opacity: 1,
              ease: "none",
              scrollTrigger: {
                trigger: row,
                start: "top 96%",
                end: "top 46%",
                scrub: 1.0,
              },
            }
          );
        }

        if (settle) {
          gsap.fromTo(
            settle,
            { scale: 1.09 },
            {
              scale: 1,
              ease: "none",
              scrollTrigger: {
                trigger: row,
                start: "top 96%",
                end: "top 44%",
                scrub: 1.0,
              },
            }
          );
        }

        if (media) {
          gsap.fromTo(
            media,
            { yPercent: -6 },
            {
              yPercent: 6,
              ease: "none",
              scrollTrigger: {
                trigger: row,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            }
          );
        }

        if (statEl) {
          gsap.fromTo(
            statEl,
            { yPercent: 85, opacity: 0 },
            {
              yPercent: 0,
              opacity: 1,
              duration: 0.9,
              ease: "power3.out",
              scrollTrigger: {
                trigger: row,
                start: "top 88%",
                toggleActions: "play none none reverse",
              },
            }
          );
        }

        if (labelEl) {
          gsap.fromTo(
            labelEl,
            { yPercent: 100, opacity: 0 },
            {
              yPercent: 0,
              opacity: 1,
              duration: 0.8,
              delay: 0.08,
              ease: "power3.out",
              scrollTrigger: {
                trigger: row,
                start: "top 88%",
                toggleActions: "play none none reverse",
              },
            }
          );
        }

        if (rule) {
          gsap.fromTo(
            rule,
            { scaleX: 0 },
            {
              scaleX: 1,
              ease: "none",
              scrollTrigger: {
                trigger: row,
                start: "top 90%",
                end: "top 52%",
                scrub: 0.85,
              },
            }
          );
        }

        if (words.length > 0) {
          gsap.fromTo(
            words,
            { opacity: 0.16, y: 10 },
            {
              opacity: 1,
              y: 0,
              ease: "none",
              stagger: 0.06,
              scrollTrigger: {
                trigger: row,
                start: "top 88%",
                end: "top 48%",
                scrub: 0.85,
              },
            }
          );
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="intro"
      className="mx-auto w-full max-w-[1440px] overflow-x-clip px-5 py-16 sm:px-8 sm:py-24 md:py-36 lg:px-12"
    >
      {/* Top Dev.UN Studio-style Header: Rotating Circular Stamp + Stepped Split Headline */}
      <div className="grid items-start gap-8 md:grid-cols-12 md:items-center">
        <div className="hidden md:col-span-2 md:flex md:items-center">
          <div className="relative flex h-24 w-24 items-center justify-center lg:h-28 lg:w-28">
            <svg
              data-about-stamp
              viewBox="0 0 120 120"
              className="h-full w-full will-change-transform"
              aria-hidden="true"
            >
              <defs>
                <path
                  id={stampId}
                  d="M 60, 60 m -44, 0 a 44,44 0 1,1 88,0 a 44,44 0 1,1 -88,0"
                />
              </defs>
              <text
                fill="#141311"
                fillOpacity="0.62"
                fontSize="7.6"
                fontWeight="500"
                letterSpacing="1.8"
              >
                <textPath href={`#${stampId}`} textLength="264" lengthAdjust="spacing">
                  LEARN MORE • ABOUT PROPANGEL •
                </textPath>
              </text>
            </svg>
            <ArrowUpRight
              aria-hidden="true"
              className="pointer-events-none absolute h-4 w-4 text-[#9E733B]"
              strokeWidth={1.6}
            />
          </div>
        </div>

        <div className="overflow-x-clip md:col-span-10">
          <p className="font-mono-meta mb-4 text-[11px] uppercase tracking-[0.22em] text-[#6F6A62] md:hidden">
            About PropAngel • Mira Road
          </p>
          <h2 className="font-display flex flex-col font-light uppercase leading-[0.9] tracking-[-0.03em] text-[#141311]">
            <span
              data-about-word-left
              className="block text-[clamp(2.9rem,6.8vw,6.1rem)] will-change-transform md:pl-4 lg:pl-12"
            >
              About
            </span>
            <span
              data-about-word-right
              className="block self-end text-[clamp(2.9rem,6.8vw,6.1rem)] text-[#141311] will-change-transform md:pr-6 lg:pr-16"
            >
              PropAngel
            </span>
          </h2>
        </div>
      </div>

      {/* Main Split Rail + Stacked Architectural Rows */}
      <div className="mt-10 grid gap-8 md:mt-20 lg:grid-cols-12 lg:gap-12">
        {/* Left Sticky Outlined Brand Watermark Rail */}
        <div className="hidden lg:col-span-2 lg:block">
          <div className="sticky top-28 flex flex-col items-start gap-6">
            <div className="relative select-none">
              {/* Outlined Architectural Watermark */}
              <span
                aria-hidden="true"
                className="font-display block text-[clamp(3.1rem,4.2vw,4rem)] font-light uppercase leading-none tracking-[0.06em]"
                style={{
                  writingMode: "vertical-rl",
                  transform: "rotate(180deg)",
                  color: "transparent",
                  WebkitTextStroke: "1px rgba(20, 19, 17, 0.24)",
                }}
              >
                PROPANGEL
              </span>

              {/* Subtle Ink Fill Progress Overlay */}
              <span
                data-rail-fill
                aria-hidden="true"
                className="font-display pointer-events-none absolute inset-0 block text-[clamp(3.1rem,4.2vw,4rem)] font-light uppercase leading-none tracking-[0.06em] text-[#141311]/20"
                style={{
                  writingMode: "vertical-rl",
                  transform: "rotate(180deg)",
                }}
              >
                PROPANGEL
              </span>
            </div>

            <p className="font-mono-meta text-[11px] uppercase tracking-[0.18em] text-[#6F6A62]">
              Est. Mira Road
              <br />
              Mumbai
            </p>
          </div>
        </div>

        {/* Right Column: 4 Smooth Scroll-Linked Photo & Stat Rows */}
        <div data-about-rows className="flex flex-col gap-10 overflow-x-clip md:gap-20 lg:col-span-10">
          {STATS.map((stat, idx) => {
            const detail = MILESTONE_DETAILS[stat.label] ?? {
              image: "/images/editorial/about-expertise.jpg",
              alt: "PropAngel architectural residential development in Mira Road",
              description:
                "Verified Mumbai real estate advisory with documented terms.",
            };

            return (
              <article
                key={stat.label}
                data-about-row
                className="group grid items-center gap-7 md:grid-cols-12 md:gap-10 lg:gap-14"
              >
                {/* Left Architectural Photography with Alternating Left/Right Scrub Reveal & Hover Depth */}
                <div className="overflow-x-clip md:col-span-6 lg:col-span-5">
                  <div
                    data-row-frame
                    className="relative aspect-[16/10] w-full overflow-hidden rounded-[6px] bg-[#D9D2C6] ring-1 ring-[#141311]/10 transition-[box-shadow,ring-color] duration-500 ease-out will-change-transform group-hover:ring-[#9E733B]/45 group-hover:shadow-[0_24px_54px_-22px_rgba(20,19,17,0.34)]"
                  >
                    <div
                      data-row-settle
                      className="relative h-full w-full will-change-transform"
                    >
                      <div className="relative h-full w-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]">
                        <Image
                          data-row-media
                          src={detail.image}
                          alt={detail.alt}
                          fill
                          loading="eager"
                          sizes="(max-width: 768px) 100vw, 42vw"
                          className="object-cover will-change-transform"
                          style={{ transform: "scale(1.16)" }}
                        />
                      </div>
                    </div>

                    {/* Subtle soft vignette on hover without overlay tags */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#141311]/20 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                    />
                  </div>
                </div>

                {/* Right Stat Figure, Expanding Rule & Word-by-Word Scroll Reveal */}
                <div className="flex flex-col gap-3 md:col-span-6 lg:col-span-7">
                  <div className="flex items-baseline justify-between gap-4">
                    <div className="overflow-hidden">
                      <strong
                        data-row-stat
                        className="font-display block text-[clamp(2.9rem,4.9vw,4.6rem)] font-light leading-none tracking-[-0.04em] text-[#141311] will-change-transform transition-transform duration-500 ease-out group-hover:translate-x-1"
                      >
                        <CountUp
                          value={stat.value}
                          suffix={stat.suffix}
                          format={stat.format}
                        />
                      </strong>
                    </div>
                    <span className="font-mono-meta text-xs uppercase tracking-[0.16em] text-[#6F6A62] transition-colors duration-300 group-hover:text-[#9E733B]">
                      0{idx + 1}
                    </span>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="overflow-hidden">
                      <h3
                        data-row-label
                        className="text-xs font-semibold uppercase tracking-[0.16em] text-[#141311] will-change-transform transition-colors duration-300 group-hover:text-[#9E733B] sm:text-[13px]"
                      >
                        {stat.label}
                      </h3>
                    </div>
                    <span
                      data-row-rule
                      aria-hidden="true"
                      className="h-px flex-1 origin-left bg-[#141311]/20 transition-colors duration-500 group-hover:bg-[#9E733B]/60"
                    />
                  </div>

                  <p className="max-w-lg text-[15px] leading-[1.65] text-[#5C574F]">
                    {detail.description.split(" ").map((word, wIdx, arr) => (
                      <React.Fragment key={`${word}-${wIdx}`}>
                        <span
                          data-row-word
                          className="inline-block will-change-transform"
                        >
                          {word}
                        </span>
                        {wIdx < arr.length - 1 ? " " : ""}
                      </React.Fragment>
                    ))}
                  </p>
                </div>
              </article>
            );
          })}

          {/* Bottom Editorial Ledger & CTA */}
          <RiseReveal>
            <div className="mt-2 flex flex-wrap items-center justify-between gap-5 border-t border-[#141311]/15 pt-7 md:mt-4 md:gap-6 md:pt-8">
              <div className="flex flex-wrap items-center gap-4">
                <div className="inline-flex items-center gap-3 rounded-full border border-[#141311]/15 px-4 py-2 text-[13px] text-[#6F6A62]">
                  <span>MahaRERA Reg. No.</span>
                  <b className="font-mono-meta font-medium tracking-[0.04em] text-[#141311]">
                    {BRAND.rera}
                  </b>
                </div>
                <span className="text-sm text-[#5C574F]">
                  Led by {BRAND.founder}
                </span>
              </div>

              <MagneticButton to="/about" variant="dark" size="md">
                Our story
              </MagneticButton>
            </div>
          </RiseReveal>
        </div>
      </div>
    </section>
  );
}
