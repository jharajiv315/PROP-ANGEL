"use client";

import React, { useEffect, useLayoutEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  BRAND,
  COMPARISON_ROWS,
  CORRIDORS,
  DEFAULT_WHATSAPP_MSG,
  FULL_SERVICE_CHECKLIST,
  MUMBAI_MARKET_REASONS,
  whatsappUrl,
} from "@/data/propangel";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import {
  DottedRule,
  MagneticButton,
  ParallaxFrame,
  RiseReveal,
  ScrubWords,
  SplitLinesReveal,
} from "@/components/MotionPrimitives";

gsap.registerPlugin(ScrollTrigger);

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

export default function AboutPage() {
  const reraStrokeRef = useRef<HTMLDivElement>(null);

  useIsomorphicLayoutEffect(() => {
    const el = reraStrokeRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { xPercent: 18 },
        {
          xPercent: -28,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.5,
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <main className="min-h-screen bg-[#EFEAE2] text-[#141311]">
      <Navbar variant="sticky" />

      {/* Editorial About Hero */}
      <section className="mx-auto w-full max-w-[1440px] px-3 pt-24 sm:px-5 sm:pt-28 md:px-6">
        <div className="relative flex min-h-[74vh] flex-col justify-between overflow-hidden rounded-[26px] bg-[#141311] p-7 text-[#FBFAF7] sm:p-10 md:rounded-[32px] md:p-14">
          <ParallaxFrame
            drift={7}
            reveal="none"
            className="!absolute inset-0 h-full w-full"
          >
            <div className="relative h-full w-full">
              <Image
                data-parallax-media
                src="/images/editorial/about-hero.jpg"
                alt="SANGHVI Skygreens architectural glass street arrival in Mira Road"
                fill
                priority
                sizes="(max-width: 1440px) 100vw, 1440px"
                className="object-cover object-center will-change-transform"
                style={{ transform: "scale(1.16)" }}
              />
            </div>
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/30 to-black/75"
            />
          </ParallaxFrame>

          <div className="relative z-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
            <span className="font-mono-meta text-xs uppercase tracking-[0.18em] text-[#E5C69B]">
              About PropAngel · Est. Mira Road
            </span>
            <p className="max-w-xs text-xs uppercase tracking-[0.08em] text-[#FBFAF7]/80 sm:text-right">
              MahaRERA-registered advisory built on documented pricing and
              verified titles across Mumbai.
            </p>
          </div>

          <div className="relative z-10 mt-16">
            <SplitLinesReveal
              text="About PropAngel"
              as="h1"
              immediate
              className="font-display text-[clamp(3.2rem,11vw,9.6rem)] font-light uppercase leading-[0.9] tracking-[-0.05em] text-[#FBFAF7]"
            />
          </div>
        </div>
      </section>

      {/* Editorial Intro */}
      <section className="mx-auto w-full max-w-[1440px] px-5 py-20 sm:px-8 md:py-28 lg:px-12">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-6">
            <RiseReveal>
              <p className="font-mono-meta mb-3 text-xs uppercase tracking-[0.18em] text-[#6F6A62]">
                Who We Are
              </p>
            </RiseReveal>
            <SplitLinesReveal
              text="Top real estate agents in Mumbai you can actually trust"
              as="h2"
              className="font-display text-[clamp(2rem,4.2vw,3.8rem)] font-light leading-[1.02] tracking-[-0.04em]"
            />
          </div>
          <div className="space-y-5 pt-2 lg:col-span-6">
            <RiseReveal>
              <p className="font-display text-xl leading-snug text-[#2B2926]">
                If you’re looking for a trusted real estate partner in Mumbai,
                PropAngel is here to help you make the right property decisions
                with confidence.
              </p>
            </RiseReveal>
            <RiseReveal delay={0.08}>
              <p className="text-[15px] leading-relaxed text-[#6F6A62]">
                With over 15 years of deep-rooted experience and a 3,200+ broker
                network across Mumbai, PropAngel offers personalised guidance for
                buying, selling, renting, and investing in premium residential
                and commercial properties.
              </p>
            </RiseReveal>
          </div>
        </div>
      </section>

      {/* Dark MahaRERA Showcase */}
      <section className="mx-auto w-full max-w-[1440px] px-3 sm:px-5 md:px-6">
        <div className="overflow-hidden rounded-[26px] bg-[#121110] px-6 py-20 text-[#EFEAE2] sm:px-10 md:rounded-[32px] md:px-14 md:py-28">
          <div
            ref={reraStrokeRef}
            aria-hidden="true"
            className="font-display mb-14 whitespace-nowrap text-[clamp(4.5rem,16vw,14rem)] font-extralight leading-none tracking-[-0.06em] text-transparent select-none"
            style={{ WebkitTextStroke: "1px rgba(239,234,226,0.22)" }}
          >
            {BRAND.rera}
          </div>

          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <RiseReveal>
                <p className="font-mono-meta mb-3 text-xs uppercase tracking-[0.18em] text-[#E5C69B]">
                  MahaRERA Registered
                </p>
              </RiseReveal>
              <SplitLinesReveal
                text="Why choose a RERA registered real estate partner?"
                as="h2"
                className="font-display text-[clamp(1.8rem,3.6vw,3.2rem)] font-light leading-[1.06] tracking-[-0.035em] text-[#EFEAE2]"
              />
            </div>
            <div className="space-y-5 lg:col-span-6">
              <p className="text-[15px] leading-relaxed text-[#EFEAE2]/70">
                Working with a RERA registered real estate consultant gives you
                confidence throughout your property journey. From transparent
                transactions and verified project information to legal compliance
                and ethical business practices, every step protects your
                investment.
              </p>
              <p className="text-[15px] leading-relaxed text-[#EFEAE2]/70">
                Our team guides you through every stage of the process, helping
                you explore RERA-approved projects, understand documentation, and
                make informed decisions with complete clarity.
              </p>
              <p className="font-mono-meta pt-2 text-xs uppercase tracking-[0.12em] text-[#EFEAE2]/85">
                MahaRERA No. <strong className="text-[#E5C69B]">{BRAND.rera}</strong>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Scrub Words Statement */}
      <section className="mx-auto w-full max-w-[1440px] px-5 py-20 sm:px-8 md:py-28 lg:px-12">
        <p className="font-mono-meta mb-4 text-xs uppercase tracking-[0.18em] text-[#6F6A62]">
          The PropAngel Difference
        </p>
        <ScrubWords
          text="We match buyers, tenants, and investors with MahaRERA-verified projects across Mira Road and Mumbai through direct pricing checks, legal title review, and founder oversight."
          className="font-display max-w-4xl text-[clamp(1.6rem,3.6vw,3.3rem)] font-light leading-[1.14] tracking-[-0.03em] text-[#141311]"
        />
      </section>

      {/* Vision & Mission Parallax Cards */}
      <section className="mx-auto w-full max-w-[1440px] px-5 pb-20 sm:px-8 lg:px-12">
        <div className="grid gap-6 md:grid-cols-2">
          {[
            {
              k: "Our Vision",
              img: "/images/properties/sunteck-1.jpg",
              t: "Make every residential and commercial transaction across Mira Road and Mumbai verifiable in writing, from first site walkthrough to registration.",
            },
            {
              k: "Our Mission",
              img: "/images/properties/mayfair-1.jpg",
              t: "Connect buyers, owners, and builders across our 3,200+ broker network with checked project filings, clear fee terms, and direct senior accountability.",
            },
          ].map((card) => (
            <article key={card.k} className="relative">
              <ParallaxFrame
                drift={7}
                reveal="pop"
                className="aspect-[4/4.4] rounded-[24px] bg-[#D9D2C6]"
              >
                <Image
                  data-parallax-media
                  src={card.img}
                  alt={card.k}
                  fill
                  loading="eager"
                  sizes="(max-width: 768px) 100vw, 48vw"
                  className="object-cover will-change-transform"
                  style={{ transform: "scale(1.14)" }}
                />
              </ParallaxFrame>
              <div className="relative z-10 mx-4 -mt-32 rounded-[20px] border border-white/60 bg-[#F7F4EF]/92 p-6 backdrop-blur-xl sm:mx-6 sm:p-8">
                <p className="font-mono-meta mb-2 text-xs uppercase tracking-[0.16em] text-[#9E733B]">
                  {card.k}
                </p>
                <p className="font-display text-lg leading-snug text-[#141311] sm:text-xl">
                  {card.t}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Mumbai Market 6-Tile Grid */}
      <section className="mx-auto w-full max-w-[1440px] px-5 py-20 sm:px-8 lg:px-12">
        <div className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono-meta mb-3 text-xs uppercase tracking-[0.18em] text-[#6F6A62]">
              Mumbai Real Estate Market
            </p>
            <SplitLinesReveal
              text="Why buying in Mumbai is a smart decision right now"
              as="h2"
              className="font-display max-w-2xl text-[clamp(2rem,4vw,3.6rem)] font-light leading-[1.02] tracking-[-0.04em]"
            />
          </div>
          <div className="lg:text-right">
            <span className="font-display block text-[clamp(3.2rem,7vw,6.2rem)] font-extralight leading-none tracking-[-0.05em] text-[#141311]">
              8–12%
            </span>
            <span className="text-xs text-[#6F6A62]">
              Historic annual appreciation of Mumbai property values
            </span>
          </div>
        </div>

        <div className="grid border-l border-t border-[#141311]/15 sm:grid-cols-2 lg:grid-cols-3">
          {MUMBAI_MARKET_REASONS.map((reason, idx) => (
            <div
              key={reason.title}
              className="flex min-h-[240px] flex-col justify-between border-b border-r border-[#141311]/15 p-7 transition-colors hover:bg-[#FBFAF7]"
            >
              <span className="font-mono-meta text-xs text-[#9E733B]">
                0{idx + 1}
              </span>
              <div>
                <h3 className="font-display mb-2 text-2xl font-normal tracking-[-0.025em] text-[#141311]">
                  {reason.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#6F6A62]">
                  {reason.text}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* How PropAngel Compares */}
      <section className="mx-auto w-full max-w-[1440px] px-5 py-16 sm:px-8 lg:px-12">
        <p className="font-mono-meta mb-3 text-xs uppercase tracking-[0.18em] text-[#6F6A62]">
          Choosing The Right Partner
        </p>
        <SplitLinesReveal
          text="How PropAngel compares"
          as="h2"
          className="font-display mb-12 text-[clamp(2rem,4.2vw,3.8rem)] font-light leading-[1.02] tracking-[-0.04em]"
        />

        <div className="border-t border-[#141311]/15">
          {COMPARISON_ROWS.map((row, idx) => (
            <RiseReveal key={row.title} delay={idx * 0.04}>
              <div className="grid gap-4 border-b border-[#141311]/15 py-8 md:grid-cols-[72px_1fr_1.3fr] md:gap-8">
                <span className="font-mono-meta text-xs text-[#6F6A62]">
                  0{idx + 1}
                </span>
                <h3 className="font-display text-2xl font-normal tracking-[-0.025em] text-[#141311]">
                  {row.title}
                </h3>
                <p className="text-[15px] leading-relaxed text-[#6F6A62]">
                  {row.text}
                </p>
              </div>
            </RiseReveal>
          ))}
        </div>
      </section>

      {/* Services at a Glance Dark Section */}
      <section className="mx-auto w-full max-w-[1440px] px-3 py-10 sm:px-5 md:px-6">
        <div className="grid items-center gap-12 rounded-[26px] bg-[#121110] p-7 text-[#EFEAE2] sm:p-10 md:rounded-[32px] md:p-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="font-mono-meta mb-3 text-xs uppercase tracking-[0.18em] text-[#E5C69B]">
              Services At A Glance
            </p>
            <SplitLinesReveal
              text="Everything from site visit to possession, under one roof."
              as="h2"
              className="font-display mb-8 text-[clamp(1.8rem,3.4vw,3rem)] font-light leading-[1.06] tracking-[-0.035em]"
            />

            <ul className="border-t border-white/15">
              {FULL_SERVICE_CHECKLIST.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-4 border-b border-white/15 py-3.5 text-sm text-[#EFEAE2]/90"
                >
                  <span className="h-2 w-2 shrink-0 rounded-full bg-[#B48A4E]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5">
            <ParallaxFrame
              drift={7}
              reveal="pop"
              className="aspect-[4/5] rounded-[22px] bg-[#1C1B19]"
            >
              <Image
                data-parallax-media
                src="/images/editorial/about-rera.jpg"
                alt="MAYFAIR Codename Coral sculptural arrival lobby"
                fill
                loading="eager"
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover will-change-transform"
                style={{ transform: "scale(1.14)" }}
              />
            </ParallaxFrame>
          </div>
        </div>
      </section>

      {/* Leadership Quote */}
      <section className="mx-auto flex w-full max-w-[1440px] flex-col items-center px-5 py-24 text-center sm:px-8 lg:px-12">
        <p className="font-mono-meta mb-4 text-xs uppercase tracking-[0.18em] text-[#6F6A62]">
          Leadership
        </p>
        <blockquote className="font-display max-w-3xl text-[clamp(1.8rem,4vw,3.6rem)] font-light leading-[1.1] tracking-[-0.035em] text-[#141311]">
          “At PropAngel, the founder stays personally involved in every major
          client engagement.”
        </blockquote>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-5">
          <div className="font-display flex h-14 w-14 items-center justify-center rounded-full bg-[#141311] text-base font-medium text-[#EFEAE2]">
            PM
          </div>
          <div className="text-left">
            <p className="font-medium text-[#141311]">{BRAND.founder}</p>
            <p className="text-xs text-[#6F6A62]">
              Founder, PropAngel · {CORRIDORS.slice(0, 3).join(", ")}
            </p>
          </div>
          <MagneticButton
            href={whatsappUrl(
              "Hi PropAngel, I would like to speak with your advisory team."
            )}
            variant="dark"
          >
            Talk To Us
          </MagneticButton>
        </div>
      </section>

      <DottedRule className="mx-auto max-w-[1440px] px-12 opacity-40" />
      <Footer />
    </main>
  );
}
