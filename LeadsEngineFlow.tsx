"use client";

import React, { useState } from "react";
import { Target, Filter, Gauge, Table2 } from "lucide-react";

interface PipelineStage {
  id: string;
  tag: string;
  title: string;
  summary: string;
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
}

const PIPELINE_STAGES: PipelineStage[] = [
  {
    id: "stage-1",
    tag: "STAGE 1",
    title: "Reach Local Homeowners",
    summary:
      "We show your real project footage on Facebook and Instagram to people in your chosen areas.",
    icon: Target,
  },
  {
    id: "stage-2",
    tag: "STAGE 2",
    title: "Ask the Right Questions",
    summary:
      "Our form asks about home ownership, bathroom or loft work, budget and start date, helping to filter out unsuitable enquiries.",
    icon: Filter,
  },
  {
    id: "stage-3",
    tag: "STAGE 3",
    title: "Rank Each Enquiry",
    summary:
      "We score each lead against the job type, budget and timing we agree with you. We aim for up to 20 suitable leads a month, based on your capacity.",
    icon: Gauge,
  },
  {
    id: "stage-4",
    tag: "STAGE 4",
    title: "View Your Leads",
    summary:
      "Each enquiry and its score is added to your shared Google Sheet.",
    icon: Table2,
  },
];

interface SheetRow {
  id: number;
  postcode: string;
  project: string;
  budget: string;
  timeline: string;
  source: "Meta Ads";
  intentScore: string;
}

const SHEET_ROWS: SheetRow[] = [
  {
    id: 14,
    postcode: "SW19",
    project: "Dormer Loft Conversion",
    budget: "£45k–£55k",
    timeline: "Spring Start",
    source: "Meta Ads",
    intentScore: "94/100",
  },
  {
    id: 13,
    postcode: "M20",
    project: "Full Family Bathroom",
    budget: "£14k–£18k",
    timeline: "Next 4–6 Weeks",
    source: "Meta Ads",
    intentScore: "89/100",
  },
  {
    id: 12,
    postcode: "BS8",
    project: "Wet Room + UFH",
    budget: "£18k–£24k",
    timeline: "Next 4–6 Weeks",
    source: "Meta Ads",
    intentScore: "96/100",
  },
  {
    id: 11,
    postcode: "LS16",
    project: "Hip-to-Gable Loft",
    budget: "£60k–£70k",
    timeline: "Spring Start",
    source: "Meta Ads",
    intentScore: "92/100",
  },
  {
    id: 10,
    postcode: "B15",
    project: "Master En-Suite Wet Room",
    budget: "£15k–£20k",
    timeline: "Next 6–8 Weeks",
    source: "Meta Ads",
    intentScore: "88/100",
  },
];

export function LeadsEngineFlow() {
  const [activeStage, setActiveStage] = useState(0);

  return (
    <section
      id="leads-process"
      className="bg-[#F4F1EA] border-b border-[#E2E8F0] py-20 sm:py-24"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Left-Aligned Header */}
        <div className="space-y-3 max-w-2xl">
          <p className="text-lg font-semibold text-[#080438]">
            Screened homeowner enquiries, organised in one Google Sheet
          </p>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[#080438] tracking-heading">
            From Meta Ad to Your Lead Sheet
          </h2>
          <p className="text-base text-[#303632] leading-relaxed">
            See each lead from your Meta ads and how closely it matches the work you want, kept separate from your referrals.
          </p>
        </div>

        {/* Top-to-Bottom Layout: 4 Stages + Full-Width Sample Lead Sheet */}
        <div className="bg-[#080438] text-white rounded-2xl p-6 sm:p-10 space-y-8">
          <div className="space-y-4" role="tablist" aria-label="4-Stage Leads Process">
            <p className="font-sans text-sm sm:text-base font-semibold text-[#F5BD47]">
              You contact, survey, quote and build
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3.5">
              {PIPELINE_STAGES.map((stage, idx) => {
                const Icon = stage.icon;
                const isActive = idx === activeStage;
                return (
                  <button
                    key={stage.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveStage(idx)}
                    className={`w-full text-left p-4 rounded-xl border transition-colors flex flex-col gap-3 cursor-pointer ${
                      isActive
                        ? "bg-white/15 border-white/30 text-white"
                        : "bg-white/5 border-white/10 text-slate-200 hover:bg-white/10"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 border ${
                          isActive
                            ? "bg-[#F5BD47] border-[#F5BD47] text-[#080438]"
                            : "bg-white/10 border-white/15 text-white"
                        }`}
                      >
                        <Icon className="w-4 h-4" strokeWidth={1.5} />
                      </div>
                      <span className="font-sans text-xs font-semibold uppercase tracking-wider text-slate-200">
                        {stage.tag}
                      </span>
                    </div>
                    <div className="space-y-1">
                      <p className="font-heading text-base font-bold text-white">
                        {stage.title}
                      </p>
                      <p className="text-sm text-slate-200 leading-relaxed">
                        {stage.summary}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Sample Lead Sheet Preview (full width on desktop, horizontal scroll on mobile) */}
          <div className="w-full bg-white text-[#080438] border border-[#E2E8F0] rounded-xl overflow-hidden">
            <div className="px-5 py-4 border-b border-[#E2E8F0] bg-[#F4F1EA] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="space-y-0.5">
                <p className="font-heading text-base font-bold text-[#080438]">
                  Sample Lead Sheet
                </p>
                <p className="font-sans text-xs sm:text-sm text-slate">
                  Paid ad enquiries only · Separate from referrals
                </p>
              </div>

              <span className="inline-block font-sans text-xs sm:text-sm font-medium bg-white border border-[#E2E8F0] text-[#080438] px-3.5 py-1 rounded-md self-start sm:self-auto">
                Example data only
              </span>
            </div>

            <div className="px-5 py-2 bg-[#F4F1EA]/60 border-b border-[#E2E8F0] font-sans text-xs font-medium text-[#080438] md:hidden">
              Scroll sideways to view all columns &rarr;
            </div>

            <div className="overflow-x-auto lg:overflow-x-visible">
              <table className="w-full min-w-[680px] lg:min-w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#E2E8F0] bg-canvas font-sans text-xs uppercase tracking-wider font-semibold text-[#080438]/75">
                    <th className="py-3 px-4">Postcode</th>
                    <th className="py-3 px-4">Project</th>
                    <th className="py-3 px-4">Budget</th>
                    <th className="py-3 px-4">Timeline</th>
                    <th className="py-3 px-4">Source</th>
                    <th className="py-3 px-4">Intent Score</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E8F0] font-sans text-sm">
                  {SHEET_ROWS.map((item) => (
                    <tr key={item.id} className="hover:bg-[#F4F1EA]/50 transition-colors">
                      <td className="py-3.5 px-4 font-semibold text-[#080438] whitespace-nowrap">
                        {item.postcode}
                      </td>
                      <td className="py-3.5 px-4 font-medium text-[#080438] whitespace-nowrap">
                        {item.project}
                      </td>
                      <td className="py-3.5 px-4 text-[#080438] whitespace-nowrap tabular-nums">
                        {item.budget}
                      </td>
                      <td className="py-3.5 px-4 text-slate whitespace-nowrap">
                        {item.timeline}
                      </td>
                      <td className="py-3.5 px-4 whitespace-nowrap">
                        <span className="inline-block font-sans text-xs px-2.5 py-0.5 rounded border bg-[#F4F1EA] border-[#E2E8F0] text-[#080438] font-medium">
                          {item.source}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 font-semibold text-[#080438] whitespace-nowrap tabular-nums">
                        {item.intentScore}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="px-5 py-3.5 bg-white border-t border-[#E2E8F0] flex flex-col sm:flex-row sm:items-center justify-between gap-2 font-sans text-xs sm:text-sm text-slate">
              <span>Active stage: {PIPELINE_STAGES[activeStage].tag}</span>
              <span className="font-medium text-[#080438]">Aim: up to 20 suitable leads a month</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
