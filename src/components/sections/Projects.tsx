"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { projects } from "@/lib/data";
import { ExternalLink, Github, ChevronRight, Star } from "lucide-react";

const ProjectCard = ({
    project,
    index
}: {
    project: typeof projects[0];
    index: number
}) => {
    const ref = useRef<HTMLDivElement>(null);
    const isInView = useInView(ref, { once: true, margin: "-50px" });
    const [isHovered, setIsHovered] = useState(false);

    return (
        <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: index * 0.15 }}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            className="group relative perspective-1000"
        >
            <motion.div
                animate={{
                    rotateX: isHovered ? 2 : 0,
                    rotateY: isHovered ? -2 : 0,
                    translateY: isHovered ? -10 : 0,
                }}
                transition={{ type: "spring", stiffness: 400, damping: 30 }}
                className="relative h-full p-6 rounded-3xl border border-border/50 bg-card overflow-hidden transform-style-3d"
            >
                {/* Featured badge */}
                {project.featured && (
                    <div className="absolute top-4 right-4 z-20">
                        <Badge className="bg-gradient-to-r from-purple-500 to-pink-500 text-white border-0">
                            <Star className="w-3 h-3 mr-1" />
                            Featured
                        </Badge>
                    </div>
                )}

                {/* Gradient overlay on hover */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: isHovered ? 1 : 0 }}
                    className="absolute inset-0 bg-gradient-to-br from-purple-500/10 via-transparent to-cyan-500/10 pointer-events-none"
                />

                {/* Glow effect */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: isHovered ? 0.5 : 0 }}
                    className="absolute -inset-1 bg-gradient-to-r from-purple-500/20 via-cyan-500/20 to-pink-500/20 blur-xl -z-10"
                />

                {/* Project Image Placeholder */}
                <div className="relative h-48 mb-6 rounded-2xl overflow-hidden bg-gradient-to-br from-secondary to-muted">
                    <div className="absolute inset-0 flex items-center justify-center">
                        <motion.div
                            animate={{
                                scale: isHovered ? 1.1 : 1,
                                rotate: isHovered ? 5 : 0
                            }}
                            transition={{ type: "spring", stiffness: 400, damping: 30 }}
                            className="text-6xl font-bold gradient-text opacity-20"
                        >
                            {project.title.split(" ").map(word => word[0]).join("")}
                        </motion.div>
                    </div>

                    {/* Hover overlay with links */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: isHovered ? 1 : 0 }}
                        className="absolute inset-0 bg-background/80 backdrop-blur-sm flex items-center justify-center gap-4"
                    >
                        <Button
                            variant="outline"
                            size="sm"
                            className="rounded-full gap-2 border-primary/30 hover:bg-primary/10"
                            asChild
                        >
                            <Link href={project.github} target="_blank">
                                <Github className="w-4 h-4" />
                                Code
                            </Link>
                        </Button>
                        {project.live && (
                            <Button
                                size="sm"
                                className="rounded-full gap-2 gradient-bg text-white"
                                asChild
                            >
                                <Link href={project.live} target="_blank">
                                    <ExternalLink className="w-4 h-4" />
                                    Demo
                                </Link>
                            </Button>
                        )}
                    </motion.div>
                </div>

                {/* Content */}
                <div className="relative z-10 space-y-4">
                    <div className="flex items-center justify-between">
                        <h3 className="text-xl font-bold group-hover:text-primary transition-colors">
                            {project.title}
                        </h3>
                        <span className="text-sm text-muted-foreground">{project.date}</span>
                    </div>

                    <p className="text-muted-foreground text-sm leading-relaxed line-clamp-3">
                        {project.longDescription}
                    </p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2 pt-2">
                        {project.tags.slice(0, 4).map((tag) => (
                            <Badge
                                key={tag}
                                variant="secondary"
                                className="text-xs px-3 py-1 hover:bg-primary/20 transition-colors"
                            >
                                {tag}
                            </Badge>
                        ))}
                        {project.tags.length > 4 && (
                            <Badge variant="outline" className="text-xs px-3 py-1">
                                +{project.tags.length - 4}
                            </Badge>
                        )}
                    </div>
                </div>

                {/* Bottom link */}
                <motion.div
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: isHovered ? 1 : 0, x: isHovered ? 0 : -10 }}
                    className="flex items-center gap-1 text-primary text-sm mt-4 pt-4 border-t border-border/30"
                >
                    <span>View Details</span>
                    <ChevronRight className="w-4 h-4" />
                </motion.div>
            </motion.div>
        </motion.div>
    );
};

export default function Projects() {
    const ref = useRef<HTMLDivElement>(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    // Separate featured and regular projects
    const featuredProjects = projects.filter(p => p.featured);
    const regularProjects = projects.filter(p => !p.featured);

    return (
        <section id="projects" className="py-24 md:py-32 relative overflow-hidden">
            {/* Background elements */}
            <div className="absolute top-0 left-1/2 w-[800px] h-[800px] bg-purple-500/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />

            <div className="relative z-10" ref={ref}>
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-bold mb-4">
                        Featured <span className="gradient-text">Projects</span>
                    </h2>
                    <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                        A collection of projects that showcase my skills and passion for development
                    </p>
                </motion.div>

                {/* Featured Projects - Larger Cards */}
                <div className="grid md:grid-cols-2 gap-8 mb-12">
                    {featuredProjects.map((project, index) => (
                        <ProjectCard key={project.id} project={project} index={index} />
                    ))}
                </div>

                {/* Other Projects */}
                {regularProjects.length > 0 && (
                    <>
                        <motion.h3
                            initial={{ opacity: 0, y: 20 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.6, delay: 0.4 }}
                            className="text-2xl font-bold mb-8 text-center"
                        >
                            Other Notable Projects
                        </motion.h3>
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {regularProjects.map((project, index) => (
                                <ProjectCard key={project.id} project={project} index={index + featuredProjects.length} />
                            ))}
                        </div>
                    </>
                )}

                {/* View More Button */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6, delay: 0.6 }}
                    className="text-center mt-12"
                >
                    <Button
                        variant="outline"
                        size="lg"
                        className="rounded-full gap-2 border-primary/30 hover:bg-primary/10"
                        asChild
                    >
                        <Link href="https://github.com/anshul-197106" target="_blank">
                            <Github className="w-5 h-5" />
                            View All on GitHub
                        </Link>
                    </Button>
                </motion.div>
            </div>
        </section>
    );
}
