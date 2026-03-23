"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Register GSAP plugins
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export function useGsapScrollReveal(selector: string, options?: {
  y?: number;
  x?: number;
  scale?: number;
  rotation?: number;
  duration?: number;
  delay?: number;
  stagger?: number;
  start?: string;
  scrub?: boolean | number;
}) {
  useEffect(() => {
    const ctx = gsap.context(() => {
      const elements = document.querySelectorAll(selector);
      if (!elements.length) return;

      gsap.from(elements, {
        y: options?.y ?? 80,
        x: options?.x ?? 0,
        scale: options?.scale ?? 1,
        rotation: options?.rotation ?? 0,
        opacity: 0,
        duration: options?.duration ?? 1,
        delay: options?.delay ?? 0,
        stagger: options?.stagger ?? 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: elements[0],
          start: options?.start ?? "top 85%",
          end: "bottom 20%",
          toggleActions: "play none none reverse",
          scrub: options?.scrub ?? false,
        },
      });
    });

    return () => ctx.revert();
  }, [selector, options]);
}

export function useGsapMagneticEffect(ref: React.RefObject<HTMLElement | null>) {
  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = element.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;

      gsap.to(element, {
        x: x * 0.3,
        y: y * 0.3,
        duration: 0.4,
        ease: "power2.out",
      });
    };

    const handleMouseLeave = () => {
      gsap.to(element, {
        x: 0,
        y: 0,
        duration: 0.6,
        ease: "elastic.out(1, 0.3)",
      });
    };

    element.addEventListener("mousemove", handleMouseMove);
    element.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      element.removeEventListener("mousemove", handleMouseMove);
      element.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [ref]);
}

export function useGsapTextReveal(ref: React.RefObject<HTMLElement | null>) {
  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const ctx = gsap.context(() => {
      // Split text into words for animation
      const text = element.textContent || "";
      const words = text.split(" ");
      element.innerHTML = words
        .map(
          (word) =>
            `<span class="gsap-word" style="display:inline-block;overflow:hidden;"><span class="gsap-word-inner" style="display:inline-block;">${word}</span></span>`
        )
        .join(" ");

      gsap.from(element.querySelectorAll(".gsap-word-inner"), {
        y: 100,
        opacity: 0,
        duration: 0.8,
        stagger: 0.03,
        ease: "power3.out",
        scrollTrigger: {
          trigger: element,
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
      });
    });

    return () => ctx.revert();
  }, [ref]);
}

export function useGsapParallax(ref: React.RefObject<HTMLElement | null>, speed: number = 0.5) {
  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const ctx = gsap.context(() => {
      gsap.to(element, {
        y: () => speed * 100,
        ease: "none",
        scrollTrigger: {
          trigger: element,
          start: "top bottom",
          end: "bottom top",
          scrub: 1,
        },
      });
    });

    return () => ctx.revert();
  }, [ref, speed]);
}

export function useGsapCounter(ref: React.RefObject<HTMLElement | null>, endValue: number, duration: number = 2) {
  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const ctx = gsap.context(() => {
      const obj = { val: 0 };
      gsap.to(obj, {
        val: endValue,
        duration,
        ease: "power2.out",
        scrollTrigger: {
          trigger: element,
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
        onUpdate: () => {
          if (element) {
            element.textContent = Math.round(obj.val) + "+";
          }
        },
      });
    });

    return () => ctx.revert();
  }, [ref, endValue, duration]);
}

export function useGsapStaggerCards(containerSelector: string, cardSelector: string) {
  useEffect(() => {
    const ctx = gsap.context(() => {
      const container = document.querySelector(containerSelector);
      if (!container) return;

      const cards = container.querySelectorAll(cardSelector);
      if (!cards.length) return;

      gsap.from(cards, {
        y: 100,
        opacity: 0,
        scale: 0.9,
        rotationX: 15,
        duration: 0.8,
        stagger: {
          each: 0.1,
          from: "start",
        },
        ease: "power3.out",
        scrollTrigger: {
          trigger: container,
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      });
    });

    return () => ctx.revert();
  }, [containerSelector, cardSelector]);
}

// Horizontal scroll section
export function useGsapHorizontalScroll(containerRef: React.RefObject<HTMLElement | null>, panelSelector: string) {
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const ctx = gsap.context(() => {
      const panels = container.querySelectorAll(panelSelector);
      if (!panels.length) return;

      gsap.to(panels, {
        xPercent: -100 * (panels.length - 1),
        ease: "none",
        scrollTrigger: {
          trigger: container,
          pin: true,
          scrub: 1,
          snap: 1 / (panels.length - 1),
          end: () => "+=" + container.offsetWidth,
        },
      });
    });

    return () => ctx.revert();
  }, [containerRef, panelSelector]);
}

// Section entrance animation with clip-path reveal
export function useGsapClipReveal(ref: React.RefObject<HTMLElement | null>) {
  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        element,
        {
          clipPath: "polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)",
        },
        {
          clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
          duration: 1.2,
          ease: "power4.inOut",
          scrollTrigger: {
            trigger: element,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        }
      );
    });

    return () => ctx.revert();
  }, [ref]);
}
