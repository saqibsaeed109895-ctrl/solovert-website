"use client";

import React from "react";
import { Bell, CheckCircle2, Table2 } from "lucide-react";
import { useLeadModal } from "@/components/LeadModalContext";

export function HeroSection() {
  const { openLeadModal } = useLeadModal();

  return (
    <section className="bg-[#080438] text-white border-b border-white/10 py-20 sm:py-28">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left Column */}
          <div className="lg:col-span-6 space-y-6">
            <span className="inline-block font-sans text-xs sm:text-sm uppercase tracking-[0.08em] text-[#F5BD47] font-semibold bg-white/10 border border-white/15 px-3.5 py-1.5 rounded-md">
              FOR UK BATHROOM &amp; LOFT CONVERSION BUSINESSES
            </span>

            <h1 className="font-heading text-4xl sm:text-5xl font-bold text-white tracking-heading leading-[1.08]">
              Booked This Month. What About Next?
            </h1>

            <p className="text-base sm:text-lg text-slate-200 leading-relaxed">
              We help UK bathroom and loft conversion firms fill the gaps with screened homeowner enquiries through Meta ads, matched to what your crew can handle.
            </p>

            <div className="flex flex-col sm:flex-row sm:items-center gap-4 pt-2">
              <button
                type="button"
                onClick={() => openLeadModal()}
                className="inline-flex items-center justify-center rounded-md bg-[#F5BD47] px-6 py-3.5 text-sm font-bold text-[#080438] border-b-4 border-[#B8861B] border-t border-[#FCE09B] transition-all duration-150 ease-out hover:bg-[#F7C966] hover:-translate-y-0.5 active:translate-y-0.5 active:border-b-2 cursor-pointer"
              >
                Book a Free Call
              </button>

              <a
                href="#onboarding"
                className="inline-flex items-center justify-center px-4 py-3.5 bg-white/10 border border-white/20 hover:bg-white/15 text-sm font-medium text-white rounded-md transition-colors"
              >
                See how the launch works
              </a>
            </div>

            <p className="text-sm text-slate-300 pt-1 tracking-wide">
              ✔ Screened enquiries &nbsp;&nbsp; ✔ Live lead tracking &nbsp;&nbsp; ✔ Matched to your capacity
            </p>
          </div>

          {/* Right Column: Stacked White Notification Cards on #080438 */}
          <div className="lg:col-span-6">
            <div className="bg-white/5 border border-white/15 rounded-2xl p-5 sm:p-7 space-y-3.5">
              {/* Card 1 */}
              <div className="bg-white text-[#080438] border border-white/15 rounded-xl p-5 space-y-2">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 border border-[#E2E8F0] bg-[#F4F1EA] rounded-lg flex items-center justify-center text-[#080438]">
                      <Bell className="w-4 h-4" strokeWidth={1.5} />
                    </div>
                    <span className="font-heading text-sm font-semibold text-[#080438]">
                      New Meta Enquiry •{" "}
                      <span className="font-sans font-bold text-[#080438]">SW19</span>
                    </span>
                  </div>
                  <span className="font-sans text-xs font-semibold uppercase px-2.5 py-0.5 bg-[#F4F1EA] border border-[#E2E8F0] text-[#475569] rounded">
                    Just now
                  </span>
                </div>
                <p className="text-sm text-[#475569] pl-10">
                  &ldquo;Dormer Loft Conversion • Budget: £45k–£55k • Target start: Spring&rdquo;
                </p>
              </div>

              {/* Card 2 */}
              <div className="bg-white text-[#080438] border border-white/15 rounded-xl p-5 space-y-2 sm:ml-4">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 border border-[#E2E8F0] bg-[#F4F1EA] rounded-lg flex items-center justify-center text-[#080438]">
                      <CheckCircle2 className="w-4 h-4" strokeWidth={1.5} />
                    </div>
                    <span className="font-heading text-sm font-semibold text-[#080438]">
                      Lead Match Score
                    </span>
                  </div>
                  <span className="font-sans text-xs uppercase px-2.5 py-0.5 bg-[#F5BD47] text-[#080438] font-bold rounded">
                    94 / 100
                  </span>
                </div>
                <p className="text-sm text-[#475569] pl-10">
                  &ldquo;Says they own the home • Budget and postcode match your requirements&rdquo;
                </p>
              </div>

              {/* Card 3 */}
              <div className="bg-white text-[#080438] border border-white/15 rounded-xl p-5 space-y-2">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 border border-[#080438] bg-[#080438] rounded-lg flex items-center justify-center text-white">
                      <Table2 className="w-4 h-4" strokeWidth={1.5} />
                    </div>
                    <span className="font-heading text-sm font-semibold text-[#080438]">
                      Live Shared Google Sheet Updated
                    </span>
                  </div>
                  <span className="font-sans text-xs font-semibold uppercase px-2.5 py-0.5 bg-[#080438] text-white rounded">
                    Row 14
                  </span>
                </div>
                <p className="text-sm text-[#475569] pl-10">
                  &ldquo;Row 14 added • Logged to Dedicated Meta Ads Sheet&rdquo;
                </p>
              </div>

              <p className="text-center font-sans text-xs sm:text-sm text-slate-300 pt-1">
                Example homeowner enquiry &amp; shared Google Sheet workflow
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
