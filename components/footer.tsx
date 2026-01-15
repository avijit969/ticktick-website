import Link from "next/link";
import { Github, Twitter } from "lucide-react";

export const Footer = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="border-t border-white/10 bg-black/40 backdrop-blur-xl mt-20">
            <div className="max-w-7xl mx-auto px-6 py-12">
                <div className="flex flex-col md:flex-row justify-between items-center gap-6">
                    <div className="space-y-2 text-center md:text-left">
                        <h3 className="text-2xl font-bold flex items-center gap-2">
                            <span className="text-primary">Tick</span>Tick
                        </h3>
                        <p className="text-gray-400 text-sm">
                            A modern reminder application for the minimalists.
                        </p>
                    </div>

                    <div className="flex items-center gap-6">
                        <Link href="https://github.com/avijit969/ticktick" target="_blank" className="text-gray-400 hover:text-white transition-colors">
                            <Github className="w-6 h-6" />
                            <span className="sr-only">GitHub</span>
                        </Link>
                    </div>
                </div>

                <div className="mt-12 pt-8 border-t border-white/5 text-center text-sm text-gray-500">
                    <p>&copy; {currentYear} TickTick. Licensed under MIT.</p>
                </div>
            </div>
        </footer>
    );
};
