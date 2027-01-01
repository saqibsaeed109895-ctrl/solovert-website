"use client";

import React from "react";
import { Bath, Home, Check } from "lucide-react";
import { useLeadModal } from "@/components/LeadModalContext";

export function TradesSection() {
  const { openLeadModal } = useLeadModal();

  return (
    <section className="bg-[#080438] text-white border-b border-white/10 py-20 sm:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Section Header */}
        <div className="space-y-3 max-w-2xl">
          <p className="font-sans text-sm uppercase tracking-[0.08em] text-[#F5BD47] font-semibold">
            WHO WE HELP
          </p>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-white tracking-heading">
            Meta Ads for UK Bathroom and Loft Conversion Firms
          </h2>
          <p className="text-base text-slate-200 max-w-2xl leading-relaxed">
            Our ads and enquiry questions are planned around full renovation projects, not small handyman jobs.
          </p>
        </div>

        {/* 2-Column Trade Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Card 1 */}
          <div className="bg-[#F4F1EA] text-[#080438] border border-white/15 rounded-xl p-8 space-y-5">
            <div className="w-10 h-10 bg-white border border-[#E2E8F0] rounded-lg flex items-center justify-center text-[#080438]">
              <Bath className="w-5 h-5" strokeWidth={1.5} />
            </div>

            <div className="space-y-2">
              <h3 className="font-heading text-2xl font-bold text-[#080438] tracking-heading">
                Bathroom and Wet Room Firms
              </h3>
              <p className="text-sm sm:text-base text-[#303632] leading-relaxed">
                Reach homeowners planning a full bathroom renovation or wet room conversion.
              </p>
            </div>

            <ul className="space-y-2.5 pt-3 border-t border-[#E2E8F0] text-sm text-[#303632]">
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-[#080438] flex-shrink-0 mt-0.5" strokeWidth={1.5} />
                <span>Filter out requests for tap replacements, small plumbing fixes and patch repairs</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-[#080438] flex-shrink-0 mt-0.5" strokeWidth={1.5} />
                <span>Ask about budget before you arrange a visit</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-[#080438] flex-shrink-0 mt-0.5" strokeWidth={1.5} />
                <span>Show your finished work, waterproofing (tanking) and tidy workmanship</span>
              </li>
            </ul>
          </div>

          {/* Card 2 */}
          <div className="bg-[#F4F1EA] text-[#080438] border border-white/15 rounded-xl p-8 space-y-5">
            <div className="w-10 h-10 bg-white border border-[#E2E8F0] rounded-lg flex items-center justify-center text-[#080438]">
              <Home className="w-5 h-5" strokeWidth={1.5} />
            </div>

            <div className="space-y-2">
              <h3 className="font-heading text-2xl font-bold text-[#080438] tracking-heading">
                Loft Conversion Firms
              </h3>
              <p className="text-sm sm:text-base text-[#303632] leading-relaxed">
                Reach homeowners considering a dormer, hip-to-gable or mansard conversion, with campaigns planned around longer decision times.
              </p>
            </div>

            <ul className="space-y-2.5 pt-3 border-t border-[#E2E8F0] text-sm text-[#303632]">
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-[#080438] flex-shrink-0 mt-0.5" strokeWidth={1.5} />
                <span>Ask about home ownership and available loft height</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-[#080438] flex-shrink-0 mt-0.5" strokeWidth={1.5} />
                <span>Ask about budget, starting from your minimum project value</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-[#080438] flex-shrink-0 mt-0.5" strokeWidth={1.5} />
                <span>Match enquiry numbers to your team&apos;s capacity for surveys, quotes and builds</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Territory Exclusivity Callout & 3D CTA Button */}
        <div className="bg-[#F4F1EA] text-[#080438] border border-white/15 rounded-xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <h3 className="font-heading text-xl font-bold text-[#080438] tracking-heading">
              Your Trade. Your Area. One Partner.
            </h3>
            <p className="text-sm sm:text-base text-[#303632] leading-relaxed">
              We work with only one bathroom firm and one loft conversion firm in each agreed area, so we never run ads for your direct local rival in your trade.
            </p>
          </div>

          <button
            type="button"
            onClick={() => openLeadModal()}
            className="inline-flex items-center justify-center shrink-0 rounded-md bg-[#F5BD47] px-6 py-3.5 text-sm font-bold text-[#080438] border-b-4 border-[#B8861B] border-t border-[#FCE09B] transition-all duration-150 ease-out hover:bg-[#F7C966] hover:-translate-y-0.5 active:translate-y-0.5 active:border-b-2 cursor-pointer"
          >
            Check Your Area&apos;s Availability
          </button>
        </div>
      </div>
    </section>
  );
}
