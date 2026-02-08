"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { personalInfo } from "@/lib/data";
import {
    Mail,
    Phone,
    MapPin,
    Send,
    Github,
    Linkedin,
    ArrowRight,
    Sparkles,
    Copy,
    Check
} from "lucide-react";

const ContactInfo = () => {
    const [copied, setCopied] = useState<string | null>(null);

    const copyToClipboard = (text: string, type: string) => {
        navigator.clipboard.writeText(text);
        setCopied(type);
        setTimeout(() => setCopied(null), 2000);
    };

    const contactDetails = [
        {
            icon: Mail,
            label: "Email",
            value: personalInfo.email,
            href: `mailto:${personalInfo.email}`,
            copyable: true,
        },
        {
            icon: Phone,
            label: "Phone",
            value: personalInfo.phone,
            href: `tel:${personalInfo.phone}`,
            copyable: true,
        },
        {
            icon: MapPin,
            label: "Location",
            value: personalInfo.location,
            href: null,
            copyable: false,
        },
    ];

    return (
        <div className="space-y-6">
            {contactDetails.map((item, index) => (
                <motion.div
                    key={item.label}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="flex items-center gap-4 group"
                >
                    <div className="flex items-center justify-center w-14 h-14 rounded-2xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white transition-all duration-300">
                        <item.icon className="w-6 h-6" />
                    </div>
                    <div className="flex-1">
                        <p className="text-sm text-muted-foreground">{item.label}</p>
                        {item.href ? (
                            <Link
                                href={item.href}
                                className="text-foreground font-medium hover:text-primary transition-colors"
                            >
                                {item.value}
                            </Link>
                        ) : (
                            <p className="text-foreground font-medium">{item.value}</p>
                        )}
                    </div>
                    {item.copyable && (
                        <Button
                            variant="ghost"
                            size="icon"
                            className="rounded-full hover:bg-primary/10"
                            onClick={() => copyToClipboard(item.value, item.label)}
                        >
                            {copied === item.label ? (
                                <Check className="w-4 h-4 text-green-500" />
                            ) : (
                                <Copy className="w-4 h-4" />
                            )}
                        </Button>
                    )}
                </motion.div>
            ))}
        </div>
    );
};

const ContactForm = () => {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        // Simulate form submission
        setTimeout(() => {
            setIsSubmitting(false);
            setIsSubmitted(true);
            setTimeout(() => setIsSubmitted(false), 3000);
        }, 1500);
    };

    return (
        <motion.form
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            onSubmit={handleSubmit}
            className="space-y-6"
        >
            <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                    <label htmlFor="name" className="text-sm font-medium">
                        Name
                    </label>
                    <Input
                        id="name"
                        placeholder="Your name"
                        className="rounded-xl bg-secondary/50 border-border/50 focus:border-primary h-12"
                        required
                    />
                </div>
                <div className="space-y-2">
                    <label htmlFor="email" className="text-sm font-medium">
                        Email
                    </label>
                    <Input
                        id="email"
                        type="email"
                        placeholder="your@email.com"
                        className="rounded-xl bg-secondary/50 border-border/50 focus:border-primary h-12"
                        required
                    />
                </div>
            </div>

            <div className="space-y-2">
                <label htmlFor="subject" className="text-sm font-medium">
                    Subject
                </label>
                <Input
                    id="subject"
                    placeholder="What's this about?"
                    className="rounded-xl bg-secondary/50 border-border/50 focus:border-primary h-12"
                    required
                />
            </div>

            <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-medium">
                    Message
                </label>
                <Textarea
                    id="message"
                    placeholder="Tell me about your project..."
                    className="rounded-xl bg-secondary/50 border-border/50 focus:border-primary min-h-[150px] resize-none"
                    required
                />
            </div>

            <Button
                type="submit"
                size="lg"
                disabled={isSubmitting}
                className="w-full rounded-full gap-2 gradient-bg text-white shadow-lg shadow-purple-500/25 hover:shadow-purple-500/40 transition-all duration-300"
            >
                {isSubmitting ? (
                    <>
                        <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                            className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
                        />
                        Sending...
                    </>
                ) : isSubmitted ? (
                    <>
                        <Check className="w-5 h-5" />
                        Message Sent!
                    </>
                ) : (
                    <>
                        <Send className="w-5 h-5" />
                        Send Message
                    </>
                )}
            </Button>
        </motion.form>
    );
};

export default function Contact() {
    const ref = useRef<HTMLDivElement>(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    return (
        <section id="contact" className="py-24 md:py-32 relative overflow-hidden">
            {/* Background elements */}
            <div className="absolute inset-0 bg-gradient-to-t from-purple-500/5 via-transparent to-transparent" />
            <div className="absolute bottom-0 left-1/4 w-[600px] h-[600px] bg-purple-500/10 rounded-full blur-3xl -translate-y-1/2" />
            <div className="absolute top-1/3 right-0 w-[400px] h-[400px] bg-cyan-500/10 rounded-full blur-3xl translate-x-1/2" />

            <div className="relative z-10" ref={ref}>
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6 border border-primary/20">
                        <Sparkles className="w-4 h-4 text-primary" />
                        <span className="text-sm text-muted-foreground">Let&apos;s work together</span>
                    </div>
                    <h2 className="text-4xl md:text-5xl font-bold mb-4">
                        Get In <span className="gradient-text">Touch</span>
                    </h2>
                    <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                        Have a project in mind or just want to chat? I&apos;d love to hear from you!
                    </p>
                </motion.div>

                <div className="grid lg:grid-cols-2 gap-16 max-w-6xl mx-auto">
                    {/* Left Column - Contact Info */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="space-y-10"
                    >
                        <div>
                            <h3 className="text-2xl font-bold mb-6">Contact Information</h3>
                            <ContactInfo />
                        </div>

                        {/* Social Links */}
                        <div>
                            <h4 className="text-lg font-semibold mb-4">Follow Me</h4>
                            <div className="flex gap-4">
                                {[
                                    { icon: Github, href: personalInfo.github, label: "GitHub" },
                                    { icon: Linkedin, href: personalInfo.linkedin, label: "LinkedIn" },
                                ].map((social) => (
                                    <motion.div
                                        key={social.label}
                                        whileHover={{ y: -5 }}
                                        whileTap={{ scale: 0.95 }}
                                    >
                                        <Link
                                            href={social.href}
                                            target="_blank"
                                            className="flex items-center gap-2 px-6 py-3 rounded-full border border-border/50 hover:border-primary/50 hover:bg-primary/10 transition-all duration-300"
                                        >
                                            <social.icon className="w-5 h-5" />
                                            <span>{social.label}</span>
                                            <ArrowRight className="w-4 h-4" />
                                        </Link>
                                    </motion.div>
                                ))}
                            </div>
                        </div>

                        {/* CTA Card */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.6, delay: 0.4 }}
                            className="p-6 rounded-3xl bg-gradient-to-br from-purple-500/20 via-cyan-500/10 to-pink-500/20 border border-primary/20"
                        >
                            <h4 className="text-xl font-bold mb-2">Ready to Start a Project?</h4>
                            <p className="text-muted-foreground mb-4">
                                Let&apos;s collaborate and build something amazing together!
                            </p>
                            <Button
                                variant="outline"
                                className="rounded-full gap-2 border-primary/30 hover:bg-primary/10"
                                asChild
                            >
                                <Link href={`mailto:${personalInfo.email}`}>
                                    <Mail className="w-4 h-4" />
                                    Send an Email
                                </Link>
                            </Button>
                        </motion.div>
                    </motion.div>

                    {/* Right Column - Contact Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.6, delay: 0.4 }}
                        className="p-8 rounded-3xl bg-card border border-border/50 shadow-xl"
                    >
                        <h3 className="text-2xl font-bold mb-6">Send a Message</h3>
                        <ContactForm />
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
