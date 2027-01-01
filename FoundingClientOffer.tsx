"use client";

import React from "react";
import { CheckCircle2, ShieldCheck } from "lucide-react";
import { useLeadModal } from "@/components/LeadModalContext";

const FOUNDING_BENEFITS = [
  {
    title: "Approve before launch",
    body: "Check your ads and screening questions before they go live.",
  },
  {
    title: "See every lead",
    body: "View your Meta ad enquiries in your shared Google Sheet.",
  },
  {
    title: "Weekly review",
    body: "We go through enquiry quality with you and improve the campaign.",
  },
  {
    title: "Capacity agreed upfront",
    body: "We plan lead volume around what your team can handle.",
  },
];

const REFUND_TIERS = [
  {
    jobs: "No jobs",
    refund: "80%",
  },
  {
    jobs: "1 or 2 jobs",
    refund: "50%",
  },
  {
    jobs: "3 or more jobs",
    refund: "No refund",
  },
];

export function FoundingClientOffer() {
  const { openLeadModal } = useLeadModal();

  return (
    <section className="bg-[#F4F1EA] text-[#080438] border-b border-[#E2E8F0] py-20 sm:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Section Header */}
        <div className="space-y-3 max-w-2xl">
          <p className="font-sans text-sm uppercase tracking-[0.08em] text-[#080438] font-semibold">
            FOUNDING CLIENT OFFER
          </p>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[#080438] tracking-heading">
            Be One of Our First UK Bathroom and Loft Conversion Partners
          </h2>
          <p className="text-base text-[#303632] max-w-2xl leading-relaxed">
            We&apos;re opening places for a small number of bathroom and loft conversion firms.
          </p>
        </div>

        {/* 4 Founding Partner Benefits Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {FOUNDING_BENEFITS.map((benefit) => (
            <div
              key={benefit.title}
              className="bg-[#FFFFFF] border border-[#E2E8F0] rounded-xl p-6 flex items-start gap-4"
            >
              <div className="w-9 h-9 rounded-lg bg-[#F4F1EA] border border-[#E2E8F0] flex items-center justify-center flex-shrink-0 text-[#B8861B]">
                <CheckCircle2 className="w-5 h-5" strokeWidth={1.5} />
              </div>
              <div className="space-y-1.5">
                <h3 className="font-heading text-base font-bold text-[#080438]">
                  {benefit.title}
                </h3>
                <p className="text-sm text-[#303632] leading-relaxed">
                  {benefit.body}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* 3-Month Refund Promise Card & Table */}
        <div className="bg-[#FFFFFF] border border-[#E2E8F0] rounded-xl p-6 sm:p-8 space-y-5">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-[#F4F1EA] border border-[#E2E8F0] flex items-center justify-center flex-shrink-0 text-[#080438]">
              <ShieldCheck className="w-5 h-5" strokeWidth={1.5} />
            </div>
            <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#080438] tracking-heading">
              Our 3-Month Refund Promise
            </h3>
          </div>

          <div className="border border-[#E2E8F0] rounded-lg overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#080438] text-white text-sm font-semibold">
                  <th className="py-3.5 px-5">Paying jobs from our leads in 3 months</th>
                  <th className="py-3.5 px-5">Fee refunded</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E8F0] text-sm">
                {REFUND_TIERS.map((tier) => (
                  <tr key={tier.jobs} className="bg-white">
                    <td className="py-3.5 px-5 font-medium text-[#080438]">
                      {tier.jobs}
                    </td>
                    <td className="py-3.5 px-5 font-sans font-semibold text-[#080438]">
                      {tier.refund}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="text-sm text-[#475569] leading-relaxed mt-4">
            Refunds cover our service fee only, not Meta ad spend. A paying job is one from our ads with a deposit or payment within 3 months. You must maintain the agreed ad budget, contact leads within 24 hours and update the lead sheet weekly.
          </p>
        </div>

        {/* Primary Tactile 3D CTA Button */}
        <div>
          <button
            type="button"
            onClick={() => openLeadModal()}
            className="inline-flex items-center justify-center rounded-md bg-[#F5BD47] px-6 py-3.5 text-sm font-bold text-[#080438] border-b-4 border-[#B8861B] border-t border-[#FCE09B] transition-all duration-150 ease-out hover:bg-[#F7C966] hover:-translate-y-0.5 active:translate-y-0.5 active:border-b-2 cursor-pointer"
          >
            Apply as a Founding Client
          </button>
        </div>
      </div>
    </section>
  );
}
