/**
 * Home Page - Main landing page for Cedar Game Studio
 * Design: Modern Game Studio Aesthetic
 * - Combines all sections: Hero, Games, About, 
 * - Smooth scrolling navigation
 */

import { useRef } from "react";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import GamesSection from "@/components/GamesSection";
import AboutSection from "@/components/AboutSection";
import Footer from "@/components/Footer";

export default function Home() {
  const gamesRef = useRef<HTMLDivElement>(null);

  const handleScrollToGames = () => {
    gamesRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <Header />

      {/* Hero Section */}
      <HeroSection onScrollClick={handleScrollToGames} />

      {/* Games Section */}
      <div ref={gamesRef}>
        <GamesSection />
      </div>

      {/* About Section */}
      <AboutSection />

      {/* Footer */}
      <Footer />
    </div>
  );
}
