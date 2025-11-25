import React from "react";
import { Search, ShoppingCart, ChevronDown } from "lucide-react";

export default function MobileMenu({ isOpen, navItems }) {
  if (!isOpen) return null;

  return (
    <nav className="lg:hidden bg-white shadow-md py-4 px-6 flex flex-col gap-4 font-medium">
      {navItems.map((item, i) => (
        <button
          key={i}
          className="text-black flex justify-between items-center hover:text-yellow-500 transition"
        >
          {item.name}
          {item.dropdown && <ChevronDown size={18} />}
        </button>
      ))}

    </nav>
  );
}
