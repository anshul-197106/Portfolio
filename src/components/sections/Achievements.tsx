"use client";

import { motion } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import dynamic from "next/dynamic";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { certifications, achievements } from "@/lib/data";
import { Award, BadgeCheck, Trophy, ChevronRight } from "lucide-react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const AchievementsScene = dynamic(
  () => import("@/components/three/SectionScenes").then((mod) => mod.AchievementsScene),
  { ssr: false, loading: () => null }
);

const CertificationCard = ({
  cert,
  index,
}: {
  cert: (typeof certifications)[0];
  index: number;
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    const ctx = gsap.context(() => {
      gsap.from(ref.current, {
        x: index % 2 === 0 ? -60 : 60,
        opacity: 0,
        duration: 0.7,
        delay: index * 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ref.current,
          start: "top 88%",
          toggleActions: "play none none reverse",
        },
      });
    });
    return () => ctx.revert();
  }, [index]);

  return (
    <div
      ref={ref}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group"
    >
      <motion.div
        animate={{ y: isHovered ? -5 : 0 }}
        className="relative p-6 rounded-2xl bg-card border border-border/50 hover:border-primary/30 transition-all duration-300 overflow-hidden"
      >
        {/* Gradient background on hover */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: isHovered ? 0.1 : 0 }}
          className="absolute inset-0 bg-gradient-to-br from-purple-500 to-cyan-500"
        />

        <div className="relative z-10 flex items-start gap-4">
          {/* Icon */}
          <motion.div
            animate={{
              scale: isHovered ? 1.1 : 1,
              rotate: isHovered ? 10 : 0,
            }}
            className="flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10 text-2xl"
          >
            {cert.icon}
          </motion.div>

          <div className="flex-1">
            <h3 className="font-bold text-lg group-hover:text-primary transition-colors">
              {cert.title}
            </h3>
            <div className="flex items-center gap-2 mt-1 text-sm text-muted-foreground">
              <BadgeCheck className="w-4 h-4 text-primary" />
              <span>{cert.issuer}</span>
              <span className="text-border">•</span>
              <span>{cert.date}</span>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

const AchievementCard = ({
  achievement,
  index,
}: {
  achievement: (typeof achievements)[0];
  index: number;
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    const ctx = gsap.context(() => {
      gsap.from(ref.current, {
        y: 80,
        opacity: 0,
        scale: 0.85,
        rotationY: 15,
        duration: 0.8,
        delay: index * 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ref.current,
          start: "top 88%",
          toggleActions: "play none none reverse",
        },
      });
    });
    return () => ctx.revert();
  }, [index]);

  return (
    <div
      ref={ref}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group"
      style={{ perspective: "800px" }}
    >
      <motion.div
        animate={{
          y: isHovered ? -10 : 0,
        }}
        transition={{ type: "spring", stiffness: 400, damping: 30 }}
        className="relative p-6 rounded-3xl bg-card border border-border/50 hover:border-primary/30 transition-all duration-500 h-full"
      >
        {/* Glow effect */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: isHovered ? 0.5 : 0 }}
          className="absolute -inset-2 bg-gradient-to-r from-purple-500/20 via-cyan-500/20 to-pink-500/20 blur-xl -z-10 rounded-3xl"
        />

        {/* Icon */}
        <motion.div
          animate={{
            scale: isHovered ? 1.2 : 1,
            rotate: isHovered ? 15 : 0,
          }}
          transition={{ type: "spring", stiffness: 400, damping: 30 }}
          className="text-4xl mb-4"
        >
          {achievement.icon}
        </motion.div>

        <h3 className="font-bold text-lg mb-2 group-hover:text-primary transition-colors">
          {achievement.title}
        </h3>
        <p className="text-sm text-muted-foreground leading-relaxed">
          {achievement.description}
        </p>

        {/* Read more indicator */}
        <motion.div
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: isHovered ? 1 : 0, x: isHovered ? 0 : -10 }}
          className="flex items-center gap-1 text-primary text-sm mt-4"
        >
          <span>Learn more</span>
          <ChevronRight className="w-4 h-4" />
        </motion.div>
      </motion.div>
    </div>
  );
};

export default function Achievements() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      // Section header
      gsap.from(".achieve-header", {
        y: 60,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".achieve-header",
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
      });

      // Sub-headers
      gsap.from(".achieve-subheader", {
        x: -40,
        opacity: 0,
        duration: 0.6,
        stagger: 0.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".achieve-subheader",
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="achievements" ref={sectionRef} className="py-24 md:py-32 relative overflow-hidden">
      {/* 3D Background */}
      <AchievementsScene />

      {/* Background elements */}
      <div className="absolute top-1/2 left-1/2 w-[600px] h-[600px] bg-purple-500/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />

      <div className="relative z-10">
        {/* Section Header */}
        <div className="achieve-header text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Certifications & <span className="gradient-text">Achievements</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Recognition and milestones in my learning journey
          </p>
        </div>

        {/* Certifications */}
        <div className="mb-16">
          <div className="achieve-subheader flex items-center gap-3 mb-8">
            <div className="flex items-center justify-center w-10 h-10 rounded-full bg-primary/10">
              <Award className="w-5 h-5 text-primary" />
            </div>
            <h3 className="text-2xl font-bold">Certifications</h3>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            {certifications.map((cert, index) => (
              <CertificationCard key={cert.id} cert={cert} index={index} />
            ))}
          </div>
        </div>

        {/* Achievements */}
        <div>
          <div className="achieve-subheader flex items-center gap-3 mb-8">
            <div className="flex items-center justify-center w-10 h-10 rounded-full bg-primary/10">
              <Trophy className="w-5 h-5 text-primary" />
            </div>
            <h3 className="text-2xl font-bold">Achievements</h3>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {achievements.map((achievement, index) => (
              <AchievementCard key={achievement.id} achievement={achievement} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
