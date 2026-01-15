import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { Features } from "@/components/features";
import { TechStack } from "@/components/tech-stack";
import { ScreensShowcase } from "@/components/screens-showcase";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <main className="min-h-screen relative selection:bg-primary/30">
      <Navbar />
      <Hero />
      <Features />
      <ScreensShowcase />
      <TechStack />
      <Footer />
    </main>
  );
}
