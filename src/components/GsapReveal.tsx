"use client";

import { useEffect, useRef, ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

type AnimationType = "fadeUp" | "fadeLeft" | "fadeRight" | "scaleUp" | "rotateIn" | "clipReveal" | "slideUp";

interface GsapRevealProps {
  children: ReactNode;
  animation?: AnimationType;
  delay?: number;
  duration?: number;
  className?: string;
  stagger?: number;
}

const animationConfigs: Record<AnimationType, { from: gsap.TweenVars }> = {
  fadeUp: {
    from: { y: 80, opacity: 0 },
  },
  fadeLeft: {
    from: { x: -80, opacity: 0 },
  },
  fadeRight: {
    from: { x: 80, opacity: 0 },
  },
  scaleUp: {
    from: { scale: 0.8, opacity: 0 },
  },
  rotateIn: {
    from: { rotation: 10, y: 50, opacity: 0 },
  },
  clipReveal: {
    from: { clipPath: "polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)", opacity: 0 },
  },
  slideUp: {
    from: { y: 120, opacity: 0, skewY: 3 },
  },
};

export default function GsapReveal({
  children,
  animation = "fadeUp",
  delay = 0,
  duration = 1,
  className = "",
  stagger = 0,
}: GsapRevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const config = animationConfigs[animation];

    const ctx = gsap.context(() => {
      gsap.from(element, {
        ...config.from,
        duration,
        delay,
        ease: animation === "clipReveal" ? "power4.inOut" : "power3.out",
        scrollTrigger: {
          trigger: element,
          start: "top 88%",
          end: "bottom 20%",
          toggleActions: "play none none reverse",
        },
      });
    });

    return () => ctx.revert();
  }, [animation, delay, duration]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
