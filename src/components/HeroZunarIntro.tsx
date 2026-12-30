"use client";

import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Navbar } from "@/components/Navbar";
import { MagneticButton } from "@/components/MotionPrimitives";
import { useSmoothScroll } from "@/components/SmoothScrollProvider";

gsap.registerPlugin(ScrollTrigger);

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

// Plays Zunar portal intro on fresh load/refresh; instantaneous on internal SPA navigation
let hasPlayedIntroThisSession = false;

export function markIntroPlayedThisSession() {
  hasPlayedIntroThisSession = true;
}

const WORDMARK = "PROPANGEL";

function readCssPx(el: HTMLElement, prop: string, fallback: number): number {
  const raw = getComputedStyle(el).getPropertyValue(prop).trim();
  if (!raw) return fallback;
  const num = parseFloat(raw);
  if (Number.isNaN(num)) return fallback;
  if (raw.endsWith("rem")) {
    const rootSize =
      parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
    return num * rootSize;
  }
  return num;
}

export function HeroZunarIntro() {
  const { stopScroll, startScroll, scrollTo } = useSmoothScroll();
  const heroRef = useRef<HTMLElement>(null);
  const portalRef = useRef<HTMLDivElement>(null);
  const loaderRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const flash1Ref = useRef<HTMLDivElement>(null);
  const flash2Ref = useRef<HTMLDivElement>(null);
  const flash3Ref = useRef<HTMLDivElement>(null);
  const wordWrapRef = useRef<HTMLDivElement>(null);
  const depthRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  const [introDone, setIntroDone] = useState(hasPlayedIntroThisSession);

  useIsomorphicLayoutEffect(() => {
    const hero = heroRef.current;
    const portal = portalRef.current;
    const loader = loaderRef.current;
    const nav = navRef.current;
    const wordWrap = wordWrapRef.current;
    const depth = depthRef.current;
    const stage = stageRef.current;
    if (!hero || !portal || !wordWrap || !depth || !stage) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const wordChars = gsap.utils.toArray<HTMLElement>(".hero-word-char", hero);
    const buildingEl = hero.querySelector<HTMLElement>(".hero-building");
    const tagEl = hero.querySelector<HTMLElement>(".hero-tag");
    const sideItems = gsap.utils.toArray<HTMLElement>(".hero-side-item", hero);
    const glowEl = hero.querySelector<HTMLElement>(".hero-glow");

    let removePointer = () => {};

    const bindScrollAndPointerParallax = () => {
      if (prefersReduced) return;

      // Continuous /lets-scroll scrubbed multi-layer depth parallax
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: hero,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      scrollTl.to(wordWrap, { yPercent: 60, ease: "none" }, 0);
      if (wordChars.length) {
        scrollTl.to(
          wordChars,
          {
            x: (i: number) => (i - (wordChars.length - 1) / 2) * 16,
            opacity: 0.18,
            ease: "none",
          },
          0
        );
      }
      scrollTl.to(stage, { yPercent: -13, scale: 1.06, ease: "none" }, 0);

      if (tagEl) {
        scrollTl.to(tagEl, { yPercent: -140, opacity: 0, ease: "none" }, 0);
      }
      if (sideItems.length) {
        scrollTl.to(sideItems, { y: -110, opacity: 0, ease: "none" }, 0);
      }
      if (glowEl) {
        scrollTl.to(glowEl, { yPercent: 25, opacity: 0, ease: "none" }, 0);
      }

      // Desktop subtle spatial mouse-depth parallax (tower foreground vs wordmark background)
      if (window.matchMedia("(pointer: fine)").matches) {
        const dx = gsap.quickTo(depth, "x", { duration: 1.15, ease: "power3.out" });
        const dy = gsap.quickTo(depth, "y", { duration: 1.15, ease: "power3.out" });
        const wx = gsap.quickTo(wordWrap, "x", {
          duration: 1.35,
          ease: "power3.out",
        });

        const onPointerMove = (e: PointerEvent) => {
          const nx = e.clientX / window.innerWidth - 0.5;
          const ny = e.clientY / window.innerHeight - 0.5;
          dx(nx * 24);
          dy(ny * 10);
          wx(nx * -14);
        };

        window.addEventListener("pointermove", onPointerMove, { passive: true });
        removePointer = () =>
          window.removeEventListener("pointermove", onPointerMove);
      }
    };

    const hasTargetHash =
      typeof window !== "undefined" &&
      window.location.hash.length > 1 &&
      window.location.hash !== "#top";

    if (prefersReduced || hasPlayedIntroThisSession || hasTargetHash) {
      hasPlayedIntroThisSession = true;
      setIntroDone((prev) => (prev ? prev : true));
      if (loader) gsap.set(loader, { display: "none" });
      const flashEls = [
        flash1Ref.current,
        flash2Ref.current,
        flash3Ref.current,
      ].filter(Boolean) as HTMLElement[];
      if (flashEls.length) gsap.set(flashEls, { display: "none" });
      gsap.set(portal, { clearProps: "all" });
      startScroll();

      const ctx = gsap.context(() => {
        bindScrollAndPointerParallax();
      }, hero);
      return () => {
        removePointer();
        ctx.revert();
      };
    }

    const ctx = gsap.context(() => {
      const glyphs = loader
        ? gsap.utils.toArray<HTMLElement>(".hero-glyph", loader)
        : [];
      const flashes = [
        flash1Ref.current,
        flash2Ref.current,
        flash3Ref.current,
      ].filter(Boolean) as HTMLElement[];
      const loaderWords = loader
        ? gsap.utils.toArray<HTMLElement>(".hero-word", loader)
        : [];

      const targetRect = hero.getBoundingClientRect();
      const loaderH = readCssPx(hero, "--loader-h", 144);
      const loaderOpen = readCssPx(hero, "--loader-open", 260);
      const wordFontSize = loaderWords[0]
        ? parseFloat(getComputedStyle(loaderWords[0]).fontSize)
        : 120;
      const wordGapOpen = loaderOpen + wordFontSize * 0.14;
      const fullSpread = hero.clientWidth * 1.25;
      const wordWidths = loaderWords.map((w) => w.getBoundingClientRect().width);
      const xBias = ((wordWidths[0] ?? 0) - (wordWidths[1] ?? 0)) / 2;

      if (loader) gsap.set(loader, { display: "flex" });
      if (glyphs.length) gsap.set(glyphs, { y: 0, yPercent: 106, opacity: 1 });
      if (flashes.length) gsap.set(flashes, { display: "block", opacity: 1 });
      if (wordChars.length) gsap.set(wordChars, { y: 0, yPercent: 112, opacity: 1 });
      if (buildingEl) gsap.set(buildingEl, { yPercent: 14, opacity: 0 });
      if (tagEl) gsap.set(tagEl, { y: 18, opacity: 0 });
      if (sideItems.length) gsap.set(sideItems, { y: 20, opacity: 0 });
      if (nav) gsap.set(nav, { opacity: 0, y: -12 });
      gsap.set(hero, { "--loader-word": "0px" });

      gsap.set(portal, {
        position: "absolute",
        left: "50%",
        top: "50%",
        right: "auto",
        bottom: "auto",
        width: 0,
        height: loaderH,
        xPercent: -50,
        yPercent: -50,
        x: xBias,
        borderRadius: "10px",
        opacity: 1,
      });

      stopScroll();

      const tl = gsap.timeline({
        defaults: { ease: "power4.out" },
        onComplete: () => {
          if (!hero.isConnected) return;
          hero.classList.remove("hero-intro-pending");
          hasPlayedIntroThisSession = true;
          setIntroDone(true);
          ScrollTrigger.refresh();
        },
      });

      // 1. Zunar-exact PROP ANGEL characters slide cleanly up from mask
      if (glyphs.length) {
        tl.to(
          glyphs,
          {
            yPercent: 0,
            duration: 0.62,
            ease: "power3.inOut",
            stagger: 0.03,
          },
          0.1
        );
      }

      // 2. Center portal slit expands smoothly horizontally between PROP and ANGEL
      tl.to(
        portal,
        { width: loaderOpen, duration: 0.56, ease: "power2.inOut" },
        0.72
      );
      tl.to(
        hero,
        {
          "--loader-word": `${wordGapOpen}px`,
          duration: 0.56,
          ease: "power2.inOut",
        },
        0.72
      );

      // 3. Flash 1 -> Flash 2 -> Flash 3 inside the center window (keep Flash 3 visible into portal expansion)
      if (flash1Ref.current) {
        tl.to(flash1Ref.current, { opacity: 0, duration: 0.18, ease: "power1.out" }, 1.32);
      }
      if (flash2Ref.current) {
        tl.to(flash2Ref.current, { opacity: 0, duration: 0.18, ease: "power1.out" }, 1.62);
      }

      // 4. Portal expands smoothly across full viewport while PROP & ANGEL sweep to edges
      tl.to(
        portal,
        {
          width: targetRect.width,
          height: targetRect.height,
          x: 0,
          borderRadius: "0px",
          duration: 1.08,
          ease: "power3.inOut",
        },
        1.92
      );
      tl.to(
        hero,
        {
          "--loader-word": `${fullSpread}px`,
          duration: 1.08,
          ease: "power3.inOut",
        },
        1.92
      );

      // Smoothly cross-dissolve Flash 3 into the warm stone architectural stage mid-expansion (no empty beige gap)
      if (flash3Ref.current) {
        tl.to(
          flash3Ref.current,
          { opacity: 0, duration: 0.56, ease: "power2.inOut" },
          2.5
        );
      }

      // 5. Unlock scroll and clear geometry synchronously after removing hero-intro-pending
      tl.add(() => {
        hero.classList.remove("hero-intro-pending");
        gsap.set(portal, {
          clearProps:
            "position,left,top,right,bottom,width,height,transform,borderRadius,opacity",
        });
        if (loader) gsap.set(loader, { display: "none" });
        if (flashes.length) gsap.set(flashes, { display: "none" });
        startScroll();
      }, 3.04);

      // 6. Reveal Nav + PropAngel wordmark + rising cutout tower + side facts seamlessly overlapped
      if (nav) {
        tl.to(nav, { opacity: 1, y: 0, duration: 0.75, ease: "power3.out" }, 2.52);
      }
      if (wordChars.length) {
        tl.to(
          wordChars,
          { yPercent: 0, duration: 1.1, stagger: 0.035, ease: "expo.out" },
          2.6
        );
      }
      if (buildingEl) {
        tl.to(
          buildingEl,
          { yPercent: 0, opacity: 1, duration: 1.25, ease: "expo.out" },
          2.68
        );
      }
      if (tagEl) {
        tl.to(tagEl, { y: 0, opacity: 1, duration: 0.85, ease: "power3.out" }, 2.74);
      }
      if (sideItems.length) {
        tl.to(
          sideItems,
          { y: 0, opacity: 1, duration: 0.85, stagger: 0.08, ease: "power3.out" },
          2.82
        );
      }

      bindScrollAndPointerParallax();
    }, hero);

    // Failsafe: never leave hero content hidden if intro stalls (slow network)
    const failsafe = window.setTimeout(() => {
      if (hasPlayedIntroThisSession || !hero.isConnected) return;
      hasPlayedIntroThisSession = true;
      hero.classList.remove("hero-intro-pending");
      gsap.set(portal, {
        clearProps:
          "position,left,top,right,bottom,width,height,transform,borderRadius,opacity",
      });
      if (loader) gsap.set(loader, { display: "none" });
      const flashEls = [
        flash1Ref.current,
        flash2Ref.current,
        flash3Ref.current,
      ].filter(Boolean) as HTMLElement[];
      if (flashEls.length) gsap.set(flashEls, { display: "none" });
      setIntroDone(true);
      gsap.set(
        hero.querySelectorAll(
          ".hero-building,.hero-tag,.hero-side-item,.hero-word-char,header"
        ),
        { opacity: 1, y: 0, yPercent: 0 }
      );
      startScroll();
      ScrollTrigger.refresh();
    }, 4800);

    return () => {
      window.clearTimeout(failsafe);
      removePointer();
      ctx.revert();
      startScroll();
    };
  }, [startScroll, stopScroll]);

  return (
    <section
      ref={heroRef}
      id="top"
      className={`relative h-[100svh] min-h-[640px] w-full overflow-hidden bg-gradient-to-b from-[#F7F4EF] to-[#EFEAE2] ${
        !introDone ? "hero-intro-pending" : ""
      }`}
    >
      <Navbar variant="hero-light" navRef={navRef} />

      {/* Expanding portal container that becomes the clean architectural hero canvas */}
      <div
        ref={portalRef}
        className="hero-portal absolute inset-0 z-10 overflow-hidden bg-gradient-to-b from-[#F7F4EF] to-[#EFEAE2]"
      >
        {/* Intro flashes only if intro runs */}
        {!introDone && (<>
        <div
          ref={flash1Ref}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-50"
        >
          <Image
            src="/images/editorial/intro-1.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        </div>
        <div
          ref={flash2Ref}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-40"
        >
          <Image
            src="/images/editorial/intro-2.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        </div>
        <div
          ref={flash3Ref}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-30"
        >
          <Image
            src="/images/editorial/intro-3.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        </div>

        </>)}
        {/* Settled PropAngel Architectural Hero Stage */}
        <div className="relative mx-auto h-full w-full max-w-[1440px] px-5 pb-8 pt-[calc(76px+4svh)] sm:px-8 sm:pt-28 md:px-12">
          {/* Top tagline */}
          <p className="hero-tag relative z-10 mx-auto max-w-[30ch] text-center font-display text-[13.5px] font-light leading-snug tracking-[-0.015em] text-[#2B2926] sm:max-w-none sm:text-[clamp(1rem,1.9vw,1.65rem)]">
            Premium residential &amp; commercial towers · Mira Road, Mumbai
          </p>

          {/* Giant PROPANGEL architectural wordmark behind the tower cutout */}
          <div ref={wordWrapRef} className="relative z-10 mt-3 will-change-transform sm:mt-2">
            <h1
              aria-label="PropAngel"
              className="font-display flex justify-center overflow-hidden py-[0.04em] text-[clamp(2.65rem,14.8vw,13.5rem)] font-normal leading-[0.9] tracking-[-0.045em] text-[#141311] select-none sm:text-[clamp(2.35rem,12.6vw,13.5rem)]"
            >
              {WORDMARK.split("").map((ch, idx) => (
                <span
                  key={idx}
                  aria-hidden="true"
                  className="hero-word-char inline-block"
                >
                  {ch}
                </span>
              ))}
            </h1>
          </div>

          <p className="hero-side-item relative z-10 mx-auto mt-2.5 max-w-[34ch] text-center text-[13.5px] leading-[1.45] text-[#5C574F] lg:hidden">
            MahaRERA-registered advisory · 15+ years across Mumbai
          </p>

          {/* Warm champagne ambient glow behind the building (softly contained above bottom edge) */}
          <span
            aria-hidden="true"
            className="hero-glow pointer-events-none absolute bottom-[12%] left-1/2 z-0 h-[44vh] w-[92vw] -translate-x-1/2 rounded-full sm:bottom-[14%] sm:h-[54vh] sm:w-[68vw]"
            style={{
              background:
                "radial-gradient(closest-side, rgba(216,190,150,0.38) 0%, rgba(216,190,150,0.14) 52%, rgba(216,190,150,0) 100%)",
            }}
          />

          {/* Foreground Cutout Building Layer (softly masked & blended into #EFEAE2 at base) */}
          <div
            ref={stageRef}
            className="pointer-events-none absolute inset-0 z-20 flex items-end justify-center will-change-transform"
          >
            <div
              ref={depthRef}
              className="relative flex justify-center"
              style={{
                maskImage:
                  "linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 68%, rgba(0,0,0,0.5) 86%, rgba(0,0,0,0) 100%)",
                WebkitMaskImage:
                  "linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 68%, rgba(0,0,0,0.5) 86%, rgba(0,0,0,0) 100%)",
              }}
            >
              <Image
                src="/images/hero-building.webp"
                alt="Modern sandstone-and-glass residential high-rise tower cutout"
                width={420}
                height={551}
                priority
                className="hero-building relative block aspect-[420/551] h-[min(64svh,126vw)] w-auto max-w-none select-none object-contain drop-shadow-[0_24px_34px_rgba(32,24,14,0.16)] sm:h-[min(64svh,80vw)] lg:h-[min(66vh,54vw)] xl:h-[min(71vh,68vw)]"
              />
            </div>
          </div>

          {/* Smooth atmospheric #EFEAE2 mist fade across the bottom of the hero on all viewports */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 z-25 h-36 sm:h-48"
            style={{
              background:
                "linear-gradient(to top, #EFEAE2 0%, rgba(239,234,226,0.88) 28%, rgba(239,234,226,0.35) 65%, rgba(239,234,226,0) 100%)",
            }}
          />

          {/* Bottom-Left Editorial Copy + CTA */}
          <div className="absolute bottom-6 left-5 right-5 z-30 flex flex-col items-center text-center lg:bottom-12 lg:left-12 lg:right-auto lg:max-w-[240px] xl:max-w-[280px] lg:items-start lg:text-left">
            <p className="hero-side-item mb-5 hidden text-[14.5px] leading-relaxed text-[#2B2926] xl:text-[15px] lg:block">
              MahaRERA-registered advisory led by Pardeep Madhyani. Buy, sell,
              rent, and invest across Mumbai.
            </p>
            <div className="hero-side-item">
              <MagneticButton to="/projects" variant="dark" size="md">
                Explore projects
              </MagneticButton>
            </div>
          </div>

          {/* Bottom-Right Facts & Smooth Scroll Cue */}
          <div className="absolute bottom-6 right-5 z-30 hidden flex-col items-end gap-4 lg:bottom-12 lg:right-12 lg:flex">
            <ul className="hero-side-item flex items-center text-[13px] font-medium text-[#2B2926]">
              <li>MahaRERA A51700042696</li>
              <li className="before:mx-3.5 before:inline-block before:h-3 before:w-[1px] before:bg-current before:opacity-30 before:align-middle before:content-['']">
                15+ Years
              </li>
              <li className="before:mx-3.5 before:inline-block before:h-3 before:w-[1px] before:bg-current before:opacity-30 before:align-middle before:content-['']">
                3,200+ Brokers
              </li>
            </ul>
            <button
              type="button"
              onClick={() => scrollTo("#intro", -12)}
              className="hero-side-item group inline-flex cursor-pointer items-center gap-3 border-b border-[#141311]/70 pb-1 text-[13px] font-medium text-[#141311] transition-colors hover:border-[#9E733B] hover:text-[#9E733B]"
            >
              <span>Scroll to discover</span>
              <span
                aria-hidden="true"
                className="relative h-3.5 w-[1px] overflow-hidden bg-[#141311]/25"
              >
                <span className="absolute inset-x-0 top-0 h-2 animate-bounce bg-[#9E733B]" />
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Zunar Exact Center-Split Brand Intro Overlay: PROP [portal] ANGEL */}
      {!introDone && (
        <div
          ref={loaderRef}
          aria-hidden="true"
          className="hero-loader font-display uppercase tracking-[-0.045em] text-[clamp(2.2rem,8.4vw,7.8rem)] font-normal leading-none"
        >
          <span className="hero-word">
            {"PROP".split("").map((ch, i) => (
              <span key={`p-${i}`} className="hero-glyph">
                {ch}
              </span>
            ))}
          </span>
          <span className="hero-gap" />
          <span className="hero-word">
            {"ANGEL".split("").map((ch, i) => (
              <span key={`a-${i}`} className="hero-glyph">
                {ch}
              </span>
            ))}
          </span>
        </div>
      )}
    </section>
  );
}
