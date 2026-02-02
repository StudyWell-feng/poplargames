/**
 * Hero Section Component
 * Design: Modern Game Studio Aesthetic
 * - Full-width background image with gradient overlay
 * - Centered text with large display font
 * - Scroll indicator animation
 */

import { ChevronDown } from "lucide-react";

interface HeroSectionProps {
  onScrollClick?: () => void;
}

export default function HeroSection({ onScrollClick }: HeroSectionProps) {
  return (
    <section className="relative w-full h-screen bg-cover bg-center overflow-hidden pt-16">
{/* Background Image */}
<img
  src="/images/hero-background.png"
  alt="Background"
  className="absolute inset-0 w-full h-full object-cover"
/>

      {/* Overlay Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-blue-400/20 to-blue-600/40"></div>

      {/* Content */}
      <div className="relative h-full flex flex-col items-center justify-center text-center px-4">
        {/* Logo */}
      <div className="mb-8 animate-fade-in">
         <img 
           src="/images/poplarLogo.png" 
           alt="CEDAR" 
          className="w-64 md:w-100 drop-shadow-lg"
           />
        </div>

        {/* Main Tagline */}
        <div className="max-w-2xl mb-12 animate-fade-in animation-delay-200">
          <p className="text-2xl md:text-4xl font-bold text-white drop-shadow-lg leading-tight">
            IS A PLATFORM DEDICATED TO THE INNOVATION AND DEVELOPMENT OF CASUAL PUZZLE GAMES.
          </p>
        </div>

        {/* Scroll Indicator */}
        <button
          onClick={onScrollClick}
          className="absolute bottom-8 animate-bounce cursor-pointer hover:scale-110 transition-transform"
        >
          <ChevronDown size={48} className="text-white drop-shadow-lg" />
        </button>
      </div>
    </section>
  );
}
