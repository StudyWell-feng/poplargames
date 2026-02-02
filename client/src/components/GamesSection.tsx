/**
 * Games Section Component
 * Design: Modern Game Studio Aesthetic
 * - Card layout with background image and overlay icon below
 * - Matches original cedargamestudio.com design exactly
 * - Background image with small icon positioned at bottom center
 */

import { Button } from "@/components/ui/button";

interface Game {
  id: string;
  title: string;
  description: string;
  backgroundImage: string;
  icon: string;
}

const games: Game[] = [
  {
    id: "mystery-town",
    title: "Water Sort: Color Match    ",
    description: "Tap. Pour. Sort! Match colors and solve the liquid puzzle! ",
    backgroundImage: "/images/game1.png",
    icon: "/images/game1-icon.png",
  },
  {
    id: "superhero",
    title: "Sort Master: Goods Match     ",
    description: "Enjoy shelf sorting—play a fun 3D puzzle adventure!",
    backgroundImage: "/images/game2.png",
    icon: "/images/game2-icon.png",
  },
  {
    id: "super-match",
    title: "Yarn Sort: Color Puzzle 3D",
    description: "Enjoy the satisfaction of neatly untangling threads in Yarn Sort!",
    backgroundImage: "/images/game3.png",
    icon: "/images/game3-icon.png",
  },
  {
    id: "cooking-game",
    title: "Animal Jigsaw: Brain Puzzles",
    description: "Challenge Your Mind, Enjoy Endless Fun with Animal Jigsaw!",
    backgroundImage: "/images/game4.png",
    icon: "/images/game4-icon.png",
  },
];

export default function GamesSection() {
  return (
    <section id="games" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 font-black">
            GAMES
          </h2>
        </div>

        {/* Games Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {games.map((game) => (
            <div
              key={game.id}
              className="bg-white rounded-3xl overflow-visible shadow-lg hover:shadow-2xl hover:scale-105 transition-all duration-300 cursor-pointer"
            >
              {/* Background Image Section */}
              <div
                className="relative h-70 bg-cover bg-center rounded-t-3xl"
                style={{
                  backgroundImage: `url(${game.backgroundImage})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              >
                {/* Subtle overlay */}
                <div className="absolute inset-0 bg-black/5 rounded-t-3xl"></div>
              </div>

              {/* Game Icon - Positioned at bottom center, overlapping */}
              <div className="flex justify-center -mt-8 relative z-10 mb-4">
                <div className="w-20 h-20 bg-white rounded-xl shadow-lg flex items-center justify-center">
                  <img
                    src={game.icon}
                    alt={game.title}
                    className="w-20 h-20 object-contain"
                  />
                </div>
              </div>

              {/* Card Content */}
              <div className="px-6 pb-6 text-center">
                {/* Game Title */}
                <h3 className="text-2xl font-bold text-blue-600 mb-2 font-bold">
                  {game.title}
                </h3>

                {/* Game Description */}
                <p className="text-gray-600 text-base leading-relaxed font-black">
                  {game.description}
                </p>
              </div>
            </div>
          ))}
        </div>

       
        
      </div>
    </section>
  );
}
