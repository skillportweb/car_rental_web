import React from 'react';
import { Facebook, Twitter, Instagram, Linkedin, Phone, Mail } from 'lucide-react';
import logo from '../../../public/assets/logo.png';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { icon: Facebook, href: 'https://facebook.com', label: 'Facebook' },
    { icon: Twitter, href: 'https://twitter.com', label: 'Twitter' },
    { icon: Instagram, href: 'https://instagram.com', label: 'Instagram' },
    { icon: Linkedin, href: 'https://linkedin.com', label: 'LinkedIn' }
  ];

  return (
    <footer className="bg-gray-900 text-gray-100 py-8 px-6 md:px-20">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand & Social */}
          <div>
            <img src={logo} alt="Car Rental Logo" className="h-10 mb-4" />
            <p className="text-gray-400 text-sm mb-4">Premium car rental services for your journey.</p>
            <div className="flex gap-3">
              {socialLinks.map((social, idx) => {
                const Icon = social.icon;
                return (
                  <a
                    key={idx}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-9 h-9 rounded-lg bg-gray-800 flex items-center justify-center text-gray-400 hover:bg-yellow-500 hover:text-gray-900 transition"
                    aria-label={social.label}
                  >
                    <Icon size={18} />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><a href="/" className="text-gray-400 hover:text-yellow-500 transition text-sm">Home</a></li>
              <li><a href="/about" className="text-gray-400 hover:text-yellow-500 transition text-sm">About Us</a></li>
              <li><a href="/blog" className="text-gray-400 hover:text-yellow-500 transition text-sm">Blog</a></li>
              <li><a href="#" className="text-gray-400 hover:text-yellow-500 transition text-sm">Contact</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white font-semibold mb-4">Contact</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li className="flex items-center gap-2">
                <Phone size={16} className="text-yellow-500" />
                <a href="tel:+919876543210" className="hover:text-yellow-500 transition">+91 98765 43210</a>
              </li>
              <li className="flex items-center gap-2">
                <Mail size={16} className="text-yellow-500" />
                <a href="mailto:info@carrental.com" className="hover:text-yellow-500 transition">info@carrental.com</a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 border-t border-gray-800">
          <div className="flex flex-col md:flex-row justify-between items-center text-center md:text-left gap-4">
            <p className="text-gray-500 text-xs">
              &copy; {currentYear} Car Rental. All rights reserved.
            </p>
            <div className="flex gap-6 text-xs">
              <a href="#" className="text-gray-500 hover:text-yellow-500 transition">Privacy Policy</a>
              <a href="#" className="text-gray-500 hover:text-yellow-500 transition">Terms</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
