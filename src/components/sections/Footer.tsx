"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { personalInfo, navItems } from "@/lib/data";
import { Github, Linkedin, Mail, Heart, ArrowUp, Code2 } from "lucide-react";

export default function Footer() {
    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    const currentYear = new Date().getFullYear();

    return (
        <footer className="relative pt-16 pb-8 overflow-hidden">
            {/* Background gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-purple-500/5 via-transparent to-transparent" />

            {/* Top wave decoration */}
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />

            <div className="container mx-auto px-6 relative z-10">
                {/* Main Footer Content */}
                <div className="grid md:grid-cols-3 gap-12 mb-12">
                    {/* Brand Column */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        className="space-y-4"
                    >
                        <Link href="#home" className="inline-block">
                            <span className="text-3xl font-bold gradient-text">AB</span>
                        </Link>
                        <p className="text-muted-foreground leading-relaxed">
                            AI/ML Developer & Full Stack Engineer passionate about building intelligent systems and beautiful web applications.
                        </p>
                        <div className="flex gap-3 pt-2">
                            {[
                                { icon: Github, href: personalInfo.github, label: "GitHub" },
                                { icon: Linkedin, href: personalInfo.linkedin, label: "LinkedIn" },
                                { icon: Mail, href: `mailto:${personalInfo.email}`, label: "Email" },
                            ].map((social) => (
                                <motion.div key={social.label} whileHover={{ y: -3 }} whileTap={{ scale: 0.95 }}>
                                    <Link
                                        href={social.href}
                                        target={social.href.startsWith("mailto") ? undefined : "_blank"}
                                        className="flex items-center justify-center w-10 h-10 rounded-full border border-border/50 text-muted-foreground hover:text-primary hover:border-primary/50 hover:bg-primary/10 transition-all duration-300"
                                        aria-label={social.label}
                                    >
                                        <social.icon className="w-4 h-4" />
                                    </Link>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Quick Links Column */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className="space-y-4"
                    >
                        <h3 className="font-semibold text-lg">Quick Links</h3>
                        <nav className="grid grid-cols-2 gap-2">
                            {navItems.map((item) => (
                                <Link
                                    key={item.name}
                                    href={item.href}
                                    className="text-muted-foreground hover:text-primary transition-colors py-1"
                                >
                                    {item.name}
                                </Link>
                            ))}
                        </nav>
                    </motion.div>

                    {/* Contact Column */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="space-y-4"
                    >
                        <h3 className="font-semibold text-lg">Get In Touch</h3>
                        <div className="space-y-3 text-muted-foreground">
                            <p className="flex items-center gap-2">
                                <Mail className="w-4 h-4 text-primary" />
                                <Link href={`mailto:${personalInfo.email}`} className="hover:text-primary transition-colors">
                                    {personalInfo.email}
                                </Link>
                            </p>
                            <p>{personalInfo.location}</p>
                        </div>
                        <Button
                            variant="outline"
                            size="sm"
                            className="rounded-full gap-2 border-primary/30 hover:bg-primary/10 mt-4"
                            asChild
                        >
                            <Link href="#contact">
                                Let&apos;s Talk
                            </Link>
                        </Button>
                    </motion.div>
                </div>

                <Separator className="bg-border/50" />

                {/* Bottom Bar */}
                <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-8">
                    {/* Copyright */}
                    <motion.p
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        className="text-sm text-muted-foreground flex items-center gap-1"
                    >
                        © {currentYear} Anshul Bhuria. Made with
                        <Heart className="w-4 h-4 text-red-500 fill-red-500 inline" />
                        and
                        <Code2 className="w-4 h-4 text-primary inline" />
                    </motion.p>

                    {/* Back to top button */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                    >
                        <Button
                            variant="ghost"
                            size="sm"
                            onClick={scrollToTop}
                            className="rounded-full gap-2 hover:bg-primary/10 hover:text-primary"
                        >
                            <ArrowUp className="w-4 h-4" />
                            Back to Top
                        </Button>
                    </motion.div>
                </div>
            </div>
        </footer>
    );
}
