import React from "react";

export function FounderProfile() {
  return (
    <section className="bg-[#F4F1EA] text-[#080438] border-b border-[#E2E8F0] py-14 sm:py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start">
          {/* Left Column: Heading */}
          <div className="lg:col-span-4 space-y-4 text-left">
            <h2 className="font-heading text-2xl sm:text-3xl font-bold tracking-heading leading-tight text-[#080438]">
              Why Work With Us
            </h2>

            <span
              className="block h-0.5 w-12 bg-[#E8B504]"
              aria-hidden="true"
            />
          </div>

          {/* Right Column: Lead-in Sentence, Body & Highlighted Goal */}
          <div className="lg:col-span-8 text-left space-y-4 max-w-[65ch]">
            <p className="font-sans text-lg sm:text-xl font-semibold leading-snug text-[#080438]">
              You finish a long day on site, then drive out to quote a job,
              only to find the homeowner&apos;s budget is far too low.
            </p>

            <p className="font-sans text-base sm:text-lg leading-relaxed text-[#303632]">
              We help by running Meta ads for your firm, asking homeowners about
              their project and budget upfront, and rating each lead against the
              jobs you want. Your leads are never shared with other builders and
              are organised in one Google Sheet.
            </p>

            <div className="pt-4 border-t border-[#080438]/15">
              <p className="pl-3.5 border-l-2 border-[#E8B504] font-sans text-base sm:text-lg font-medium leading-relaxed text-[#080438]">
                <span className="font-bold">The goal:</span> less time on
                poor-fit enquiries, and more time quoting and building the work
                that suits your business.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
