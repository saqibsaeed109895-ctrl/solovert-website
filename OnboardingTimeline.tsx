"use client";

import React from "react";
import { useLeadModal } from "@/components/LeadModalContext";

interface OnboardingStep {
  badge: string;
  title: string;
  body: string;
}

const ONBOARDING_STEPS: OnboardingStep[] = [
  {
    badge: "01 · BEFORE DAY 1",
    title: "Send Your Files and Account Access",
    body: "Share 5–10 phone videos from your jobs, your project photos and access to your Meta account. Day 1 starts once we receive them.",
  },
  {
    badge: "02 · DAY 1",
    title: "Agree Your Areas and Capacity",
    body: "On a one-to-one call, we confirm your postcodes, preferred job budgets and how much work your team can take on.",
  },
  {
    badge: "03 · DAY 2",
    title: "Understand Your Local Homeowners",
    body: "We research the types of homes in your area and why owners decide to renovate.",
  },
  {
    badge: "04 · DAY 3",
    title: "Plan Your Ads",
    body: "We write ad text and video scripts based on your real projects.",
  },
  {
    badge: "05 · DAY 4",
    title: "Build, Review and Approve",
    body: "We create your ads and screening questions. You check and approve them before launch.",
  },
  {
    badge: "06 · DAY 5",
    title: "Test and Launch",
    body: "We test your enquiry form and tracking sheet, then submit your ads to go live.",
  },
  {
    badge: "07 · AFTER LAUNCH",
    title: "Monitor and Improve",
    body: "We monitor your campaign and review enquiry quality with you every week.",
  },
];

export function OnboardingTimeline() {
  const { openLeadModal } = useLeadModal();

  return (
    <section
      id="onboarding"
      className="bg-[#080438] text-white border-b border-white/10 py-20 sm:py-24"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Section Header */}
        <div className="space-y-3 max-w-2xl">
          <p className="text-lg font-semibold text-[#F5BD47]">
            From your project photos to your campaign launch
          </p>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-white tracking-heading">
            How We Aim to Launch in 5 Working Days
          </h2>
          <p className="text-base text-slate-200 max-w-2xl leading-relaxed">
            No weeks of meetings. Send us your project files, join one 45-minute call, and we aim to launch your ads within 5 working days.
          </p>
        </div>

        {/* 7-Step Onboarding Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5">
          {ONBOARDING_STEPS.map((step, idx) => {
            const spanClass =
              idx < 4
                ? "lg:col-span-3"
                : idx === 6
                ? "md:col-span-2 lg:col-span-4"
                : "lg:col-span-4";
            return (
              <div
                key={step.badge}
                className={`${spanClass} bg-white/[0.06] border border-white/15 rounded-xl p-6 flex flex-col space-y-4`}
              >
                <span className="inline-block self-start font-sans text-xs font-bold uppercase tracking-wider px-3 py-1 rounded bg-[#F5BD47] text-[#080438]">
                  {step.badge}
                </span>

                <h3 className="font-heading text-base font-bold text-white leading-snug">
                  {step.title}
                </h3>

                <p className="text-sm text-slate-200 leading-relaxed">
                  {step.body}
                </p>
              </div>
            );
          })}
        </div>

        {/* Footnote & Tactile 3D CTA Button */}
        <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-6 border-t border-white/15">
          <p className="text-sm italic text-slate-300 max-w-xl pt-6 sm:pt-4">
            Launch timing depends on receiving your files, access and approval on time, and on Meta&apos;s ad review.
          </p>

          <div className="sm:pt-4">
            <button
              type="button"
              onClick={() => openLeadModal()}
              className="inline-flex items-center justify-center rounded-md bg-[#F5BD47] px-6 py-3.5 text-sm font-bold text-[#080438] border-b-4 border-[#B8861B] border-t border-[#FCE09B] transition-all duration-150 ease-out hover:bg-[#F7C966] hover:-translate-y-0.5 active:translate-y-0.5 active:border-b-2 cursor-pointer whitespace-nowrap"
            >
              Book a Free Call
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
