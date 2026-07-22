"use client";

import { useEffect, useRef } from "react";

export function useReveal<T extends HTMLElement>(threshold = 0.1) {
  const sectionRef = useRef<T>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("section-visible");
          entry.target.classList.remove("section-hidden");
          observer.unobserve(entry.target);
        });
      },
      { threshold }
    );

    section.querySelectorAll(".reveal").forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [threshold]);

  return sectionRef;
}
