"use client";

import React, { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

interface FaqItem {
  question: string;
  answer: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    question: "How do you filter out time-wasters and low budgets?",
    answer:
      "Homeowners complete a form about ownership, project type, budget and start date. We compare their answers with your requirements, score each lead and send it to you. Confirm the details when you contact them, ideally within 3 to 5 hours.",
  },
  {
    question: "Why aim for up to 20 leads instead of 100?",
    answer:
      "We focus on quality and your team's capacity, so you spend less time chasing unsuitable enquiries. Lead numbers can vary and aren't guaranteed.",
  },
  {
    question: "Will my leads be shared with other builders?",
    answer:
      "No. Leads from your ads are sent only to you. We also work with just one firm per trade in each agreed area, although homeowners may still seek other quotes.",
  },
  {
    question: "What if I don't win any jobs?",
    answer:
      "If our leads bring no paying jobs in 3 months, we refund 80% of our service fee. For 1 or 2 jobs, we refund 50%. Conditions apply, and ad spend isn't refunded.",
  },
  {
    question: "How quickly can my ads go live?",
    answer:
      "We aim to launch within 5 working days of receiving your files and account access. Late approval or Meta's ad review may cause delays.",
  },
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="bg-[#F4F1EA] text-[#080438] border-t border-[#E2E8F0] py-20 sm:py-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="space-y-3">
          <p className="font-sans text-sm uppercase tracking-[0.08em] text-[#080438]/75 font-semibold">
            FAQ
          </p>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[#080438] tracking-heading">
            Questions You May Have
          </h2>
        </div>

        <div className="space-y-3">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.question}
                className="bg-[#FFFFFF] border border-[#E2E8F0] rounded-xl overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left hover:bg-[#F4F1EA]/50 transition-colors cursor-pointer"
                >
                  <span className="font-heading text-base font-bold text-[#080438]">
                    {item.question}
                  </span>
                  {isOpen ? (
                    <ChevronUp className="w-4 h-4 text-[#080438] flex-shrink-0" strokeWidth={1.5} />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-[#080438] flex-shrink-0" strokeWidth={1.5} />
                  )}
                </button>

                {isOpen && (
                  <div className="px-6 pb-5 text-sm sm:text-base text-[#303632] leading-relaxed border-t border-[#E2E8F0] pt-4">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
