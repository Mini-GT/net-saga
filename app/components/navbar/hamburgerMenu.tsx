import { X, Menu } from "lucide-react";
import { useIsOpenProvider } from "../context/isOpen.context";

export default function HamburgerMenu() {
  const { isOpen, setIsOpen } = useIsOpenProvider();

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <div className="relative">
      {/* Header */}
      <header className="z-50">
        <div className="flex items-center justify-between">
          <button
            onClick={toggleMenu}
            className="rounded-lg hover:bg-gray-400 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer"
            aria-label="Toggle menu"
          >
            {isOpen ? (
              <X className="w-7 h-7 text-white" />
            ) : (
              <Menu className="w-7 h-7 text-white" />
            )}
          </button>
        </div>
      </header>
    </div>
  );
}
