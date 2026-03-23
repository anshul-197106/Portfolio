"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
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
  Check,
} from "lucide-react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const ContactScene = dynamic(
  () => import("@/components/three/SectionScenes").then((mod) => mod.ContactScene),
  { ssr: false, loading: () => null }
);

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
        <div key={item.label} className="contact-info-item flex items-center gap-4 group">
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
        </div>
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

    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setTimeout(() => setIsSubmitted(false), 3000);
    }, 1500);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid md:grid-cols-2 gap-4">
        <div className="contact-form-field space-y-2">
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
        <div className="contact-form-field space-y-2">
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

      <div className="contact-form-field space-y-2">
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

      <div className="contact-form-field space-y-2">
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
        className="contact-form-button w-full rounded-full gap-2 gradient-bg text-white shadow-lg shadow-purple-500/25 hover:shadow-purple-500/40 transition-all duration-300"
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
    </form>
  );
};

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      // Header
      gsap.from(".contact-header", {
        y: 60,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".contact-header",
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
      });

      // Left column slide in
      gsap.from(".contact-left", {
        x: -80,
        opacity: 0,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".contact-left",
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
      });

      // Contact info items stagger
      gsap.from(".contact-info-item", {
        x: -40,
        opacity: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".contact-left",
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      });

      // Right column (form) slide in
      gsap.from(".contact-right", {
        x: 80,
        opacity: 0,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".contact-right",
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
      });

      // Form fields stagger
      gsap.from(".contact-form-field", {
        y: 30,
        opacity: 0,
        duration: 0.5,
        stagger: 0.08,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".contact-right",
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      });

      // Submit button bounce
      gsap.from(".contact-form-button", {
        y: 20,
        opacity: 0,
        scale: 0.9,
        duration: 0.6,
        delay: 0.4,
        ease: "back.out(1.7)",
        scrollTrigger: {
          trigger: ".contact-right",
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      });

      // CTA card
      gsap.from(".contact-cta", {
        y: 40,
        opacity: 0,
        scale: 0.95,
        duration: 0.7,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".contact-cta",
          start: "top 90%",
          toggleActions: "play none none reverse",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="contact" ref={sectionRef} className="py-24 md:py-32 relative overflow-hidden">
      {/* 3D Background */}
      <ContactScene />

      {/* Background elements */}
      <div className="absolute inset-0 bg-gradient-to-t from-purple-500/5 via-transparent to-transparent" />
      <div className="absolute bottom-0 left-1/4 w-[600px] h-[600px] bg-purple-500/10 rounded-full blur-3xl -translate-y-1/2" />
      <div className="absolute top-1/3 right-0 w-[400px] h-[400px] bg-cyan-500/10 rounded-full blur-3xl translate-x-1/2" />

      <div className="relative z-10">
        {/* Section Header */}
        <div className="contact-header text-center mb-16">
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
        </div>

        <div className="grid lg:grid-cols-2 gap-16 max-w-6xl mx-auto">
          {/* Left Column - Contact Info */}
          <div className="contact-left space-y-10">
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
            <div className="contact-cta p-6 rounded-3xl bg-gradient-to-br from-purple-500/20 via-cyan-500/10 to-pink-500/20 border border-primary/20">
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
            </div>
          </div>

          {/* Right Column - Contact Form */}
          <div className="contact-right p-8 rounded-3xl bg-card border border-border/50 shadow-xl">
            <h3 className="text-2xl font-bold mb-6">Send a Message</h3>
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
