import React from "react";
import { ChevronDown, X } from "lucide-react";
import logo from "../../../public/assets/logo.png";

export default function MobileMenu({ isOpen, navItems, onClose }) {
  return (
    <>

      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40"
          onClick={onClose}
        />
      )}


      <div
        className={`fixed top-0 left-0 w-64 h-full bg-white shadow-xl z-50 p-6 transform transition-transform duration-300
          ${isOpen ? "translate-x-0" : "-translate-x-full"}`}
      >

        <div className="flex justify-between items-center mb-6">
          <img
            src={logo}
            alt="Logo"
            className="h-10 object-contain"
          />

          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-200 rounded-md"
          >
            <X size={24} />
          </button>
        </div>


        <nav className="flex flex-col gap-4 font-medium mt-4">
          {navItems.map((item, i) => (
            <button
              key={i}
              className="flex justify-between items-center text-black hover:text-yellow-500 transition"
            >
              {item.name}
              {item.dropdown && <ChevronDown />}
            </button>
          ))}
        </nav>
      </div>
    </>
  );
}
