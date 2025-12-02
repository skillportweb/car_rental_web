import React, { useState } from "react";
import { ChevronDown, Menu } from "lucide-react";
import logo from "../../../public/assets/logo.png";
import MobileMenu from "../../Pages/HeaderPages/MobileMenu.jsx";
import BookingSidebar from "../../Pages/HeaderPages/BookingSidebar";

function Navigation({ navItems }) {
  return (
    <nav className="hidden lg:flex items-center gap-8 font-medium">
      {navItems.map((item, i) => (
        <button
          key={i}
          className={`flex items-center gap-1 ${item.active ? "text-yellow-500" : "text-black hover:text-yellow-500"
            } relative group transition`}
        >
          {item.name}
          {item.dropdown && <ChevronDown size={18} />}

          <span
            className={`absolute -bottom-[2px] left-0 h-[2px] w-full transition ${item.active
                ? "bg-yellow-500"
                : "bg-yellow-500 scale-x-0 group-hover:scale-x-100"
              }`}
          ></span>
        </button>
      ))}
    </nav>
  );
}

function Logo() {
  return (
    <div>
      <img src={logo} alt="logo" />
    </div>
  );
}

export default function Header() {
  const [mobileMenu, setMobileMenu] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const navItems = [
    { name: "Home", active: true, dropdown: true },
    { name: "About Us" },
    { name: "Pages", dropdown: true },
    { name: "Cars", dropdown: true },
    { name: "Shop", dropdown: true },
    { name: "Blog", dropdown: true },
    { name: "Contact" }
  ];

  return (
    <>
      <header className="shadow-sm sticky top-0 bg-white z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <Logo />
          <Navigation navItems={navItems} />


          <button
            className="hidden lg:flex p-2 hover:bg-gray-100 rounded-lg"
            onClick={() => setSidebarOpen(true)}
          >
            <Menu size={28} className="text-black" />
          </button>


          <button
            className="lg:hidden flex flex-col gap-[6px]"
            onClick={() => setMobileMenu(true)}
          >
            <span className="w-8 h-[3px] bg-yellow-500"></span>
            <span className="w-8 h-[3px] bg-yellow-500"></span>
            <span className="w-8 h-[3px] bg-yellow-500"></span>
          </button>
        </div>

        <MobileMenu
          isOpen={mobileMenu}
          navItems={navItems}
          onClose={() => setMobileMenu(false)}
        />
      </header>


      <BookingSidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />
    </>
  );
}
