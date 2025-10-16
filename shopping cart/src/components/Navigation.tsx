import { Menu, X, ChevronDown } from "lucide-react";
import { Button } from "./ui/button";
import { useState } from "react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";

export function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-[#3b82f6] to-[#8b5cf6] rounded-lg flex items-center justify-center">
              <svg
                className="w-5 h-5 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
                />
              </svg>
            </div>
            <span className="text-[#0E274D]">Wealthflow</span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <DropdownMenu>
              <DropdownMenuTrigger className="flex items-center gap-1 text-[#0E274D] hover:text-[#3b82f6] transition-colors">
                Products <ChevronDown className="w-4 h-4" />
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem>All Bots</DropdownMenuItem>
                <DropdownMenuItem>Day Trading</DropdownMenuItem>
                <DropdownMenuItem>Swing Trading</DropdownMenuItem>
                <DropdownMenuItem>Scalping</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            <a
              href="#about"
              className="text-[#0E274D] hover:text-[#3b82f6] transition-colors"
            >
              About
            </a>
            <a
              href="#affiliates"
              className="text-[#0E274D] hover:text-[#3b82f6] transition-colors"
            >
              Affiliates
            </a>
          </div>

          {/* Desktop Auth Buttons */}
          <div className="hidden md:flex items-center gap-3">
            <Button variant="ghost" className="text-[#0E274D]">
              Login
            </Button>
            <Button className="bg-[#3b82f6] hover:bg-[#3b82f6]/90 text-white">
              Sign Up
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-[#0E274D]"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 space-y-4 border-t border-gray-200">
            <a href="#products" className="block text-[#0E274D] hover:text-[#3b82f6]">
              Products
            </a>
            <a href="#about" className="block text-[#0E274D] hover:text-[#3b82f6]">
              About
            </a>
            <a href="#affiliates" className="block text-[#0E274D] hover:text-[#3b82f6]">
              Affiliates
            </a>
            <div className="flex flex-col gap-2 pt-4 border-t border-gray-200">
              <Button variant="ghost" className="w-full text-[#0E274D]">
                Login
              </Button>
              <Button className="w-full bg-[#3b82f6] hover:bg-[#3b82f6]/90 text-white">
                Sign Up
              </Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
