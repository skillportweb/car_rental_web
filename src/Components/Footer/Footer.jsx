
import React from "react";
import {
  Facebook,
  Instagram,
  Twitter,
  Linkedin,
  MapPin,
  Phone,
  Mail,
  Clock,
  CarFront,
  ArrowRight,
  ChevronRight,
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="w-full bg-[#111c3e] text-white">

      {/* Main Footer Container */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">

          {/* Company Info */}
          <div>
            <a href="/" className="inline-flex items-center gap-3">
              <div className="bg-[#f3b500] p-2.5 rounded-xl text-[#111c3e]">
                <CarFront size={28} />
              </div>
              <h2 className="text-2xl font-extrabold">
                Auto<span className="text-[#f3b500]">Drive.</span>
              </h2>
            </a>

            <p className="text-gray-400 text-sm leading-7 mt-6 max-w-sm">
              Discover the freedom of the road with AutoDrive.
              Find your perfect car, enjoy premium services and
              experience comfortable journeys with us.
            </p>

            <div className="flex items-center gap-3 mt-7">
              {[
                { icon: Facebook, link: "#", label: "Facebook" },
                { icon: Instagram, link: "#", label: "Instagram" },
                { icon: Twitter, link: "#", label: "Twitter" },
                { icon: Linkedin, link: "#", label: "LinkedIn" },
              ].map((social) => {
                const Icon = social.icon;

                return (
                  <a
                    key={social.label}
                    href={social.link}
                    aria-label={social.label}
                    className="w-10 h-10 flex items-center justify-center rounded-full bg-white/10 text-gray-300 hover:bg-[#f3b500] hover:text-[#111c3e] transition-all duration-300"
                  >
                    <Icon size={18} />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-6 relative inline-block">
              Quick Links
              <span className="absolute -bottom-2 left-0 w-10 h-1 bg-[#f3b500] rounded-full" />
            </h3>

            <ul className="space-y-4 mt-8">
              {[
                { name: "Home", link: "/" },
                { name: "About Us", link: "/about" },
                { name: "Our Cars", link: "/cars" },
                { name: "Services", link: "/services" },
                { name: "Contact Us", link: "/contact" },
              ].map((item) => (
                <li key={item.name}>
                  <a
                    href={item.link}
                    className="flex items-center gap-2 text-gray-400 hover:text-[#f3b500] transition group text-sm"
                  >
                    <ChevronRight
                      size={16}
                      className="text-[#f3b500] group-hover:translate-x-1 transition"
                    />
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Our Services */}
          <div>
            <h3 className="text-lg font-bold mb-6 relative inline-block">
              Our Services
              <span className="absolute -bottom-2 left-0 w-10 h-1 bg-[#f3b500] rounded-full" />
            </h3>

            <ul className="space-y-4 mt-8">
              {[
                "Car Rental",
                "Luxury Car Rental",
                "Airport Pickup",
                "Long Term Rental",
                "Self Drive Cars",
              ].map((service) => (
                <li key={service}>
                  <a
                    href="/services"
                    className="flex items-center gap-2 text-gray-400 hover:text-[#f3b500] transition group text-sm"
                  >
                    <ChevronRight
                      size={16}
                      className="text-[#f3b500] group-hover:translate-x-1 transition"
                    />
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Information */}
          <div>
            <h3 className="text-lg font-bold mb-6 relative inline-block">
              Contact Us
              <span className="absolute -bottom-2 left-0 w-10 h-1 bg-[#f3b500] rounded-full" />
            </h3>

            <div className="space-y-5 mt-8">

              <div className="flex items-start gap-4">
                <div className="bg-white/10 p-2.5 rounded-lg text-[#f3b500]">
                  <MapPin size={19} />
                </div>
                <div>
                  <p className="font-semibold text-sm">Our Location</p>
                  <p className="text-gray-400 text-sm mt-1 leading-6">
                    New Delhi, India
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-white/10 p-2.5 rounded-lg text-[#f3b500]">
                  <Phone size={19} />
                </div>
                <div>
                  <p className="font-semibold text-sm">Phone Number</p>
                  <a
                    href="tel:+919876543210"
                    className="text-gray-400 text-sm mt-1 block hover:text-[#f3b500] transition"
                  >
                    +91 98765 43210
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-white/10 p-2.5 rounded-lg text-[#f3b500]">
                  <Mail size={19} />
                </div>
                <div>
                  <p className="font-semibold text-sm">Email Address</p>
                  <a
                    href="mailto:info@autodrive.com"
                    className="text-gray-400 text-sm mt-1 block hover:text-[#f3b500] transition break-all"
                  >
                    info@autodrive.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-white/10 p-2.5 rounded-lg text-[#f3b500]">
                  <Clock size={19} />
                </div>
                <div>
                  <p className="font-semibold text-sm">Working Hours</p>
                  <p className="text-gray-400 text-sm mt-1">
                    Mon - Sat: 9 AM - 8 PM
                  </p>
                </div>
              </div>

            </div>
          </div>

        </div>

        {/* Newsletter */}
        <div className="mt-14 bg-white/5 border border-white/10 rounded-2xl p-6 sm:p-8 flex flex-col lg:flex-row items-center justify-between gap-6">

          <div>
            <h3 className="text-xl sm:text-2xl font-bold">
              Subscribe to Our Newsletter
            </h3>
            <p className="text-gray-400 text-sm mt-2">
              Get the latest car rental offers and updates.
            </p>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              alert("Newsletter subscription demo!");
            }}
            className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto"
          >
            <input
              type="email"
              required
              placeholder="Enter your email address"
              className="w-full sm:w-72 px-5 py-3.5 rounded-xl bg-white text-gray-800 outline-none border border-transparent focus:border-[#f3b500]"
            />

            <button
              type="submit"
              className="flex items-center justify-center gap-2 bg-[#f3b500] hover:bg-[#dda400] text-[#111c3e] px-6 py-3.5 rounded-xl font-bold transition whitespace-nowrap"
            >
              Subscribe <ArrowRight size={18} />
            </button>
          </form>

        </div>

        {/* Bottom Footer */}
        <div className="border-t border-white/10 mt-12 pt-7 flex flex-col md:flex-row items-center justify-between gap-5">

          <p className="text-gray-400 text-sm text-center">
            © {new Date().getFullYear()} AutoDrive. All Rights Reserved.
          </p>

          <div className="flex flex-wrap justify-center items-center gap-5 text-sm text-gray-400">
            <a href="/privacy-policy" className="hover:text-[#f3b500] transition">
              Privacy Policy
            </a>
            <a href="/terms" className="hover:text-[#f3b500] transition">
              Terms & Conditions
            </a>
            <a href="/refund-policy" className="hover:text-[#f3b500] transition">
              Refund Policy
            </a>
          </div>

        </div>

      </div>
    </footer>
  );
}
