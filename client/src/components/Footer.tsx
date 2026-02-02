/**
 * Footer Component
 * Design: Modern Game Studio Aesthetic
 * - Dark background for contrast
 * - Navigation links and language selector
 * - Copyright information
 */

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Footer Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          {/* Left: Language Selector */}
          <div>
            <h2>Contacts:</h2>
            <h3 className="text-sm font-semibold text-blue-400 mb-4" >
              <a href="mailto:idailyapps4fun@joyplaytec.com">idailyapps4fun@joyplaytec.com</a>
            </h3>
          </div>
          {/* Right: Navigation Links */}
          <div>
            <h2>Address:</h2>
            <h3 className="text-sm font-semibold text-blue-400 mb-4">
              Rm H28 10/F GOLDEN BEAR INDL CTR BLK EH
              66-82 CHAI WAN KOK ST,HongKong
            </h3>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-800 py-8">
          {/* Logo and Copyright */}
          <div className="flex flex-col md:flex-row justify-between items-center">
            {/* Logo */}
          <a href="#" className="flex items-center gap-2">
            <img 
              src="/images/poplarLogo.png" 
              alt="CEDAR Logo" 
              className="h-10"
            />
          </a>

            <div className="flex gap-6">
              <a
                href="/privacy-policy"
                className="text-gray-400 hover:text-blue-400 transition-colors text-sm"
              >
                Privacy Policy
              </a>
              <a
                href="/terms-of-use"
                className="text-gray-400 hover:text-blue-400 transition-colors text-sm"
              >
                Terms of Service
              </a>
            </div>
          </div>

          {/* Copyright */}
          <p className="text-gray-500 text-sm mt-4 text-center md:text-left">
            Poplar Games Inc Copyright © {currentYear}
          </p>
        </div>
      </div>
    </footer>
  );
}
