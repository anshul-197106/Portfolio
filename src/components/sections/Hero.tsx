"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useState, useRef } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowDown, Github, Linkedin, Mail, Download, Sparkles } from "lucide-react";
import { personalInfo } from "@/lib/data";

// Animated text component for name
const AnimatedName = ({ text }: { text: string }) => {
    return (
        <span className="inline-flex overflow-hidden">
            {text.split("").map((char, index) => (
                <motion.span
                    key={index}
                    initial={{ y: 100, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{
                        duration: 0.5,
                        delay: index * 0.05,
                        ease: [0.23, 1, 0.32, 1],
                    }}
                    className="inline-block"
                >
                    {char === " " ? "\u00A0" : char}
                </motion.span>
            ))}
        </span>
    );
};

// Typing effect for role
const TypingEffect = ({ words }: { words: string[] }) => {
    const [currentWord, setCurrentWord] = useState(0);
    const [currentText, setCurrentText] = useState("");
    const [isDeleting, setIsDeleting] = useState(false);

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
            <motion.span
                animate={{ opacity: [1, 0] }}
                transition={{ duration: 0.5, repeat: Infinity, repeatType: "reverse" }}
                className="inline-block w-[3px] h-8 md:h-12 bg-primary ml-1"
            />
        </span>
    );
};

// Floating shapes component
const FloatingShapes = () => {
    const shapes = [
        { size: 300, x: "10%", y: "20%", delay: 0, color: "from-purple-500/20 to-cyan-500/20" },
        { size: 200, x: "80%", y: "30%", delay: 1, color: "from-cyan-500/20 to-pink-500/20" },
        { size: 250, x: "70%", y: "70%", delay: 2, color: "from-pink-500/20 to-purple-500/20" },
        { size: 180, x: "20%", y: "75%", delay: 1.5, color: "from-blue-500/20 to-purple-500/20" },
        { size: 150, x: "50%", y: "10%", delay: 0.5, color: "from-purple-500/30 to-blue-500/20" },
    ];

    return (
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
            {shapes.map((shape, index) => (
                <motion.div
                    key={index}
                    className={`absolute rounded-full bg-gradient-to-br ${shape.color} blur-3xl animate-morph`}
                    style={{
                        width: shape.size,
                        height: shape.size,
                        left: shape.x,
                        top: shape.y,
                    }}
                    animate={{
                        x: [0, 30, -30, 0],
                        y: [0, -30, 30, 0],
                        scale: [1, 1.1, 0.9, 1],
                    }}
                    transition={{
                        duration: 10,
                        delay: shape.delay,
                        repeat: Infinity,
                        repeatType: "reverse",
                        ease: "easeInOut",
                    }}
                />
            ))}
        </div>
    );
};

// Grid pattern background
const GridPattern = () => {
    return (
        <div className="absolute inset-0 pointer-events-none opacity-30">
            <div
                className="absolute inset-0"
                style={{
                    backgroundImage: `
            linear-gradient(rgba(139, 92, 246, 0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(139, 92, 246, 0.1) 1px, transparent 1px)
          `,
                    backgroundSize: '50px 50px',
                }}
            />
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/50 to-background" />
        </div>
    );
};

export default function Hero() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollY } = useScroll();
    const y = useTransform(scrollY, [0, 500], [0, 150]);
    const opacity = useTransform(scrollY, [0, 400], [1, 0]);

    const roles = [
        "AI/ML Developer",
        "Full Stack Engineer",
        "Problem Solver",
        "Tech Enthusiast",
    ];

    return (
        <section
            id="home"
            ref={containerRef}
            className="relative min-h-screen flex items-center justify-center overflow-hidden"
        >
            {/* Background Elements */}
            <GridPattern />
            <FloatingShapes />

            {/* Main Content */}
            <motion.div
                style={{ y, opacity }}
                className="relative z-10 w-full text-center"
            >
                {/* Greeting Badge */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8 border border-primary/20"
                >
                    <Sparkles className="w-4 h-4 text-primary" />
                    <span className="text-sm text-muted-foreground">Welcome to my portfolio</span>
                </motion.div>

                {/* Name */}
                <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6">
                    <span className="text-foreground">Hi, I&apos;m </span>
                    <AnimatedName text={personalInfo.name} />
                </h1>

                {/* Role with Typing Effect */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.5, delay: 1 }}
                    className="text-2xl md:text-4xl font-medium mb-8 h-12 md:h-16 flex items-center justify-center"
                >
                    <TypingEffect words={roles} />
                </motion.div>

                {/* Bio */}
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 1.2 }}
                    className="text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto mb-12 leading-relaxed"
                >
                    B.Tech student specializing in AI/ML at Lovely Professional University.
                    Building intelligent systems and full-stack applications that solve real-world problems.
                </motion.p>

                {/* CTA Buttons */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 1.4 }}
                    className="flex flex-col sm:flex-row items-center justify-center gap-4"
                >
                    <Button
                        size="lg"
                        className="rounded-full px-8 gradient-bg text-white shadow-lg shadow-purple-500/25 hover:shadow-purple-500/40 hover:scale-105 transition-all duration-300"
                        asChild
                    >
                        <Link href="#projects">
                            View My Work
                        </Link>
                    </Button>
                    <Button
                        size="lg"
                        variant="outline"
                        className="rounded-full px-8 border-primary/30 hover:bg-primary/10 hover:border-primary hover:scale-105 transition-all duration-300"
                        asChild
                    >
                        <Link href="#contact">
                            Get In Touch
                        </Link>
                    </Button>
                </motion.div>

                {/* Social Links */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.6, delay: 1.6 }}
                    className="flex items-center justify-center gap-4 mt-12"
                >
                    {[
                        { icon: Github, href: personalInfo.github, label: "GitHub" },
                        { icon: Linkedin, href: personalInfo.linkedin, label: "LinkedIn" },
                        { icon: Mail, href: `mailto:${personalInfo.email}`, label: "Email" },
                    ].map((social, index) => (
                        <motion.div
                            key={social.label}
                            whileHover={{ y: -3 }}
                            whileTap={{ scale: 0.95 }}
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
                </motion.div>
            </motion.div>

            {/* Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 2 }}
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
