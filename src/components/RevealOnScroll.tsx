"use client";

import { useEffect, useRef, type ReactNode } from "react";

export function RevealOnScroll({ children }: { children: ReactNode }) {
  const mainRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = mainRef.current;
    if (!root) return;
    const targets = Array.from(root.querySelectorAll<HTMLElement>("[data-reveal]"));
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let revealObserver: IntersectionObserver | undefined;

    const revealAll = () => {
      root.classList.remove("motion-ready");
      targets.forEach((target) => target.classList.add("is-revealed"));
    };
    const observeReveals = () => {
      revealObserver?.disconnect();
      if (reducedMotion.matches || typeof IntersectionObserver === "undefined") {
        revealAll();
        return;
      }
      targets.forEach((target) => target.classList.remove("is-revealed"));
      root.classList.add("motion-ready");
      targets.forEach((target) => {
        const bounds = target.getBoundingClientRect();
        if (bounds.bottom > 0 && bounds.top < window.innerHeight) target.classList.add("is-revealed");
      });
      revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12, rootMargin: "0px 0px -36px 0px" });
      targets.forEach((target) => revealObserver?.observe(target));
    };

    observeReveals();
    reducedMotion.addEventListener("change", observeReveals);
    return () => {
      revealObserver?.disconnect();
      reducedMotion.removeEventListener("change", observeReveals);
      root.classList.remove("motion-ready");
    };
  }, []);

  return <main id="main-content" ref={mainRef} tabIndex={-1}>{children}</main>;
}
