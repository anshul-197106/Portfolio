"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import { useState, useEffect } from "react";
import { Menu, Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { navItems } from "@/lib/data";

export default function Navigation() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [activeSection, setActiveSection] = useState("home");
    const [isDark, setIsDark] = useState(true);
    const { scrollY } = useScroll();

    const navOpacity = useTransform(scrollY, [0, 100], [0.8, 1]);

    useEffect(() => {
        // Set dark mode by default
        document.documentElement.classList.add("dark");

        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);

            // Detect active section
            const sections = navItems.map(item => item.href.replace("#", ""));
            for (const section of sections.reverse()) {
                const element = document.getElementById(section);
                if (element) {
                    const rect = element.getBoundingClientRect();
                    if (rect.top <= 150) {
                        setActiveSection(section);
                        break;
                    }
                }
            }
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const toggleTheme = () => {
        setIsDark(!isDark);
        document.documentElement.classList.toggle("dark");
    };

    const scrollToSection = (href: string) => {
        const element = document.querySelector(href);
        if (element) {
            element.scrollIntoView({ behavior: "smooth" });
        }
    };

    return (
        <motion.header
            style={{
                opacity: navOpacity,
                ...(isScrolled
                    ? {
                        backgroundColor: isDark
                            ? "rgba(8, 5, 20, 0.85)"
                            : "rgba(235, 230, 255, 0.85)",
                        backdropFilter: "blur(20px) saturate(1.5)",
                        WebkitBackdropFilter: "blur(20px) saturate(1.5)",
                    }
                    : {}),
            }}
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled
                ? "py-3 shadow-lg shadow-purple-500/10 border-b border-purple-500/10"
                : "py-6 bg-transparent"
                }`}
        >
            <nav className="max-w-7xl mx-auto px-8 md:px-12 lg:px-16 xl:px-24 flex items-center justify-between">
                {/* Logo */}
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    <Link
                        href="#home"
                        onClick={(e) => {
                            e.preventDefault();
                            scrollToSection("#home");
                        }}
                        className="text-2xl font-bold gradient-text"
                    >
                        AB
                    </Link>
                </motion.div>

                {/* Desktop Navigation */}
                <motion.ul
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                    className="hidden lg:flex items-center gap-1"
                >
                    {navItems.map((item, index) => (
                        <motion.li
                            key={item.name}
                            initial={{ opacity: 0, y: -20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.3, delay: index * 0.05 }}
                        >
                            <button
                                onClick={() => scrollToSection(item.href)}
                                className={`relative px-4 py-2 text-sm font-medium transition-colors rounded-full ${activeSection === item.href.replace("#", "")
                                    ? "text-primary"
                                    : "text-muted-foreground hover:text-foreground"
                                    }`}
                            >
                                {activeSection === item.href.replace("#", "") && (
                                    <motion.span
                                        layoutId="activeSection"
                                        className="absolute inset-0 bg-primary/10 rounded-full"
                                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                                    />
                                )}
                                <span className="relative z-10">{item.name}</span>
                            </button>
                        </motion.li>
                    ))}
                </motion.ul>

                {/* Right Side Actions */}
                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="flex items-center gap-3"
                >
                    {/* Theme Toggle */}
                    <Button
                        variant="ghost"
                        size="icon"
                        onClick={toggleTheme}
                        className="rounded-full hover:bg-primary/10 hover:text-primary transition-all"
                    >
                        <motion.div
                            initial={false}
                            animate={{ rotate: isDark ? 0 : 180 }}
                            transition={{ duration: 0.3 }}
                        >
                            {isDark ? (
                                <Moon className="w-4 h-4" />
                            ) : (
                                <Sun className="w-4 h-4" />
                            )}
                        </motion.div>
                    </Button>

                    {/* Mobile Menu */}
                    <Sheet>
                        <SheetTrigger asChild className="lg:hidden">
                            <Button variant="ghost" size="icon" className="rounded-full">
                                <Menu className="w-5 h-5" />
                            </Button>
                        </SheetTrigger>
                        <SheetContent side="right" className="w-[300px] glass border-l border-border/50">
                            <div className="flex flex-col h-full py-8">
                                <div className="mb-8">
                                    <span className="text-2xl font-bold gradient-text">Anshul Bhuria</span>
                                </div>
                                <nav className="flex flex-col gap-2">
                                    {navItems.map((item) => (
                                        <button
                                            key={item.name}
                                            onClick={() => {
                                                scrollToSection(item.href);
                                            }}
                                            className={`px-4 py-3 text-left rounded-lg transition-colors ${activeSection === item.href.replace("#", "")
                                                ? "bg-primary/10 text-primary"
                                                : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                                                }`}
                                        >
                                            {item.name}
                                        </button>
                                    ))}
                                </nav>
                            </div>
                        </SheetContent>
                    </Sheet>
                </motion.div>
            </nav>
        </motion.header>
    );
}
