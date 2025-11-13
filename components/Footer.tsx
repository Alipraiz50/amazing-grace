"use client"
import React from 'react';
import { Facebook, Instagram, Mail } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="mt-12 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        <div className="flex flex-col sm:flex-row justify-between items-center gap-6">
          <div className="space-y-1 text-center sm:text-left">
            <p className="text-emerald-300 font-semibold">Amazing Grace Widows Outreach</p>
            <p className="text-sm text-emerald-500">&copy; {currentYear} All rights reserved.</p>
          </div>

          <div className="flex items-center gap-6">
            <a href="mailto:support@example.com" className="flex items-center gap-2 text-emerald-400 hover:text-emerald-200">
              <Mail size={18} />
              <span className="text-sm">Contact</span>
            </a>

            <div className="flex gap-3">
              <a href="#" className="text-emerald-500 hover:text-emerald-300 p-2 rounded-full bg-emerald-900/10 transition" aria-label="Facebook"><Facebook size={18} /></a>
              <a href="#" className="text-emerald-500 hover:text-emerald-300 p-2 rounded-full bg-emerald-900/10 transition" aria-label="WhatsApp">
                {/* Inline WhatsApp SVG to avoid adding new icon dependency */}
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                  <path d="M20.52 3.48A11.95 11.95 0 0012.02.5C6 .5 1.08 5.42 1.08 11.44c0 2.02.56 3.92 1.6 5.6L.5 23.5l6.71-2.12c1.57.86 3.36 1.32 5.08 1.32h.01c6.02 0 10.94-4.92 10.94-10.94 0-3-1.17-5.8-3.22-7.78zM12.02 21.5c-1.47 0-2.92-.38-4.19-1.09l-.3-.17-3.99 1.26 1.27-3.9-.19-.31A8.89 8.89 0 013.13 11.44c0-4.92 4-8.92 8.89-8.92 4.92 0 8.92 4 8.92 8.92 0 4.9-4 8.9-8.92 8.9z" />
                  <path d="M17.3 14.86c-.3-.15-1.78-.88-2.06-.98-.28-.11-.49-.15-.7.15-.2.28-.8.98-.98 1.18-.18.2-.36.22-.66.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.48-1.78-1.65-2.08-.17-.3-.02-.46.13-.61.13-.12.3-.33.45-.5.15-.17.2-.28.3-.47.1-.19.05-.36-.02-.5-.07-.14-.7-1.7-.96-2.33-.25-.6-.51-.52-.7-.53l-.6-.01c-.19 0-.5.07-.76.36-.27.29-1.04 1.02-1.04 2.48 0 1.46 1.06 2.88 1.21 3.08.15.2 2.09 3.2 5.07 4.49 2.98 1.29 2.98.86 3.52.81.52-.05 1.68-.68 1.92-1.34.24-.66.24-1.23.17-1.36-.07-.13-.27-.2-.57-.35z" />
                </svg>
              </a>
              <a href="#" className="text-emerald-500 hover:text-emerald-300 p-2 rounded-full bg-emerald-900/10 transition" aria-label="Instagram"><Instagram size={18} /></a>
            </div>
          </div>
        </div>
        <div className="mt-6 text-center text-sm text-emerald-600/60">Designed with care to support our community</div>
      </div>
    </footer>
  );
};

export default Footer;