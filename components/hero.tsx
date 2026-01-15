"use client";
import { motion } from "framer-motion";
import { Button } from "./ui/button";
import { ArrowRight, CheckCircle2, Zap, Layout, Smartphone } from "lucide-react";

export const Hero = () => {
    return (
        <section className="relative min-h-[90vh] flex items-center justify-center pt-32 pb-20 overflow-hidden">
            <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">

                {/* Text Content */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="space-y-8"
                >
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium">
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                        </span>
                        v1.0 is now live
                    </div>

                    <h1 className="text-5xl md:text-7xl font-bold leading-tight tracking-tight">
                        Seamless <span className="text-gradient">Task Management</span> for Modern Pros.
                    </h1>

                    <p className="text-xl text-gray-400 max-w-lg leading-relaxed">
                        Experience real-time sync across all devices with an offline-first architecture.
                        Built for speed, designed for focus.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4">
                        <Button size="lg" className="group">
                            Get Started Free
                            <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                        </Button>
                        <Button variant="secondary" size="lg">
                            View on GitHub
                        </Button>
                    </div>

                    <div className="pt-8 flex items-center gap-6 text-sm text-gray-400">
                        <div className="flex items-center gap-2">
                            <Zap className="w-4 h-4 text-yellow-400" />
                            <span>Lightning Fast</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <Layout className="w-4 h-4 text-blue-400" />
                            <span>Modern UI</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <Smartphone className="w-4 h-4 text-green-400" />
                            <span>Cross Platform</span>
                        </div>
                    </div>
                </motion.div>

                {/* Visual Content */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
                    animate={{ opacity: 1, scale: 1, rotate: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="relative hidden lg:block"
                >
                    {/* Mockup Container */}
                    <div className="relative z-10 bg-gray-900 border border-white/10 rounded-[2rem] p-4 shadow-2xl shadow-indigo-500/20 transform rotate-y-12">
                        <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 to-purple-500/10 rounded-[2rem]" />
                        <div className="bg-black rounded-2xl overflow-hidden aspect-[9/19] relative">
                            {/* Header Fake */}
                            <div className="h-14 bg-gray-900/50 flex items-center justify-between px-4 border-b border-white/5">
                                <div className="w-20 h-4 bg-white/10 rounded-full" />
                                <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500" />
                            </div>

                            {/* Body Content Mock */}
                            <div className="p-4 space-y-4">
                                <div className="space-y-2">
                                    <div className="h-8 w-2/3 bg-white/10 rounded-lg" />
                                    <div className="h-4 w-1/2 bg-white/5 rounded-lg" />
                                </div>

                                <div className="space-y-3 mt-8">
                                    {[1, 2, 3, 4].map((i) => (
                                        <div key={i} className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/5">
                                            <div className="w-5 h-5 rounded-full border-2 border-indigo-500/50" />
                                            <div className="flex-1 h-3 bg-white/10 rounded" />
                                        </div>
                                    ))}
                                </div>

                                {/* FAB */}
                                <div className="absolute bottom-6 right-6 w-14 h-14 bg-indigo-500 rounded-full flex items-center justify-center shadow-lg shadow-indigo-500/40">
                                    <div className="w-6 h-6 text-white text-2xl leading-none">+</div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Decorative Elements */}
                    <div className="absolute -top-10 -right-10 w-32 h-32 bg-purple-500/30 rounded-full blur-3xl" />
                    <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-indigo-500/30 rounded-full blur-3xl" />
                </motion.div>
            </div>
        </section>
    );
};
