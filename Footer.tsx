import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ShieldCheck, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#080438] text-navy-text border-t border-white/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Left Column: Logo + Positioning + Contact */}
          <div className="md:col-span-5 space-y-4">
            <Link
              href="/"
              className="inline-block focus:outline-none"
              aria-label="Solovert Home"
            >
              <Image
                src="/images/solovert-logo.jpg"
                alt="Solovert"
                width={180}
                height={180}
                className="h-24 w-auto object-contain mix-blend-lighten"
              />
            </Link>

            <p className="text-sm text-slate-200 leading-relaxed max-w-sm">
              Meta ads and lead screening for UK bathroom, wet room and loft conversion firms.
            </p>

            <a
              href="mailto:saqibsaeed109895@gmail.com"
              className="inline-flex items-center gap-2 font-sans text-sm text-navy-text hover:text-white transition-colors border-b border-white/25 pb-0.5"
            >
              <Mail className="w-4 h-4" strokeWidth={1.5} />
              <span>saqibsaeed109895@gmail.com</span>
            </a>
          </div>

          {/* Middle Column: Pages */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="font-sans text-sm uppercase tracking-[0.08em] text-navy-text/75 font-semibold">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  href="/"
                  className="text-navy-text/85 hover:text-white transition-colors"
                >
                  Process
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="text-navy-text/85 hover:text-white transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy-policy"
                  className="text-navy-text/85 hover:text-white transition-colors"
                >
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Right Column: Local Area Exclusivity */}
          <div className="md:col-span-4 space-y-3">
            <h3 className="font-sans text-sm uppercase tracking-[0.08em] text-[#F5BD47] font-semibold">
              LOCAL AREA EXCLUSIVITY
            </h3>
            <div className="border border-white/15 bg-white/5 px-4 py-3.5 rounded-lg space-y-2">
              <div className="flex items-center gap-2 text-sm font-sans font-semibold text-white">
                <ShieldCheck className="w-4 h-4 text-[#F5BD47] flex-shrink-0" strokeWidth={1.5} />
                <span>ONE FIRM PER TRADE</span>
              </div>
              <p className="text-sm text-slate-200 leading-relaxed">
                One bathroom firm and one loft conversion firm in each agreed area. We won&apos;t run ads for a direct local rival in your trade.
              </p>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 sm:gap-4 font-sans text-xs sm:text-sm text-navy-text/75">
          <p>&copy; 2026 Solovert. All rights reserved.</p>
          <p>Meta Ads for UK Bathroom and Loft Conversion Firms</p>
        </div>
      </div>
    </footer>
  );
}
