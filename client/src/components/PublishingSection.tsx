/**
 * Publishing Section Component
 * Design: Modern Game Studio Aesthetic
 * - Blue background for visual contrast
 * - Centered content with large text
 * - Call-to-action button
 */

import { Button } from "@/components/ui/button";

export default function PublishingSection() {
  return (
    <section id="publishing" className="py-20 bg-gradient-to-b from-blue-600 to-blue-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-white">
            PUBLISHING
          </h2>
        </div>

        {/* Description */}
        <div className="max-w-3xl mx-auto text-center mb-12">
          <p className="text-lg md:text-xl text-white leading-relaxed">
            Here in Cedar Games, we offer everything from product consulting and
            creative support to UA, localization, live ops, and growth analytics.
            Whether you're launching your first hit or your next one—we're here
            to power your success.
          </p>
        </div>

        {/* CTA Box */}
        <div className="bg-blue-500 rounded-3xl p-8 md:p-12 text-center max-w-2xl mx-auto">
          <h3 className="text-2xl md:text-3xl font-bold text-white mb-6">
            Want Cedar to publish your game?
          </h3>

          <Button
            className="bg-black hover:bg-gray-900 text-white px-8 py-3 rounded-full font-semibold text-lg transition-all duration-200"
          >
            Submit Here
          </Button>
        </div>
      </div>
    </section>
  );
}
