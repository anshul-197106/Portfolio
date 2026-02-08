"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { User, MapPin, GraduationCap, Code2, Download, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { personalInfo, skills } from "@/lib/data";

const stats = [
    { label: "Projects Completed", value: "10+", icon: Code2 },
    { label: "Certifications", value: "4+", icon: GraduationCap },
    { label: "Tech Stack", value: "15+", icon: Sparkles },
];

export default function About() {
    const ref = useRef<HTMLDivElement>(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    return (
        <section id="about" className="py-24 md:py-32 relative overflow-hidden">
            {/* Background gradient orbs */}
            <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-purple-500/10 rounded-full blur-3xl -translate-y-1/2 -translate-x-1/2" />
            <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-cyan-500/10 rounded-full blur-3xl translate-x-1/3 translate-y-1/3" />

            <div className="relative z-10" ref={ref}>
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-bold mb-4">
                        About <span className="gradient-text">Me</span>
                    </h2>
                    <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                        Get to know the person behind the code
                    </p>
                </motion.div>

                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    {/* Left Column - Avatar and Info Card */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="relative"
                    >
                        {/* 3D Card */}
                        <div className="perspective-1000">
                            <motion.div
                                whileHover={{ rotateY: 5, rotateX: -5 }}
                                transition={{ type: "spring", stiffness: 400, damping: 30 }}
                                className="relative bg-card rounded-3xl p-8 border border-border/50 shadow-2xl shadow-purple-500/10"
                            >
                                {/* Gradient border effect */}
                                <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-purple-500/20 via-cyan-500/20 to-pink-500/20 opacity-0 hover:opacity-100 transition-opacity duration-500 -z-10 blur-xl" />

                                {/* Avatar placeholder */}
                                <div className="relative w-48 h-48 mx-auto mb-8">
                                    <div className="w-full h-full rounded-full bg-gradient-to-br from-purple-500 via-cyan-500 to-pink-500 p-1 animate-spin-slow">
                                        <div className="w-full h-full rounded-full bg-card flex items-center justify-center">
                                            <span className="text-6xl font-bold gradient-text">AB</span>
                                        </div>
                                    </div>
                                    {/* Glow effect */}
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
                    </motion.div>

                    {/* Right Column - Bio and Stats */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.6, delay: 0.4 }}
                        className="space-y-8"
                    >
                        {/* Bio */}
                        <div>
                            <h3 className="text-2xl font-bold mb-4">Who Am I?</h3>
                            <p className="text-muted-foreground leading-relaxed text-lg">
                                {personalInfo.bio}
                            </p>
                        </div>

                        {/* Quick Facts */}
                        <div className="space-y-4">
                            <h4 className="text-xl font-semibold">Quick Facts</h4>
                            <ul className="space-y-3">
                                {[
                                    { icon: GraduationCap, text: "B.Tech in AI/ML at LPU" },
                                    { icon: MapPin, text: "Based in Phagwara, Punjab" },
                                    { icon: Code2, text: "Full Stack + AI/ML Development" },
                                ].map((item, index) => (
                                    <motion.li
                                        key={index}
                                        initial={{ opacity: 0, x: 20 }}
                                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                                        transition={{ duration: 0.4, delay: 0.6 + index * 0.1 }}
                                        className="flex items-center gap-3"
                                    >
                                        <span className="flex items-center justify-center w-10 h-10 rounded-full bg-primary/10 text-primary">
                                            <item.icon className="w-5 h-5" />
                                        </span>
                                        <span className="text-foreground">{item.text}</span>
                                    </motion.li>
                                ))}
                            </ul>
                        </div>

                        {/* Stats */}
                        <div className="grid grid-cols-3 gap-4 pt-4">
                            {stats.map((stat, index) => (
                                <motion.div
                                    key={stat.label}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                                    transition={{ duration: 0.4, delay: 0.8 + index * 0.1 }}
                                    className="text-center p-4 rounded-2xl glass border border-border/50"
                                >
                                    <stat.icon className="w-6 h-6 mx-auto text-primary mb-2" />
                                    <div className="text-2xl md:text-3xl font-bold gradient-text">
                                        {stat.value}
                                    </div>
                                    <div className="text-xs md:text-sm text-muted-foreground mt-1">
                                        {stat.label}
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
