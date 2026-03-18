import { X } from "lucide-react";
import { useIsOpenProvider } from "./context/isOpen.context";
import { scrollToSection } from "@/app/utils/scrollToSection";

const menuItems = [
  { label: "About Us", section: "about" },
  { label: "Services", section: "services" },
  { label: "Location", section: "location" },
  { label: "Gallery", section: "gallery" },
  { label: "Contact", section: "contact" },
];

export default function SlideMenu() {
  const { isOpen, setIsOpen } = useIsOpenProvider();

  return (
    <>
      {/* Overlay */}
      <div
        className={`fixed inset-0 bg-black/50 backdrop-blur-sm z-40 transition-opacity duration-300 ${
          isOpen ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
        onClick={() => setIsOpen(false)}
      ></div>
      <nav
        className={`fixed top-0 left-0 h-full w-80 bg-amber-50 z-50 transform transition-transform duration-300 ease-in-out ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Sliding Menu */}
        <div className="p-6 h-screen bg-amber-50">
          {/* Menu Header */}
          <div className="flex items-center justify-between pb-6">
            <h2 className="text-3xl font-serif text-gray-800">Menu</h2>
            <button
              onClick={() => setIsOpen(false)}
              className="p-2 rounded-lg hover:bg-gray-100 transition-colors duration-200 cursor-pointer"
            >
              <X className="w-6 h-6 text-gray-600" />
            </button>
          </div>

          {/* Menu Items */}
          <ul className="space-y-4">
            {menuItems.map((item, index) => (
              <li key={index}>
                <button
                  onClick={() => {
                    scrollToSection(item.section);
                    setIsOpen(false);
                  }}
                  className="w-full text-left text-4xl font-serif p-4 rounded-lg cursor-pointer hover:bg-amber-200 transition-colors duration-200 text-gray-800 hover:text-gray-900"
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </>
  );
}
