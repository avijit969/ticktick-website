"use client";
import { GlassCard } from "./ui/glass-card";
import { motion } from "framer-motion";

const techs = [
    { name: "React Native", role: "Mobile Framework", color: "#61dafb" },
    { name: "Expo", role: "Ecosystem", color: "#000020" }, // Expo dark
    { name: "InstantDB", role: "Real-time Database", color: "#ff4f00" }, // Approximate
    { name: "TypeScript", role: "Language", color: "#3178c6" },
    { name: "Reanimated", role: "Animations", color: "#ff69b4" }
];

export const TechStack = () => {
    return (
        <section id="tech-stack" className="py-20 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />

            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <div className="text-center mb-12">
                    <h2 className="text-2xl md:text-3xl font-bold mb-4">Built with Modern Tech</h2>
                    <p className="text-gray-400">Leveraging the best tools for performance and developer experience.</p>
                </div>

                <div className="flex flex-wrap justify-center gap-6">
                    {techs.map((tech, i) => (
                        <motion.div
                            key={tech.name}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1 }}
                            viewport={{ once: true }}
                        >
                            <div className="px-6 py-4 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm flex items-center gap-3 hover:bg-white/10 transition-colors cursor-default">
                                <div className="w-3 h-3 rounded-full shadow-[0_0_10px_currentColor]" style={{ backgroundColor: tech.color, color: tech.color }} />
                                <div>
                                    <span className="font-semibold block leading-none">{tech.name}</span>
                                    <span className="text-xs text-gray-400">{tech.role}</span>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};
