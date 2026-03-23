"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useState, useRef } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import gsap from "gsap";
import { Button } from "@/components/ui/button";
import { ArrowDown, Github, Linkedin, Mail, Sparkles } from "lucide-react";
import { personalInfo } from "@/lib/data";

// Dynamically import Three.js scene (client-only)
const HeroScene = dynamic(() => import("@/components/three/HeroScene"), {
  ssr: false,
  loading: () => null,
});

// GSAP-powered animated name
const AnimatedName = ({ text }: { text: string }) => {
  const containerRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    const chars = containerRef.current.querySelectorAll(".hero-char");

    gsap.fromTo(
      chars,
      { y: 120, opacity: 0, rotateX: 90 },
      {
        y: 0,
        opacity: 1,
        rotateX: 0,
        duration: 0.8,
        stagger: 0.04,
        ease: "back.out(1.7)",
        delay: 0.3,
      }
    );
  }, []);

  return (
    <span ref={containerRef} className="inline-flex overflow-hidden" style={{ perspective: "600px" }}>
      {text.split("").map((char, index) => (
        <span
          key={index}
          className="hero-char inline-block gradient-text"
          style={{ transformOrigin: "bottom center" }}
        >
          {char === " " ? "\u00A0" : char}
        </span>
      ))}
    </span>
  );
};

// Typing effect for role with GSAP cursor blink
const TypingEffect = ({ words }: { words: string[] }) => {
  const [currentWord, setCurrentWord] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const cursorRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (cursorRef.current) {
      gsap.to(cursorRef.current, {
        opacity: 0,
        duration: 0.5,
        repeat: -1,
        yoyo: true,
        ease: "power1.inOut",
      });
    }
  }, []);

  useEffect(() => {
    const word = words[currentWord];
    const timeout = setTimeout(
      () => {
        if (!isDeleting) {
          if (currentText.length < word.length) {
            setCurrentText(word.slice(0, currentText.length + 1));
          } else {
            setTimeout(() => setIsDeleting(true), 2000);
          }
        } else {
          if (currentText.length > 0) {
            setCurrentText(word.slice(0, currentText.length - 1));
          } else {
            setIsDeleting(false);
            setCurrentWord((prev) => (prev + 1) % words.length);
          }
        }
      },
      isDeleting ? 50 : 100
    );
    return () => clearTimeout(timeout);
  }, [currentText, isDeleting, currentWord, words]);

  return (
    <span className="inline-flex items-center">
      <span className="gradient-text">{currentText}</span>
      <span
        ref={cursorRef}
        className="inline-block w-[3px] h-8 md:h-12 bg-primary ml-1"
      />
    </span>
  );
};

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, 150]);
  const opacity = useTransform(scrollY, [0, 400], [1, 0]);

  const roles = [
    "AI/ML Developer",
    "Full Stack Engineer",
    "Problem Solver",
    "Tech Enthusiast",
  ];

  // GSAP entrance animations
  useEffect(() => {
    if (!contentRef.current) return;

    const tl = gsap.timeline({ delay: 0.5 });

    tl.from(".hero-badge", {
      y: 30,
      opacity: 0,
      scale: 0.9,
      duration: 0.6,
      ease: "power3.out",
    })
      .from(
        ".hero-title-prefix",
        {
          y: 50,
          opacity: 0,
          duration: 0.6,
          ease: "power3.out",
        },
        "-=0.3"
      )
      .from(
        ".hero-role",
        {
          y: 40,
          opacity: 0,
          duration: 0.6,
          ease: "power3.out",
        },
        "-=0.2"
      )
      .from(
        ".hero-bio",
        {
          y: 30,
          opacity: 0,
          duration: 0.6,
          ease: "power3.out",
        },
        "-=0.2"
      )
      .from(
        ".hero-cta",
        {
          y: 30,
          opacity: 0,
          scale: 0.95,
          duration: 0.5,
          stagger: 0.1,
          ease: "power3.out",
        },
        "-=0.2"
      )
      .from(
        ".hero-social",
        {
          y: 20,
          opacity: 0,
          scale: 0.8,
          duration: 0.4,
          stagger: 0.08,
          ease: "back.out(1.7)",
        },
        "-=0.2"
      );

    return () => { tl.kill(); };
  }, []);

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Three.js 3D Background */}
      <HeroScene />

      {/* Grid Pattern */}
      <div className="absolute inset-0 pointer-events-none opacity-20">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `
            linear-gradient(rgba(139, 92, 246, 0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(139, 92, 246, 0.1) 1px, transparent 1px)
          `,
            backgroundSize: "50px 50px",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/50 to-background" />
      </div>

      {/* Main Content */}
      <motion.div
        ref={contentRef}
        style={{ y, opacity }}
        className="relative z-10 w-full text-center"
      >
        {/* Greeting Badge */}
        <div className="hero-badge inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8 border border-primary/20">
          <Sparkles className="w-4 h-4 text-primary" />
          <span className="text-sm text-muted-foreground">Welcome to my portfolio</span>
        </div>

        {/* Name */}
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6">
          <span className="hero-title-prefix text-foreground">Hi, I&apos;m </span>
          <AnimatedName text={personalInfo.name} />
        </h1>

        {/* Role with Typing Effect */}
        <div className="hero-role text-2xl md:text-4xl font-medium mb-8 h-12 md:h-16 flex items-center justify-center">
          <TypingEffect words={roles} />
        </div>

        {/* Bio */}
        <p className="hero-bio text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto mb-12 leading-relaxed">
          B.Tech student specializing in AI/ML at Lovely Professional University.
          Building intelligent systems and full-stack applications that solve real-world problems.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button
            size="lg"
            className="hero-cta rounded-full px-8 gradient-bg text-white shadow-lg shadow-purple-500/25 hover:shadow-purple-500/40 hover:scale-105 transition-all duration-300"
            asChild
          >
            <Link href="#projects">View My Work</Link>
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="hero-cta rounded-full px-8 border-primary/30 hover:bg-primary/10 hover:border-primary hover:scale-105 transition-all duration-300"
            asChild
          >
            <Link href="#contact">Get In Touch</Link>
          </Button>
        </div>

        {/* Social Links */}
        <div className="flex items-center justify-center gap-4 mt-12">
          {[
            { icon: Github, href: personalInfo.github, label: "GitHub" },
            { icon: Linkedin, href: personalInfo.linkedin, label: "LinkedIn" },
            { icon: Mail, href: `mailto:${personalInfo.email}`, label: "Email" },
          ].map((social) => (
            <motion.div
              key={social.label}
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.95 }}
              className="hero-social"
            >
              <Link
                href={social.href}
                target={social.href.startsWith("mailto") ? undefined : "_blank"}
                className="flex items-center justify-center w-12 h-12 rounded-full glass border border-primary/20 text-muted-foreground hover:text-primary hover:border-primary/50 transition-all duration-300"
                aria-label={social.label}
              >
                <social.icon className="w-5 h-5" />
              </Link>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 2.5 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="flex flex-col items-center gap-2 text-muted-foreground"
        >
          <span className="text-sm">Scroll Down</span>
          <ArrowDown className="w-5 h-5" />
        </motion.div>
      </motion.div>
    </section>
  );
}
