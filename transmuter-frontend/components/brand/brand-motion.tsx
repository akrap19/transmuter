"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import {
  createHeroPointer,
  pageScrollProgress,
  revealObserver,
  watchWaterfall,
} from "@/components/brand/brand-motion-effects";

export function BrandMotion() {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    const header = document.querySelector("[data-header]");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const reveals = document.querySelectorAll(".reveal");
    const observer = revealObserver(reveals, reduce);
    const waterfall = watchWaterfall(reduce);
    const hero = document.querySelector<HTMLElement>(".home-hero");
    const depth = document.querySelector<HTMLElement>(".hero-depth");
    const pointer = createHeroPointer(hero, depth);
    let frame = 0;
    let scrollHeight = root.scrollHeight;

    const writeScroll = () => {
      root.style.setProperty("--progress", pageScrollProgress(window.scrollY, scrollHeight, window.innerHeight));
      header?.classList.toggle("scrolled", window.scrollY > 24);
    };
    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        writeScroll();
      });
    };
    const onResize = () => {
      scrollHeight = root.scrollHeight;
      pointer.measure();
      onScroll();
    };
    const onPointer = (event: PointerEvent) => {
      root.style.setProperty("--mouse-x", `${event.clientX}px`);
      root.style.setProperty("--mouse-y", `${event.clientY}px`);
    };

    scrollHeight = root.scrollHeight;
    frame = requestAnimationFrame(() => {
      frame = 0;
      writeScroll();
    });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });
    if (window.matchMedia("(pointer:fine)").matches) {
      window.addEventListener("pointermove", onPointer, { passive: true });
      hero?.addEventListener("pointermove", pointer.move, { passive: true });
      hero?.addEventListener("pointerleave", pointer.leave, { passive: true });
    }

    return () => {
      observer?.disconnect();
      waterfall?.disconnect();
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onPointer);
      hero?.removeEventListener("pointermove", pointer.move);
      hero?.removeEventListener("pointerleave", pointer.leave);
    };
  }, [pathname]);

  return (
    <>
      <div aria-hidden className="page-noise" />
      <div aria-hidden className="cursor-glow" />
      <div aria-hidden className="scroll-progress">
        <span />
      </div>
    </>
  );
}
