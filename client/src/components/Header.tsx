/**
 * Header Component - Navigation bar with logo and menu
 * Design: Modern Game Studio Aesthetic
 * - Blue primary color for brand identity
 * - Clean navigation with hover effects
 * - Responsive design with mobile support
 */

import { useState } from "react";
import { Menu, X } from "lucide-react";

interface HeaderProps {
  onNavClick?: (section: string) => void;
}

export default function Header({ onNavClick }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { label: "Games", id: "games" },
    { label: "About Us", id: "about" },
    { label: "Contact", id: "contact" },
  ];

const handleNavClick = (id: string) => {
  onNavClick?.(id);
  setIsOpen(false);

  // 1. 特殊处理 Contact：跳转到邮件
  if (id === "contact") {
    window.location.href = "mailto:example@yourstudio.com"; 
    return; // 处理完邮件后直接返回，不再执行下面的滚动逻辑
  }

  // 2. 原有的平滑滚动逻辑
  const element = document.getElementById(id);
  if (element) {
    element.scrollIntoView({ behavior: "smooth" });
  }
};

  return (
    <header className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-md z-50 border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
<a href="#" className="flex items-center gap-2">
  <img 
    src="/images/poplarLogo.png" 
    alt="CEDAR Logo" 
    className="h-10 w-auto"
  />
</a>
          {/* Desktop Navigation */}
          <nav className="hidden md:flex gap-8">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className="text-gray-700 font-medium hover:text-blue-600 transition-colors duration-200"
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Language Selector & Mobile Menu */}
          <div className="flex items-center gap-4">
            <select className="hidden md:block bg-transparent text-gray-700 font-medium cursor-pointer hover:text-blue-600 transition-colors">
              <option>English</option>
              <option>中文</option>
            </select>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <nav className="md:hidden pb-4 border-t border-gray-200">
            <div className="flex flex-col gap-2 pt-4">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className="text-left px-4 py-2 text-gray-700 hover:bg-blue-50 rounded-lg transition-colors"
                >
                  {item.label}
                </button>
              ))}
              <select className="mx-4 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg">
                <option>English</option>
                <option>中文</option>
              </select>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
