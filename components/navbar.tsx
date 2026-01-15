import Link from "next/link";
import { Button } from "./ui/button";
import { MoveRight } from "lucide-react";

export const Navbar = () => {
    return (
        <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-4">
            <div className="max-w-7xl mx-auto flex items-center justify-between bg-black/20 backdrop-blur-lg border border-white/10 rounded-2xl px-6 py-3">
                <Link href="/" className="text-2xl font-bold tracking-tight flex items-center gap-2">
                    <span className="text-primary">Tick</span>Tick
                </Link>

                <div className="hidden md:flex items-center gap-8">
                    <Link href="#features" className="text-gray-300 hover:text-white transition-colors">Features</Link>
                    <Link href="#screens" className="text-gray-300 hover:text-white transition-colors">Screens</Link>
                    <Link href="#tech-stack" className="text-gray-300 hover:text-white transition-colors">Tech</Link>
                </div>

                <div className="flex items-center gap-4">
                    <Button variant="ghost" size="sm" className="hidden sm:flex">
                        Login
                    </Button>
                    <Button size="sm" className="group">
                        Download <MoveRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                    </Button>
                </div>
            </div>
        </nav>
    );
};
