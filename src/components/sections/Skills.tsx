"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { skills } from "@/lib/data";
import { Code2, Boxes, Wrench, Users } from "lucide-react";

const skillCategories = [
    { id: "languages", label: "Languages", icon: Code2, color: "from-purple-500 to-pink-500" },
    { id: "frameworks", label: "Frameworks", icon: Boxes, color: "from-cyan-500 to-blue-500" },
    { id: "tools", label: "Tools", icon: Wrench, color: "from-orange-500 to-red-500" },
    { id: "softSkills", label: "Soft Skills", icon: Users, color: "from-green-500 to-teal-500" },
];

const SkillBar = ({ name, level, delay }: { name: string; level: number; delay: number }) => {
    const ref = useRef<HTMLDivElement>(null);
    const isInView = useInView(ref, { once: true, margin: "-50px" });

    return (
        <div ref={ref} className="space-y-2">
            <div className="flex justify-between items-center">
                <span className="text-sm font-medium">{name}</span>
                <span className="text-sm text-muted-foreground">{level}%</span>
            </div>
            <div className="h-2 rounded-full bg-secondary overflow-hidden">
                <motion.div
                    initial={{ width: 0 }}
                    animate={isInView ? { width: `${level}%` } : { width: 0 }}
                    transition={{ duration: 1, delay, ease: "easeOut" }}
                    className="h-full rounded-full gradient-bg"
                />
            </div>
        </div>
    );
};

const SkillCard = ({
    category,
    index
}: {
    category: typeof skillCategories[0];
    index: number
}) => {
    const ref = useRef<HTMLDivElement>(null);
    const isInView = useInView(ref, { once: true, margin: "-50px" });
    const [isHovered, setIsHovered] = useState(false);

    const categorySkills = category.id === "softSkills"
        ? skills.softSkills
        : skills[category.id as keyof Omit<typeof skills, "softSkills">];

    return (
        <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            className={`relative p-6 rounded-3xl border border-border/50 bg-card overflow-hidden transition-all duration-500 ${isHovered ? "shadow-2xl shadow-purple-500/20 border-primary/30" : ""
                }`}
        >
            {/* Gradient background on hover */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: isHovered ? 0.1 : 0 }}
                className={`absolute inset-0 bg-gradient-to-br ${category.color}`}
            />

            {/* Header */}
            <div className="flex items-center gap-3 mb-6 relative z-10">
                <motion.div
                    animate={{
                        scale: isHovered ? 1.1 : 1,
                        rotate: isHovered ? 10 : 0
                    }}
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    className={`flex items-center justify-center w-12 h-12 rounded-2xl bg-gradient-to-br ${category.color}`}
                >
                    <category.icon className="w-6 h-6 text-white" />
                </motion.div>
                <h3 className="text-xl font-bold">{category.label}</h3>
            </div>

            {/* Skills */}
            <div className="relative z-10 space-y-4">
                {category.id === "softSkills" ? (
                    <div className="flex flex-wrap gap-2">
                        {(categorySkills as string[]).map((skill, skillIndex) => (
                            <motion.div
                                key={skill}
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                                transition={{ duration: 0.3, delay: skillIndex * 0.05 }}
                            >
                                <Badge
                                    variant="secondary"
                                    className="px-4 py-2 text-sm hover:bg-primary/20 transition-colors cursor-default"
                                >
                                    {skill}
                                </Badge>
                            </motion.div>
                        ))}
                    </div>
                ) : (
                    (categorySkills as { name: string; level: number }[]).map((skill, skillIndex) => (
                        <SkillBar
                            key={skill.name}
                            name={skill.name}
                            level={skill.level}
                            delay={skillIndex * 0.1}
                        />
                    ))
                )}
            </div>
        </motion.div>
    );
};

export default function Skills() {
    const ref = useRef<HTMLDivElement>(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    return (
        <section id="skills" className="py-24 md:py-32 relative overflow-hidden">
            {/* Background elements */}
            <div className="absolute top-1/4 right-0 w-[600px] h-[600px] bg-cyan-500/5 rounded-full blur-3xl translate-x-1/2" />
            <div className="absolute bottom-1/4 left-0 w-[500px] h-[500px] bg-purple-500/5 rounded-full blur-3xl -translate-x-1/2" />

            <div className="relative z-10" ref={ref}>
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-bold mb-4">
                        My <span className="gradient-text">Skills</span>
                    </h2>
                    <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                        Technologies and tools I work with to bring ideas to life
                    </p>
                </motion.div>

                {/* Skills Bento Grid */}
                <div className="grid md:grid-cols-2 gap-6">
                    {skillCategories.map((category, index) => (
                        <SkillCard key={category.id} category={category} index={index} />
                    ))}
                </div>
            </div>
        </section>
    );
}
