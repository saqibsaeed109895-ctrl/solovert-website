"use client";

import React from "react";
import { useLeadModal } from "@/components/LeadModalContext";

const APPROACH_STEPS = [
  {
    number: "01",
    title: "Ask",
    body: "Our ad forms ask about ownership, project type, budget and start date.",
  },
  {
    number: "02",
    title: "Rate",
    body: "We compare each lead's intent with your ideal customer and give it a rating.",
  },
  {
    number: "03",
    title: "Deliver",
    body: "We add each rated lead to your shared Google Sheet.",
  },
];

export function AgencyThesis() {
  const { openLeadModal } = useLeadModal();

  return (
    <section className="bg-[#080438] text-[#F5F2EA] border-b border-white/10 py-14 sm:py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Heading, Intro & Button */}
          <div className="lg:col-span-5 text-left space-y-4">
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#F5F2EA] tracking-heading leading-tight">
              Why Chase 100 Leads When You Need the Right Jobs?
            </h2>

            <span
              className="block h-0.5 w-12 bg-[#E8B504]"
              aria-hidden="true"
            />

            <p className="font-sans text-base sm:text-lg text-[#F5F2EA]/90 leading-relaxed max-w-[65ch]">
              More leads don&apos;t always mean more profit. Dead-end enquiries
              eat into your evenings and weekends, taking time away from rest,
              family and the jobs actually worth quoting.
            </p>

            <div className="pt-2">
              <button
                type="button"
                onClick={() => openLeadModal()}
                className="w-full sm:w-auto inline-flex items-center justify-center rounded-md bg-[#F5BD47] hover:bg-[#F7C966] px-6 py-3.5 text-sm font-bold text-[#080438] border border-[#B8861B] transition-colors cursor-pointer"
              >
                Book a Free Call
              </button>
            </div>
          </div>

          {/* Right Column: Our Approach Heading, Connected Timeline Steps & Note */}
          <div className="lg:col-span-7 text-left space-y-6">
            <div className="space-y-4">
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#F5F2EA] tracking-heading leading-tight">
                Our Approach
              </h2>
              <span
                className="block h-0.5 w-12 bg-[#E8B504]"
                aria-hidden="true"
              />
            </div>

            <ol>
              {APPROACH_STEPS.map((step, idx) => {
                const hasNext = idx < APPROACH_STEPS.length - 1;
                return (
                  <li
                    key={step.number}
                    className="relative flex items-stretch gap-4 sm:gap-5"
                  >
                    <div className="flex flex-col items-center flex-shrink-0">
                      <span className="flex items-center justify-center w-8 h-8 rounded-full border border-[#E8B504] bg-[#080438] text-[#E8B504] font-sans text-xs font-bold tabular-nums">
                        {step.number}
                      </span>
                      {hasNext && (
                        <span
                          className="w-px flex-1 bg-white/25 my-1.5"
                          aria-hidden="true"
                        />
                      )}
                    </div>

                    <div
                      className={`space-y-1.5 max-w-[65ch] ${
                        hasNext ? "pb-6" : ""
                      }`}
                    >
                      <h3 className="font-heading text-lg sm:text-xl font-bold text-[#F5F2EA]">
                        {step.title}
                      </h3>
                      <p className="font-sans text-base sm:text-lg text-[#F5F2EA] leading-relaxed">
                        {step.body}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ol>

            <p className="font-sans text-sm sm:text-base text-[#F5F2EA]/80 max-w-[65ch] leading-relaxed">
              We aim for up to 20 suitable leads a month, based on your
              team&apos;s capacity and ad budget.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
