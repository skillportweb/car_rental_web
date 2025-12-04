import React from "react";
import { ChevronDown, X, Phone, MessageCircle } from "lucide-react";
import { Link } from "react-router-dom";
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
            <div key={i}>
              {item.href ? (
                <Link
                  to={item.href}
                  onClick={onClose}
                  className={`flex justify-between items-center ${item.active ? "text-yellow-500" : "text-black hover:text-yellow-500"
                    } transition`}
                >
                  {item.name}
                  {item.dropdown && <ChevronDown size={18} />}
                </Link>
              ) : (
                <button
                  className="flex justify-between items-center w-full text-black hover:text-yellow-500 transition"
                >
                  {item.name}
                  {item.dropdown && <ChevronDown size={18} />}
                </button>
              )}
            </div>
          ))}
        </nav>

        {/* Contact Section */}
        <div className="mt-8 pt-6 border-t border-gray-200 space-y-3">
          {/* Call Button */}
          <a
            href="tel:+919876543210"
            onClick={onClose}
            className="flex items-center gap-3 px-4 py-3 bg-yellow-50 text-black rounded-lg hover:bg-yellow-100 transition"
          >
            <Phone size={20} className="text-yellow-500" />
            <div>
              <div className="text-xs text-gray-600">Call Us</div>
              <div className="font-semibold">+91 98765 43210</div>
            </div>
          </a>

          {/* WhatsApp Button */}
          <a
            href="https://wa.me/919876543210?text=Hi%2C%20I%20want%20to%20book%20a%20car"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 px-4 py-3 bg-green-50 text-black rounded-lg hover:bg-green-100 transition"
          >
            <MessageCircle size={20} className="text-green-500" />
            <div>
              <div className="text-xs text-gray-600">WhatsApp</div>
              <div className="font-semibold">Chat with us</div>
            </div>
          </a>
        </div>
      </div>
    </>
  );
}
