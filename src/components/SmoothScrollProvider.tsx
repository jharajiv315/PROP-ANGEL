"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
} from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { usePathname } from "next/navigation";
import { markIntroPlayedThisSession } from "@/components/HeroZunarIntro";

gsap.registerPlugin(ScrollTrigger);

interface ScrollContextValue {
  scrollTo: (target: string | number | HTMLElement, offset?: number) => void;
  stopScroll: () => void;
  startScroll: () => void;
  refreshScroll: () => void;
}

const ScrollContext = createContext<ScrollContextValue>({
  scrollTo: () => {},
  stopScroll: () => {},
  startScroll: () => {},
  refreshScroll: () => {},
});

export function useSmoothScroll() {
  return useContext(ScrollContext);
}

export function SmoothScrollProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const lenisRef = useRef<Lenis | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced) {
      ScrollTrigger.refresh();
      return;
    }

    const lenis = new Lenis({
      lerp: 0.078,
      smoothWheel: true,
      wheelMultiplier: 0.9,
      touchMultiplier: 1.25,
    });

    lenisRef.current = lenis;
    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // Keep ScrollTrigger geometry exact as fonts load or layout height shifts
    let lastHeight = document.body.offsetHeight;
    let resizeTimer: number | undefined;
    const ro = new ResizeObserver(() => {
      const nextHeight = document.body.offsetHeight;
      if (Math.abs(nextHeight - lastHeight) < 4) return;
      lastHeight = nextHeight;
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => ScrollTrigger.refresh(), 140);
    });
    ro.observe(document.body);
    document.fonts?.ready.then(() => ScrollTrigger.refresh());

    const handleHashClick = (e: MouseEvent) => {
      if (
        e.defaultPrevented ||
        e.button !== 0 ||
        e.metaKey ||
        e.ctrlKey ||
        e.shiftKey ||
        e.altKey
      ) {
        return;
      }
      const target = e.target as Element | null;
      const anchor = target?.closest('a[href^="#"], a[href^="/#"]');
      const href = anchor?.getAttribute("href");
      if (!href || href === "#" || href === "/#") return;
      if (href.startsWith("/#") && window.location.pathname !== "/") return;
      const hash = href.startsWith("/#") ? href.slice(1) : href;
      const el = document.querySelector(hash);
      if (el instanceof HTMLElement) {
        e.preventDefault();
        lenis.start();
        lenis.scrollTo(el, { duration: 1.35, offset: -20 });
      }
    };

    document.addEventListener("click", handleHashClick);

    return () => {
      document.removeEventListener("click", handleHashClick);
      window.clearTimeout(resizeTimer);
      ro.disconnect();
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    // Once the user navigates to any internal page, skip the blocking hero intro on SPA return
    if (pathname !== "/") {
      markIntroPlayedThisSession();
    }

    const hash = window.location.hash;
    const hashEl =
      hash && hash.length > 1 ? document.querySelector(hash) : null;

    if (lenisRef.current) {
      lenisRef.current.start();
      if (hashEl instanceof HTMLElement) {
        lenisRef.current.scrollTo(hashEl, { duration: 1.1, offset: -20 });
      } else {
        lenisRef.current.scrollTo(0, { immediate: true });
      }
    } else if (hashEl instanceof HTMLElement) {
      hashEl.scrollIntoView({ behavior: "smooth" });
    } else {
      window.scrollTo(0, 0);
    }

    const timer1 = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 160);
    const timer2 = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 520);
    return () => {
      window.clearTimeout(timer1);
      window.clearTimeout(timer2);
    };
  }, [pathname]);

  const scrollTo = useCallback(
    (target: string | number | HTMLElement, offset = -16) => {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(target, { duration: 1.35, offset });
      } else if (typeof target === "string") {
        document.querySelector(target)?.scrollIntoView({ behavior: "smooth" });
      } else if (typeof target === "number") {
        window.scrollTo({ top: target, behavior: "smooth" });
      } else {
        target.scrollIntoView({ behavior: "smooth" });
      }
    },
    []
  );

  const stopScroll = useCallback(() => {
    lenisRef.current?.stop();
  }, []);

  const startScroll = useCallback(() => {
    lenisRef.current?.start();
  }, []);

  const refreshScroll = useCallback(() => {
    ScrollTrigger.refresh();
  }, []);

  return (
    <ScrollContext.Provider
      value={{ scrollTo, stopScroll, startScroll, refreshScroll }}
    >
      {children}
    </ScrollContext.Provider>
  );
}
