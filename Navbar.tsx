"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useLeadModal } from "@/components/LeadModalContext";

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const { openLeadModal } = useLeadModal();

  const isProcess = pathname === "/";
  const isAbout = pathname === "/about";

  const handleOpenModal = () => {
    setMobileMenuOpen(false);
    openLeadModal();
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-[#080438] text-white border-b border-white/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 sm:h-24">
          {/* Brand Logo */}
          <Link
            href="/"
            className="flex items-center py-1 focus:outline-none"
            aria-label="Solovert Home"
          >
            <Image
              src="/images/solovert-logo.jpg"
              alt="Solovert"
              width={180}
              height={180}
              priority
              className="h-16 sm:h-20 w-auto object-contain mix-blend-lighten"
            />
          </Link>

          {/* Desktop Navigation: 2 links + Primary CTA */}
          <div className="hidden md:flex items-center gap-8">
            <nav className="flex items-center gap-7" aria-label="Primary">
              <Link
                href="/"
                className={`text-sm font-medium transition-colors ${
                  isProcess
                    ? "text-white font-semibold"
                    : "text-slate-300 hover:text-white"
                }`}
              >
                Process
              </Link>
              <Link
                href="/about"
                className={`text-sm font-medium transition-colors ${
                  isAbout
                    ? "text-white font-semibold"
                    : "text-slate-300 hover:text-white"
                }`}
              >
                About Us
              </Link>
            </nav>

            <button
              type="button"
              onClick={handleOpenModal}
              className="inline-flex items-center justify-center rounded-md bg-[#F5BD47] px-6 py-3.5 text-sm font-bold text-[#080438] border-b-4 border-[#B8861B] border-t border-[#FCE09B] transition-all duration-150 ease-out hover:bg-[#F7C966] hover:-translate-y-0.5 active:translate-y-0.5 active:border-b-2 cursor-pointer"
            >
              Check Postcode Availability
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="p-2 border border-white/20 text-white rounded-md hover:bg-white/10 transition-colors"
              aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" strokeWidth={1.5} />
              ) : (
                <Menu className="w-5 h-5" strokeWidth={1.5} />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-white/10 bg-[#080438] px-4 py-4 space-y-2">
          <Link
            href="/"
            onClick={() => setMobileMenuOpen(false)}
            className={`block px-3 py-2.5 rounded-md text-sm font-medium ${
              isProcess
                ? "bg-white/10 text-white font-semibold"
                : "text-slate-300 hover:bg-white/10 hover:text-white"
            }`}
          >
            Process
          </Link>
          <Link
            href="/about"
            onClick={() => setMobileMenuOpen(false)}
            className={`block px-3 py-2.5 rounded-md text-sm font-medium ${
              isAbout
                ? "bg-white/10 text-white font-semibold"
                : "text-slate-300 hover:bg-white/10 hover:text-white"
            }`}
          >
            About Us
          </Link>
          <div className="pt-2">
            <button
              type="button"
              onClick={handleOpenModal}
              className="w-full inline-flex items-center justify-center rounded-md bg-[#F5BD47] px-6 py-3.5 text-sm font-bold text-[#080438] border-b-4 border-[#B8861B] border-t border-[#FCE09B] transition-all duration-150 ease-out hover:bg-[#F7C966] hover:-translate-y-0.5 active:translate-y-0.5 active:border-b-2 cursor-pointer"
            >
              Check Postcode Availability
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
