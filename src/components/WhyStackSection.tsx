"use client";

import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import { WHY_DIFFERENT } from "@/data/propangel";
import { RiseReveal, SplitLinesReveal } from "@/components/MotionPrimitives";
import { useSmoothScroll } from "@/components/SmoothScrollProvider";

gsap.registerPlugin(ScrollTrigger);

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

interface CardMeta {
  surface: string;
  domain: string;
  proof: string;
  image: string;
  alt: string;
}

const CARD_META: CardMeta[] = [
  {
    surface: "bg-[#161513] border-white/12",
    domain: "Founder Oversight",
    proof: "Pardeep Madhyani · Direct Representation",
    image: "/images/editorial/why-oversight.jpg",
    alt: "KALPATARU Srishti Namaah sunset balcony overlooking Mira Road skyline",
  },
  {
    surface: "bg-[#1D1A16] border-[#E5C69B]/20",
    domain: "Citywide Reach",
    proof: "3,200+ Co-Broking Partners",
    image: "/images/editorial/why-reach.jpg",
    alt: "Walchand Parkview illuminated residential tower along highway and Metro corridor",
  },
  {
    surface: "bg-[#24201B] border-white/12",
    domain: "Title & RERA",
    proof: "MahaRERA Reg. No. A51700042696",
    image: "/images/editorial/about-rera.jpg",
    alt: "MAYFAIR Codename Coral architectural glass arrival lobby and canopy",
  },
  {
    surface: "bg-[#121110] border-[#E5C69B]/24",
    domain: "Written Terms",
    proof: "Brokerage Agreed in Writing Upfront",
    image: "/images/editorial/why-terms.jpg",
    alt: "HIRRACO Forest Vista clubhouse pavilion and pool deck at twilight",
  },
];

const MAX_TILT_DEG = 3.8;

export function WhyStackSection() {
  const stackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const { scrollTo } = useSmoothScroll();

  useIsomorphicLayoutEffect(() => {
    const stack = stackRef.current;
    if (!stack) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>(".stack-card", stack);
      const isDesktop = window.innerWidth >= 1024;

      cards.forEach((card, i) => {
        ScrollTrigger.create({
          trigger: card,
          start: "top 62%",
          end: "bottom 38%",
          onEnter: () => setActiveIndex(i),
          onEnterBack: () => setActiveIndex(i),
        });

        const enterEl = card.querySelector("[data-stack-enter]");
        if (enterEl) {
          gsap.fromTo(
            enterEl,
            { y: 18, opacity: 0.2 },
            {
              y: 0,
              opacity: 1,
              duration: 0.85,
              ease: "power3.out",
              clearProps: "transform,opacity",
              scrollTrigger: {
                trigger: card,
                start: "top 92%",
                once: true,
              },
            }
          );
        }

        if (!isDesktop || i === cards.length - 1) return;

        const triggerConfig = {
          trigger: cards[i + 1],
          start: "top 78%",
          end: "top 22%",
          scrub: 0.65,
        };

        gsap.to(card, {
          scale: 1 - (cards.length - 1 - i) * 0.025,
          y: -6,
          ease: "none",
          scrollTrigger: triggerConfig,
        });

        const inner = card.querySelector("[data-stack-inner]");
        if (inner) {
          gsap.to(inner, {
            opacity: 0.42,
            filter: "blur(1.2px)",
            ease: "none",
            scrollTrigger: { ...triggerConfig },
          });
        }
      });
    }, stack);

    return () => ctx.revert();
  }, []);

  const handleTiltMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const outer = e.currentTarget;
    const tiltCard = outer.querySelector<HTMLElement>(".t-tilt-card");
    if (!tiltCard) return;

    const rect = outer.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;
    const rx = (0.5 - ny) * (MAX_TILT_DEG * 2);
    const ry = (nx - 0.5) * (MAX_TILT_DEG * 2);

    tiltCard.style.setProperty("--tilt-rx", `${rx.toFixed(2)}deg`);
    tiltCard.style.setProperty("--tilt-ry", `${ry.toFixed(2)}deg`);
    tiltCard.style.setProperty("--tilt-gx", `${(nx * 100).toFixed(1)}%`);
    tiltCard.style.setProperty("--tilt-gy", `${(ny * 100).toFixed(1)}%`);
    outer.classList.add("is-hover");
    tiltCard.classList.add("is-tilting");
  };

  const handleTiltLeave = (e: React.PointerEvent<HTMLElement>) => {
    const outer = e.currentTarget;
    const tiltCard = outer.querySelector<HTMLElement>(".t-tilt-card");
    outer.classList.remove("is-hover");
    if (!tiltCard) return;
    tiltCard.classList.remove("is-tilting");
    tiltCard.style.setProperty("--tilt-rx", "0deg");
    tiltCard.style.setProperty("--tilt-ry", "0deg");
  };

  return (
    <section
      id="why-propangel"
      aria-label="Why PropAngel"
      className="mx-auto w-full max-w-[1440px] px-5 py-16 sm:px-8 sm:py-24 md:py-36 lg:px-12"
    >
      <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-16">
        {/* Sticky Left Column: Open Apple Editorial Hairline Navigation */}
        <div className="lg:col-span-5 lg:sticky lg:top-[15vh]">
          <RiseReveal>
            <p className="font-display mb-3 text-lg italic text-[#6F6A62] sm:text-xl">
              Why PropAngel
            </p>
          </RiseReveal>

          <SplitLinesReveal
            text="What makes us different"
            as="h2"
            className="font-display text-[clamp(2.3rem,4.6vw,4.3rem)] font-normal leading-[0.98] tracking-[-0.045em] text-[#141311]"
          />

          <RiseReveal delay={0.08}>
            <p className="mt-5 max-w-md text-[16px] leading-relaxed text-[#2B2926]">
              Buyers, sellers, and investors work with us because every fee,
              RERA filing, and delivery timeline is documented upfront.
            </p>
          </RiseReveal>

          {/* Clean Hairline Index List */}
          <ol className="mt-10 hidden max-w-md flex-col border-b border-[#141311]/12 lg:flex">
            {WHY_DIFFERENT.map((item, i) => {
              const isActive = activeIndex === i;
              return (
                <li
                  key={item.title}
                  className="relative border-t border-[#141311]/12"
                >
                  {isActive && (
                    <motion.span
                      layoutId="why-active-bar"
                      transition={{
                        type: "spring",
                        stiffness: 340,
                        damping: 32,
                      }}
                      aria-hidden="true"
                      className="absolute left-0 right-0 top-[-1px] h-[1.5px] bg-[#141311]"
                    />
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      setActiveIndex(i);
                      const cards =
                        stackRef.current?.querySelectorAll(".stack-card");
                      const target = cards?.[i];
                      if (target instanceof HTMLElement) {
                        scrollTo(target, -120);
                      }
                    }}
                    className={`flex w-full cursor-pointer items-baseline gap-4 py-4 text-left transition-opacity duration-[var(--duration-medium)] ease-[var(--ease-smooth-out)] ${
                      isActive ? "opacity-100" : "opacity-45 hover:opacity-85"
                    }`}
                  >
                    <span
                      className={`font-mono-meta text-[11px] tracking-[0.14em] transition-colors duration-[var(--duration-fast)] ${
                        isActive ? "text-[#9E733B]" : "text-[#6F6A62]"
                      }`}
                    >
                      0{i + 1}
                    </span>
                    <span className="text-[14px] font-medium leading-snug text-[#141311]">
                      {item.title}
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>

        {/* Right Column: Dark Architectural Obsidian/Bronze Sheets with 3D Tilt & Framing */}
        <div
          ref={stackRef}
          className="flex flex-col gap-5 pb-2 lg:col-span-7 lg:gap-6 lg:pb-[8vh]"
        >
          {WHY_DIFFERENT.map((item, i) => {
            const meta = CARD_META[i % CARD_META.length];
            return (
              <article
                key={item.title}
                onPointerMove={handleTiltMove}
                onPointerLeave={handleTiltLeave}
                style={
                  {
                    "--stack-top": `calc(15vh + ${i * 22}px)`,
                  } as React.CSSProperties
                }
                className="stack-card t-tilt relative origin-top will-change-transform lg:sticky lg:top-[var(--stack-top)]"
              >
                <div
                  className={`t-tilt-card group rounded-[22px] border p-5 shadow-[0_28px_70px_-32px_rgba(18,17,16,0.52)] sm:rounded-[26px] sm:p-9 md:p-11 ${meta.surface}`}
                >
                  {/* Specular top edge subtle architectural highlight */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#E5C69B]/35 to-transparent"
                  />

                  <div data-stack-enter className="relative z-10 h-full">
                    <div
                      data-stack-inner
                      className="grid items-stretch gap-5 md:min-h-[34vh] md:grid-cols-[1.15fr_0.95fr] md:gap-8"
                    >
                      {/* Left Copy & Concrete Anchor */}
                      <div className="flex flex-col justify-between gap-5 md:gap-7">
                        <div>
                          <div className="flex items-center justify-between border-b border-white/10 pb-3.5 md:pb-4">
                            <span className="font-mono-meta text-[11px] tracking-[0.16em] text-[#E5C69B]">
                              0{i + 1} / 0{WHY_DIFFERENT.length}
                            </span>
                            <span className="font-mono-meta text-[11px] uppercase tracking-[0.14em] text-[#EFEAE2]/60">
                              {meta.domain}
                            </span>
                          </div>

                          <h3 className="font-display mt-4 text-[clamp(1.45rem,2.6vw,2.25rem)] font-light leading-[1.1] tracking-[-0.035em] text-[#F7F4EF] md:mt-6">
                            {item.title}
                          </h3>
                          <p className="mt-2.5 text-[14.5px] leading-[1.6] text-[#EFEAE2]/78 sm:text-[15px] sm:leading-[1.65] md:mt-3.5">
                            {item.text}
                          </p>
                        </div>

                        <p className="font-mono-meta border-t border-white/10 pt-3.5 text-[11px] uppercase tracking-[0.12em] text-[#E5C69B]/90 md:pt-4">
                          {meta.proof}
                        </p>
                      </div>

                      {/* Right Recessed Architectural Frame */}
                      <div className="relative h-[175px] overflow-hidden rounded-[14px] bg-[#0D0C0B] ring-1 ring-white/10 sm:h-[210px] sm:rounded-[16px] md:h-auto md:min-h-full">
                        <Image
                          src={meta.image}
                          alt={meta.alt}
                          fill
                          loading="eager"
                          sizes="(max-width: 768px) 100vw, 32vw"
                          className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
                        />
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent"
                        />
                      </div>
                    </div>
                  </div>

                  {/* transitions-dev Cursor Specular Glare */}
                  <div className="t-tilt-glare" aria-hidden="true" />
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
