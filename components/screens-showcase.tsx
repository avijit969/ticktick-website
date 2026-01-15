"use client";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const screens = [
    {
        title: "Home Dashboard",
        description: "Your daily command center. See today's tasks, track progress with visual stats, and quick-add new reminders.",
        align: "left",
    },
    {
        title: "Folder Organization",
        description: "Keep your life sorted. Create color-coded folders for Work, Personal, Shopping, and more.",
        align: "right",
    },
    {
        title: "Detail View",
        description: "Focus on what matters. Drill down into specific lists and manage task details with precision.",
        align: "left",
    },
    {
        title: "Smart Profile",
        description: "Manage your identity. Upload avatars, toggle dark mode, and secure your account settings.",
        align: "right",
    },
];

export const ScreensShowcase = () => {
    return (
        <section id="screens" className="py-24 relative bg-black/20">
            <div className="max-w-7xl mx-auto px-6">
                <div className="text-center mb-20">
                    <h2 className="text-3xl md:text-5xl font-bold mb-4">Screens Designed for <span className="text-gradient">Focus</span></h2>
                    <p className="text-gray-400">Every pixel crafted to help you get things done.</p>
                </div>

                <div className="space-y-24">
                    {screens.map((screen, index) => (
                        <div
                            key={index}
                            className={cn(
                                "flex flex-col md:flex-row items-center gap-12",
                                screen.align === "right" ? "md:flex-row-reverse" : ""
                            )}
                        >
                            {/* Text Side */}
                            <motion.div
                                initial={{ opacity: 0, x: screen.align === "left" ? -50 : 50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.8 }}
                                className="flex-1 space-y-6"
                            >
                                <div className="text-6xl font-black text-white/5 absolute -z-10 select-none transform -translate-y-10">
                                    {index + 1}
                                </div>
                                <h3 className="text-3xl font-bold">{screen.title}</h3>
                                <p className="text-xl text-gray-400 leading-relaxed max-w-md">
                                    {screen.description}
                                </p>
                            </motion.div>

                            {/* Visual Side (Abstract Representation) */}
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.8 }}
                                className="flex-1 w-full"
                            >
                                <div className="relative aspect-video rounded-2xl overflow-hidden border border-white/10 shadow-2xl bg-gradient-to-br from-gray-900 to-black p-8 group">
                                    <div className="absolute inset-0 bg-indigo-500/5 group-hover:bg-indigo-500/10 transition-colors duration-500" />

                                    {/* Abstract UI Elements based on screen type */}
                                    <div className="h-full flex flex-col gap-4">
                                        <div className="w-1/3 h-8 bg-white/10 rounded-lg animate-pulse" />
                                        <div className="flex gap-4">
                                            <div className="w-1/4 h-24 bg-white/5 rounded-xl border border-white/5" />
                                            <div className="w-1/4 h-24 bg-white/5 rounded-xl border border-white/5" />
                                            <div className="w-1/4 h-24 bg-white/5 rounded-xl border border-white/5" />
                                        </div>
                                        <div className="space-y-3 mt-4">
                                            <div className="h-12 w-full bg-white/5 rounded-lg border border-white/5 flex items-center px-4">
                                                <div className="w-4 h-4 rounded-full border border-white/20" />
                                            </div>
                                            <div className="h-12 w-full bg-white/5 rounded-lg border border-white/5 flex items-center px-4">
                                                <div className="w-4 h-4 rounded-full border border-white/20" />
                                            </div>
                                        </div>
                                    </div>

                                    {/* Glow */}
                                    <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-indigo-500/20 rounded-full blur-[100px] pointer-events-none" />
                                </div>
                            </motion.div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};
