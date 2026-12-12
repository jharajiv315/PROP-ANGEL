"use client";

import React, { useEffect, useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { WHY_DIFFERENT } from "@/data/propangel";
import { RiseReveal, SplitLinesReveal } from "@/components/MotionPrimitives";

gsap.registerPlugin(ScrollTrigger);

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

export function WhyStackSection() {
  const stackRef = useRef<HTMLDivElement>(null);

  useIsomorphicLayoutEffect(() => {
    const stack = stackRef.current;
    if (!stack) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>(".stack-card", stack);
      cards.forEach((card, i) => {
        if (i === cards.length - 1) return;
        const triggerConfig = {
          trigger: cards[i + 1],
          start: "top 90%",
          end: "top 20%",
          scrub: true,
        };
        gsap.to(card, {
          scale: 1 - (cards.length - i) * 0.032,
          ease: "none",
          scrollTrigger: triggerConfig,
        });
        gsap.to(Array.from(card.children), {
          opacity: 0.28,
          ease: "none",
          scrollTrigger: { ...triggerConfig },
        });
      });
    }, stack);

    return () => ctx.revert();
  }, []);

  return (
    <section className="mx-auto w-full max-w-[1440px] px-5 py-24 sm:px-8 md:py-36 lg:px-12">
      <div className="mb-14 max-w-2xl md:mb-20">
        <RiseReveal>
          <p className="font-display mb-4 text-lg italic text-[#6F6A62] sm:text-xl">
            Why PropAngel
          </p>
        </RiseReveal>
        <SplitLinesReveal
          text="What makes us different"
          as="h2"
          className="font-display text-[clamp(2.4rem,5.4vw,5.2rem)] font-normal leading-[0.98] tracking-[-0.045em] text-[#141311]"
        />
        <RiseReveal delay={0.08}>
          <p className="mt-5 text-[17px] leading-relaxed text-[#2B2926]">
            Thousands of buyers, sellers, and investors work with us because we
            keep every fee, RERA filing, and timeline transparent.
          </p>
        </RiseReveal>
      </div>

      <div ref={stackRef} className="flex flex-col gap-6 pb-[6vh]">
        {WHY_DIFFERENT.map((item, i) => {
          const isDark = i % 2 === 1;
          return (
            <article
              key={item.title}
              style={{ top: `calc(13vh + ${i * 24}px)` }}
              className={`stack-card sticky grid origin-top items-end gap-8 rounded-[28px] border p-7 shadow-[0_-20px_60px_-40px_rgba(20,19,17,0.35)] sm:p-10 md:min-h-[46vh] md:grid-cols-[1fr_1.4fr] md:p-14 ${
                isDark
                  ? "border-white/10 bg-[#141311] text-[#EFEAE2]"
                  : "border-white/80 bg-[#FBFAF7] text-[#141311]"
              }`}
            >
              <span className="font-display self-start text-[clamp(4.5rem,11vw,11rem)] font-extralight leading-[0.82] tracking-[-0.06em]">
                0{i + 1}
              </span>
              <div>
                <h3 className="font-display mb-4 text-[clamp(1.65rem,3vw,2.85rem)] font-normal leading-[1.06] tracking-[-0.035em]">
                  {item.title}
                </h3>
                <p
                  className={`max-w-xl text-[16px] leading-relaxed ${
                    isDark ? "text-[#EFEAE2]/72" : "text-[#2B2926]"
                  }`}
                >
                  {item.text}
                </p>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
