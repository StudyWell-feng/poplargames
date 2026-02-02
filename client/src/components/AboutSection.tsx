/**
 * About Us Section Component
 * Design: Modern Game Studio Aesthetic
 * - Left text + right image layout
 * - Large descriptive text
 * - Learn More CTA button
 */

import { Button } from "@/components/ui/button";

export default function AboutSection() {
  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
            ABOUT US
          </h2>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left: Text Content */}
          <div className="flex flex-col justify-center">
            <p className="text-lg text-gray-700 leading-relaxed mb-9 font-bold">
              Poplar Games Inc is a game developer and publisher headquartered in Hong Kong. Our mission is to create games that bring smiles and relaxation to players, making games an accessible source of joy in everyday life.
              We firmly believe that truly great games can transcend cultural and language barriers, connecting players around the world. That's why we focus on developing casual and puzzle games and help everyone to find their own simple pleasures and sense of achievement in the world of Poplar Games.
            </p>

          </div>

          {/* Right: Image */}
          <div className="flex justify-center">
            <div className="relative w-full max-w-md">
              <img
                src="/images/about-us-character.png"
                alt="Cedar Games Character"
                className="w-full h-auto rounded-2xl shadow-lg"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
