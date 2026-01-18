import React from "react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gray-800 text-white">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-lg font-semibold mb-4">🌳 Tree Paradise 🪴</h3>
            <p className="text-gray-300 mb-4">
              Your ultimate destination for trees, plants, and gardening supplies. 
              Discover nature's beauty and nurture the environment with our 
              carefully selected trees and plants.
            </p>
            <div className="text-sm text-gray-400">
              <p>📧 Email: info@treeparadise.com</p>
              <p>📞 Phone: +880-1234-567890</p>
              <p>📍 Address: Dhaka, Bangladesh</p>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-md font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="text-gray-300 hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/items" className="text-gray-300 hover:text-white transition-colors">
                  Browse Trees & Plants
                </Link>
              </li>
              <li>
                <Link href="/login" className="text-gray-300 hover:text-white transition-colors">
                  Login
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-gray-300 hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="text-md font-semibold mb-4">Categories</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/items?category=tree" className="text-gray-300 hover:text-white transition-colors">
                  🌳 Trees
                </Link>
              </li>
              <li>
                <Link href="/items?category=plant" className="text-gray-300 hover:text-white transition-colors">
                  🪴 Plants
                </Link>
              </li>
              <li>
                <Link href="/items?category=gardening" className="text-gray-300 hover:text-white transition-colors">
                  🌱 Gardening
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-gray-700">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-sm text-gray-400">
              © 2024 Tree Paradise. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                Terms of Service
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                Contact
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}