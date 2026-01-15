"use client";
import { GlassCard } from "./ui/glass-card";
import { Smartphone, Zap, Shield, WifiOff, RefreshCcw, LayoutGrid } from "lucide-react";

const features = [
    {
        title: "Real-time Sync",
        description: "Instant updates across all your devices powered by InstantDB. No loading spinners, just magic.",
        icon: <RefreshCcw className="w-6 h-6 text-blue-400" />,
    },
    {
        title: "Offline First",
        description: "Works completely offline. Changes sync automatically when your connection is restored.",
        icon: <WifiOff className="w-6 h-6 text-green-400" />,
    },
    {
        title: "Magic Code Auth",
        description: "Secure, passwordless login via Email Magic Codes. Say goodbye to forgotten passwords.",
        icon: <Shield className="w-6 h-6 text-purple-400" />,
    },
    {
        title: "Cross Platform",
        description: "Available on iOS, Android, and Web. One reliable experience everywhere.",
        icon: <Smartphone className="w-6 h-6 text-orange-400" />,
    },
    {
        title: "Modern Design",
        description: "Stunning UI with smooth animations powered by React Native Reanimated.",
        icon: <LayoutGrid className="w-6 h-6 text-pink-400" />,
    },
    {
        title: "Instant Performance",
        description: "Optimistic updates ensure the interface never freezes, even on slow networks.",
        icon: <Zap className="w-6 h-6 text-yellow-400" />,
    },
];

export const Features = () => {
    return (
        <section id="features" className="py-24 relative">
            <div className="max-w-7xl mx-auto px-6">
                <div className="text-center mb-16 space-y-4">
                    <h2 className="text-3xl md:text-5xl font-bold">Loaded with <span className="text-gradient">Power</span></h2>
                    <p className="text-gray-400 max-w-2xl mx-auto text-lg">
                        Everything you need to stay organized, built with the cutting-edge technology.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {features.map((feature, index) => (
                        <GlassCard key={index} delay={index * 0.1} className="hover:border-primary/50 group">
                            <div className="bg-white/5 w-12 h-12 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                                {feature.icon}
                            </div>
                            <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                            <p className="text-gray-400 leading-relaxed">
                                {feature.description}
                            </p>
                        </GlassCard>
                    ))}
                </div>
            </div>
        </section>
    );
};
