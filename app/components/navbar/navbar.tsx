import { scrollToSection } from "@/app/utils/scrollToSection";
import HamburgerMenu from "./hamburgerMenu";
import Image from "next/image";

export default function Navbar() {
  const user = null;
  return (
    <header className="w-full px-3 sm:px-5 md:px-8 lg:px-10 text-gray-700 top-0">
      <div className="relative flex items-center justify-between text-white w-full h-16 sm:h-18 md:h-20 gap-3 sm:gap-4 md:gap-6">
        {/* Hamburger Menu */}
        <div className="shrink-0 flex md:hidden">
          <HamburgerMenu />
        </div>

        {/* Logo */}
        <div className="hidden md:flex items-center relative w-24 h-10 sm:w-32 sm:h-12 md:w-40 md:h-14 lg:w-48 lg:h-16">
          <h1 className="text-nowrap text-2xl font-serif">FREMI V/ FRODE FREMMERLID</h1>
        </div>

        {/* User/Book Now */}
        <div className="flex w-auto shrink-0">
          {user ? (
            <div className="text-sm sm:text-base">User</div>
          ) : (
            <button
              onClick={() => scrollToSection("contact")}
              className="cursor-pointer text-sm sm:text-base md:text-lg px-3 py-1.5 sm:px-4 sm:py-2 border border-white rounded hover:bg-white hover:text-gray-900 transition-colors duration-300"
            >
              Inquire Now
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
