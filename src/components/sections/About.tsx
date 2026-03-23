"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useEffect } from "react";
import Image from "next/image";
import dynamic from "next/dynamic";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MapPin, GraduationCap, Code2, Download, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { personalInfo } from "@/lib/data";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const AboutScene = dynamic(
  () => import("@/components/three/SectionScenes").then((mod) => mod.AboutScene),
  { ssr: false, loading: () => null }
);

const stats = [
  { label: "Projects Completed", value: 10, icon: Code2 },
  { label: "Certifications", value: 4, icon: GraduationCap },
  { label: "Tech Stack", value: 15, icon: Sparkles },
];

// GSAP-powered counter
function AnimatedCounter({ value, suffix = "+" }: { value: number; suffix?: string }) {
  const counterRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = counterRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      const obj = { val: 0 };
      gsap.to(obj, {
        val: value,
        duration: 2,
        ease: "power2.out",
        scrollTrigger: {
          trigger: el,
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
        onUpdate: () => {
          if (el) el.textContent = Math.round(obj.val) + suffix;
        },
      });
    });

    return () => ctx.revert();
  }, [value, suffix]);

  return <span ref={counterRef}>0{suffix}</span>;
}

export default function About() {
  const ref = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  // GSAP animations
  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      // Section title reveal
      gsap.from(".about-title", {
        y: 60,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".about-title",
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
      });

      // Left card 3D entrance
      gsap.from(".about-card", {
        x: -100,
        opacity: 0,
        rotationY: 15,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".about-card",
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      });

      // Right content slide in
      gsap.from(".about-content", {
        x: 100,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".about-content",
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      });

      // Bio text word-by-word reveal
      gsap.from(".about-bio", {
        y: 40,
        opacity: 0,
        duration: 0.8,
        delay: 0.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".about-bio",
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
      });

      // Quick facts stagger
      gsap.from(".about-fact", {
        x: 40,
        opacity: 0,
        duration: 0.6,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".about-facts",
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
      });

      // Stat cards stagger with scale
      gsap.from(".about-stat", {
        y: 50,
        opacity: 0,
        scale: 0.85,
        duration: 0.6,
        stagger: 0.1,
        ease: "back.out(1.7)",
        scrollTrigger: {
          trigger: ".about-stats",
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="about" ref={sectionRef} className="py-24 md:py-32 relative overflow-hidden">
      {/* 3D Background */}
      <AboutScene />

      {/* Background gradient orbs */}
      <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-purple-500/10 rounded-full blur-3xl -translate-y-1/2 -translate-x-1/2" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-cyan-500/10 rounded-full blur-3xl translate-x-1/3 translate-y-1/3" />

      <div className="relative z-10" ref={ref}>
        {/* Section Header */}
        <div className="about-title text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            About <span className="gradient-text">Me</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Get to know the person behind the code
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Column - Avatar and Info Card */}
          <div className="about-card relative" style={{ perspective: "1000px" }}>
            <div className="perspective-1000">
              <motion.div
                whileHover={{ rotateY: 5, rotateX: -5 }}
                transition={{ type: "spring", stiffness: 400, damping: 30 }}
                className="relative bg-card rounded-3xl p-8 border border-border/50 shadow-2xl shadow-purple-500/10"
              >
                {/* Gradient border effect */}
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-purple-500/20 via-cyan-500/20 to-pink-500/20 opacity-0 hover:opacity-100 transition-opacity duration-500 -z-10 blur-xl" />

                {/* Avatar */}
                <div className="relative w-48 h-48 mx-auto mb-8">
                  <div className="w-full h-full rounded-full bg-gradient-to-br from-purple-500 via-cyan-500 to-pink-500 p-1">
                    <div className="w-full h-full rounded-full overflow-hidden relative">
                      <Image
                        src="/avatar.jpg"
                        alt={personalInfo.name}
                        fill
                        className="object-cover"
                        priority
                      />
                    </div>
                  </div>
                  <div className="absolute inset-0 rounded-full bg-gradient-to-br from-purple-500/50 via-cyan-500/50 to-pink-500/50 blur-2xl -z-10 animate-pulse-glow" />
                </div>

                {/* Info */}
                <div className="text-center space-y-4">
                  <h3 className="text-2xl font-bold">{personalInfo.name}</h3>
                  <p className="text-primary font-medium">{personalInfo.title}</p>

                  <div className="flex items-center justify-center gap-2 text-muted-foreground">
                    <MapPin className="w-4 h-4" />
                    <span>{personalInfo.location}</span>
                  </div>

                  <Button
                    variant="outline"
                    className="rounded-full gap-2 mt-4 border-primary/30 hover:bg-primary/10"
                  >
                    <Download className="w-4 h-4" />
                    Download Resume
                  </Button>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Right Column - Bio and Stats */}
          <div className="about-content space-y-8">
            {/* Bio */}
            <div>
              <h3 className="text-2xl font-bold mb-4">Who Am I?</h3>
              <p className="about-bio text-muted-foreground leading-relaxed text-lg">
                {personalInfo.bio}
              </p>
            </div>

            {/* Quick Facts */}
            <div className="about-facts space-y-4">
              <h4 className="text-xl font-semibold">Quick Facts</h4>
              <ul className="space-y-3">
                {[
                  { icon: GraduationCap, text: "B.Tech in AI/ML at LPU" },
                  { icon: MapPin, text: "Based in Phagwara, Punjab" },
                  { icon: Code2, text: "Full Stack + AI/ML Development" },
                ].map((item, index) => (
                  <li key={index} className="about-fact flex items-center gap-3">
                    <span className="flex items-center justify-center w-10 h-10 rounded-full bg-primary/10 text-primary">
                      <item.icon className="w-5 h-5" />
                    </span>
                    <span className="text-foreground">{item.text}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Stats */}
            <div className="about-stats grid grid-cols-3 gap-4 pt-4">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="about-stat text-center p-4 rounded-2xl glass border border-border/50"
                >
                  <stat.icon className="w-6 h-6 mx-auto text-primary mb-2" />
                  <div className="text-2xl md:text-3xl font-bold gradient-text">
                    <AnimatedCounter value={stat.value} />
                  </div>
                  <div className="text-xs md:text-sm text-muted-foreground mt-1">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
