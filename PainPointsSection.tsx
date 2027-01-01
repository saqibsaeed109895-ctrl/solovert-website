"use client";

import React from "react";
import { Users, PoundSterling, MessageSquareWarning, Activity } from "lucide-react";
import { useLeadModal } from "@/components/LeadModalContext";

const PAIN_POINTS = [
  {
    icon: Users,
    title: "Paying for leads that go nowhere",
    description:
      "You buy directory leads, then compete with other local builders for the same job, often on price alone.",
  },
  {
    icon: PoundSterling,
    title: "Wasted site visits",
    description:
      "After a full day on site, you drive out to quote, only to find the homeowner wants a £400 patch repair, not a full conversion.",
  },
  {
    icon: MessageSquareWarning,
    title: "No clear picture of where work comes from",
    description:
      "Enquiries get lost in WhatsApp messages, so you can't tell whether a job came from your Meta ads or a recommendation.",
  },
  {
    icon: Activity,
    title: "Too quiet, then too busy",
    description:
      "One week the phone is silent. The next, there are more enquiries than your team can visit or take on.",
  },
];

export function PainPointsSection() {
  const { openLeadModal } = useLeadModal();

  return (
    <section className="bg-[#F4F1EA] border-b border-[#E2E8F0] py-20 sm:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="max-w-2xl">
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[#080438] tracking-heading">
            Does this sound familiar?
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {PAIN_POINTS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="bg-white border border-[#E2E8F0] rounded-xl p-6 shadow-xs space-y-4"
              >
                <div className="w-9 h-9 border border-[#E2E8F0] bg-[#F4F1EA] rounded-lg flex items-center justify-center text-[#080438]">
                  <Icon className="w-4 h-4" strokeWidth={1.5} />
                </div>
                <div className="space-y-2">
                  <h3 className="font-heading text-base font-bold text-[#080438] leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#303632] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Section Closing Bridge & 3D CTA Button */}
        <div className="bg-white border border-[#E2E8F0] rounded-xl p-7 sm:p-9 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#080438] tracking-heading">
              You need suitable enquiries at a pace your team can manage.
            </h3>
            <p className="text-sm sm:text-base text-[#303632] leading-relaxed">
              We screen homeowners before you visit, record every ad enquiry in one tracking sheet and match lead volume to your capacity.
            </p>
          </div>

          <button
            type="button"
            onClick={() => openLeadModal()}
            className="inline-flex items-center justify-center rounded-md bg-[#F5BD47] px-6 py-3.5 text-sm font-bold text-[#080438] border-b-4 border-[#B8861B] border-t border-[#FCE09B] transition-all duration-150 ease-out hover:bg-[#F7C966] hover:-translate-y-0.5 active:translate-y-0.5 active:border-b-2 cursor-pointer whitespace-nowrap self-start lg:self-auto"
          >
            Book a Free Call
          </button>
        </div>
      </div>
    </section>
  );
}
