"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext";

export default function Navbar() {
  const { isAuthenticated, user, logout } = useAuth();
  const pathname = usePathname();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const handleLogout = () => {
    logout();
    setIsDropdownOpen(false);
  };

  const isActive = (path: string) => {
    if (path === "/" && pathname === "/") return true;
    if (path !== "/" && pathname.startsWith(path)) return true;
    return false;
  };

  const navLinkClass = (path: string) => {
    const baseClass = "flex items-center space-x-1 px-3 py-2 rounded-md text-sm font-medium transition-colors";
    const activeClass = "bg-green-700 text-white";
    const inactiveClass = "text-white hover:text-green-200 hover:bg-green-700";
    
    return `${baseClass} ${isActive(path) ? activeClass : inactiveClass}`;
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <nav className="bg-green-600 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link href="/" className="shrink-0">
              <span className="text-white text-xl font-bold">
                🌳 Tree Paradise 🪴
              </span>
            </Link>
          </div>

          <div className="flex items-center space-x-2">
            <Link href="/" className={navLinkClass("/")}>
              <span className="text-lg">🏠</span>
              <span>Home</span>
            </Link>
            
            <Link href="/items" className={navLinkClass("/items")}>
              <span className="text-lg">🌳</span>
              <span>Browse Trees</span>
            </Link>

            {isAuthenticated ? (
              <>
                <Link href="/add-item" className={navLinkClass("/add-item")}>
                  <span className="text-lg">➕</span>
                  <span>Add Tree</span>
                </Link>
                
                {/* User Dropdown */}
                <div className="relative ml-4 pl-4 border-l border-green-500" ref={dropdownRef}>
                  <button
                    onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                    onMouseEnter={() => setIsDropdownOpen(true)}
                    className="flex items-center space-x-2 text-white hover:text-green-200 px-3 py-2 rounded-md text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-green-300"
                  >
                    <span className="text-lg">👤</span>
                    <span>{user?.name || user?.email}</span>
                    <span className={`text-xs transition-transform duration-200 ${isDropdownOpen ? 'rotate-180' : ''}`}>
                      ▼
                    </span>
                  </button>

                  {/* Dropdown Menu */}
                  {isDropdownOpen && (
                    <div 
                      className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-50 border border-gray-200"
                      onMouseLeave={() => setIsDropdownOpen(false)}
                    >
                      {/* User Info */}
                      <div className="px-4 py-2 border-b border-gray-100">
                        <p className="text-sm font-medium text-gray-900">
                          {user?.name || "Tree Paradise Admin"}
                        </p>
                        <p className="text-xs text-gray-500">{user?.email}</p>
                      </div>

                      {/* Logout Section */}
                      <div className="border-t border-gray-100">
                        <button
                          onClick={handleLogout}
                          className="flex items-center w-full px-4 py-2 text-sm text-red-700 hover:bg-red-50 transition-colors"
                        >
                          <span className="mr-2">🚪</span>
                          Logout
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </>
            ) : (
              <Link
                href="/login"
                className="flex items-center space-x-1 bg-green-700 hover:bg-green-800 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors"
              >
                <span className="text-lg">🔑</span>
                <span>Login</span>
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}