import React, { useState } from "react";
import { ChevronDown, Menu, Phone, MessageCircle } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import logo from "../../../public/assets/logo.png";
import MobileMenu from "../../Pages/HeaderPages/MobileMenu.jsx";
import BookingSidebar from "../../Pages/HeaderPages/BookingSidebar";

function Navigation({ navItems }) {
  return (
    <nav className="hidden lg:flex items-center gap-8 font-medium">
      {navItems.map((item, i) => (
        <div key={i}>
          {item.href ? (
            <Link
              to={item.href}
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
            </Link>
          ) : (
            <button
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
          )}
        </div>
      ))}
    </nav>
  );
}

function Logo() {
  return (
    <Link to="/">
      <img src={logo} alt="logo" />
    </Link>
  );
}

export default function Header() {
  const [mobileMenu, setMobileMenu] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();
  const pathname = location.pathname;

  const baseNavItems = [
    { name: "Home", href: "/"},
    { name: "About Us", href: "/about" },
    { name: "Cars", href: "/cars" },
    { name: "Blog", href: "/blog"},
    { name: "Contact", href: "/contact" }
  ];

  // Compute active state based on current pathname
  const navItems = baseNavItems.map((item) => {
    let active = false;
    if (item.href) {
      if (item.href === "/") {
        active = pathname === "/";
      } else {
        // mark active for exact or nested routes (e.g. /blog and /blog/:id)
        active = pathname === item.href || pathname.startsWith(item.href + "/");
      }
    }
    return { ...item, active };
  });

  return (
    <>
      <header className="shadow-sm sticky top-0 bg-white z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <Logo />
          <Navigation navItems={navItems} />

          <div className="hidden lg:flex items-center gap-4">
            {/* Call Button */}
            <a
              href="tel:+919876543210"
              className="flex items-center gap-2 px-4 py-2 text-black hover:text-yellow-500 transition"
              title="Call us"
            >
              <Phone size={20} />
              <span className="text-sm font-medium hidden xl:inline">+91 98765 43210</span>
            </a>

            {/* WhatsApp Button */}
            <a
              href="https://wa.me/919876543210?text=Hi%2C%20I%20want%20to%20book%20a%20car"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition"
              title="Chat with us on WhatsApp"
            >
              <MessageCircle size={20} />
              <span className="text-sm font-medium hidden xl:inline">WhatsApp</span>
            </a>

            <button
              className="p-2 hover:bg-gray-100 rounded-lg"
              onClick={() => setSidebarOpen(true)}
            >
              <Menu size={28} className="text-black" />
            </button>
          </div>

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
