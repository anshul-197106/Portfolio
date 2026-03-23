"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useEffect } from "react";
import dynamic from "next/dynamic";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { education } from "@/lib/data";
import { GraduationCap, MapPin, Calendar, Award } from "lucide-react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const EducationScene = dynamic(
  () => import("@/components/three/SectionScenes").then((mod) => mod.EducationScene),
  { ssr: false, loading: () => null }
);

export default function Education() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      // Section header
      gsap.from(".edu-header", {
        y: 60,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".edu-header",
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
      });

      // Timeline line draw
      gsap.from(".edu-timeline-line", {
        scaleY: 0,
        transformOrigin: "top",
        duration: 1.5,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".edu-timeline",
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      });

      // Timeline cards stagger
      gsap.from(".edu-card", {
        y: 80,
        opacity: 0,
        scale: 0.92,
        duration: 0.8,
        stagger: 0.25,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".edu-timeline",
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      });

      // Timeline dots pop in
      gsap.from(".edu-dot", {
        scale: 0,
        opacity: 0,
        duration: 0.5,
        stagger: 0.25,
        ease: "back.out(2)",
        scrollTrigger: {
          trigger: ".edu-timeline",
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="education" ref={sectionRef} className="py-24 md:py-32 relative overflow-hidden">
      {/* 3D Background */}
      <EducationScene />

      {/* Background elements */}
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-purple-500/5 rounded-full blur-3xl -translate-x-1/3 translate-y-1/3" />
      <div className="absolute top-1/3 right-0 w-[400px] h-[400px] bg-cyan-500/5 rounded-full blur-3xl translate-x-1/3" />

      <div className="relative z-10">
        {/* Section Header */}
        <div className="edu-header text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            My <span className="gradient-text">Education</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Academic journey that shaped my technical foundation
          </p>
        </div>

        {/* Timeline */}
        <div className="edu-timeline relative max-w-4xl mx-auto">
          {/* Timeline line */}
          <div className="edu-timeline-line absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-purple-500 via-cyan-500 to-pink-500 md:-translate-x-1/2" />

          {education.map((edu, index) => (
            <div
              key={edu.id}
              className={`edu-card relative flex flex-col md:flex-row gap-8 mb-12 ${
                index % 2 === 0 ? "md:flex-row-reverse" : ""
              }`}
            >
              {/* Timeline dot */}
              <div className="edu-dot absolute left-0 md:left-1/2 w-5 h-5 rounded-full bg-gradient-to-br from-purple-500 to-cyan-500 -translate-x-1/2 border-4 border-background z-10 shadow-lg shadow-purple-500/50">
                <motion.div
                  animate={{ scale: [1, 1.5, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="absolute inset-0 rounded-full bg-purple-500/50"
                />
              </div>

              {/* Content area */}
              <div className={`ml-8 md:ml-0 md:w-1/2 ${index % 2 === 0 ? "md:pr-12" : "md:pl-12"}`}>
                <motion.div
                  whileHover={{ y: -5 }}
                  className="p-6 rounded-3xl bg-card border border-border/50 hover:border-primary/30 transition-all duration-300 shadow-lg hover:shadow-xl hover:shadow-purple-500/10"
                >
                  {/* Icon */}
                  <div className="flex items-center gap-4 mb-4">
                    <div className="flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br from-purple-500 to-cyan-500">
                      <span className="text-2xl">{edu.icon}</span>
                    </div>
                    <div>
                      <h3 className="text-xl font-bold">{edu.degree}</h3>
                      <p className="text-primary font-medium">{edu.specialization}</p>
                    </div>
                  </div>

                  {/* Details */}
                  <div className="space-y-3 text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <GraduationCap className="w-4 h-4 text-primary" />
                      <span>{edu.institution}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-primary" />
                      <span>{edu.location}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-primary" />
                      <span>{edu.duration}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Award className="w-4 h-4 text-primary" />
                      <span className="font-semibold text-foreground">{edu.grade}</span>
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* Empty space for timeline alignment */}
              <div className="hidden md:block md:w-1/2" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
