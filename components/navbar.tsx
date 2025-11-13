"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen((s) => !s);

  return (
    <header className="fixed inset-x-0 top-0 z-40 py-3 backdrop-blur-sm bg-black/85 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Image src="/logo.jpg" alt="Logo" width={48} height={48} className="rounded-full shadow-sm ring-1 ring-emerald-700/30" />
          <Link href="/" className="text-lg font-semibold text-white">
            <span className="text-emerald-400">Amazing Grace</span>
            <span className="ml-1 text-sm text-emerald-200 font-medium">Widows Outreach</span>
          </Link>
        </div>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-6">
          <Link href="/" className="text-emerald-200 hover:text-emerald-400 transition font-medium">Home</Link>
          <Link href="/about" className="text-emerald-200 hover:text-emerald-400 transition font-medium">About</Link>
          <Link href="/contact" className="text-emerald-200 hover:text-emerald-400 transition font-medium">Contact</Link>
          <Link href="/donate" className="ml-4 inline-flex items-center px-4 py-2 rounded-md bg-emerald-500 text-white text-sm font-semibold shadow-lg hover:bg-emerald-400 transition">Donate</Link>
        </nav>

        {/* Mobile button */}
        <div className="md:hidden">
          <button onClick={toggleMenu} aria-label="Open menu" className="p-2 rounded-md focus:ring-2 focus:ring-emerald-300 text-emerald-100">
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile menu panel */}
        {isMenuOpen && (
        <div className="md:hidden mt-2 px-4">
          <div className="bg-black/95 rounded-lg shadow-2xl p-4 border border-emerald-800">
            <ul className="flex flex-col gap-3">
              <li><Link href="/" onClick={toggleMenu} className="block px-3 py-2 rounded text-emerald-100 hover:bg-emerald-900/30">Home</Link></li>
              <li><Link href="/about" onClick={toggleMenu} className="block px-3 py-2 rounded text-emerald-100 hover:bg-emerald-900/30">About</Link></li>
              <li><Link href="/contact" onClick={toggleMenu} className="block px-3 py-2 rounded text-emerald-100 hover:bg-emerald-900/30">Contact</Link></li>
              <li><Link href="/donate" onClick={toggleMenu} className="w-full block text-center px-3 py-2 bg-emerald-500 text-white rounded shadow">Get Involved</Link></li>
            </ul>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
