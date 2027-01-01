"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { X, CheckCircle2, ArrowRight, AlertCircle, Loader2 } from "lucide-react";
import {
  leadCaptureSchema,
  type LeadCaptureInput,
  type LeadApiResponse,
  type PostcodeAvailability,
  TRADE_OPTIONS,
  CAPACITY_OPTIONS,
} from "@/lib/schema";
import { useLeadModal } from "@/components/LeadModalContext";

const FIELD_BASE_CLASS =
  "w-full h-11 px-3.5 py-2.5 bg-white/5 border rounded-md font-sans text-sm text-[#F5F2EA] placeholder:text-[#F5F2EA]/65 focus:border-[#E8B504] focus:ring-1 focus:ring-[#E8B504] focus:outline-none transition-colors";

export function LeadCaptureModal() {
  const { isOpen, presetPostcode, closeLeadModal } = useLeadModal();
  const [submittedData, setSubmittedData] = useState<LeadCaptureInput | null>(null);
  const [seatResult, setSeatResult] = useState<PostcodeAvailability | null>(null);
  const [isSaved, setIsSaved] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const modalCardRef = useRef<HTMLDivElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<LeadCaptureInput>({
    resolver: zodResolver(leadCaptureSchema),
    defaultValues: {
      fullName: "",
      companyName: "",
      primaryTrade: "",
      targetPostcode: "",
      monthlyCapacity: "",
      ukPhone: "",
      workEmail: "",
    },
  });

  useEffect(() => {
    if (isOpen && presetPostcode) {
      setValue("targetPostcode", presetPostcode);
    }
  }, [isOpen, presetPostcode, setValue]);

  const handleClose = useCallback(() => {
    setSubmittedData(null);
    setSeatResult(null);
    setIsSaved(false);
    setSubmitError(null);
    reset();
    closeLeadModal();
  }, [closeLeadModal, reset]);

  const modalActive = isOpen || Boolean(seatResult);

  useEffect(() => {
    if (!modalActive) return;

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusTimer = window.setTimeout(() => {
      const card = modalCardRef.current;
      if (!card) return;
      const firstFocusable = card.querySelector<HTMLElement>(
        'input:not([disabled]), select:not([disabled]), button:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );
      firstFocusable?.focus();
    }, 10);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        handleClose();
        return;
      }

      if (e.key === "Tab" && modalCardRef.current) {
        const focusables = Array.from(
          modalCardRef.current.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      previousFocusRef.current?.focus?.();
    };
  }, [modalActive, handleClose]);

  const onSubmit = async (data: LeadCaptureInput) => {
    setSubmitError(null);
    try {
      const response = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const result = (await response.json().catch(() => ({}))) as Partial<LeadApiResponse>;

      if (!response.ok || result.success === false) {
        setSubmitError(
          result.error ||
            result.message ||
            "Unable to submit your details right now. Please try again or email saqibsaeed109895@gmail.com."
        );
        return;
      }

      setIsSaved(Boolean(result.saved));
      if (result.availability) {
        setSeatResult(result.availability);
      }
      setSubmittedData(data);
    } catch {
      setSubmitError(
        "Network error while sending your postcode check. Please check your connection and try again."
      );
    }
  };

  if (!modalActive) return null;

  if (seatResult) {
    const isTakenConfirmed = seatResult.available === false && isSaved;
    const displayPostcode =
      seatResult.postcode || submittedData?.targetPostcode.toUpperCase() || "your area";
    const displayTrade = submittedData?.primaryTrade || "your trade";

    return (
      <div
        className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/70 p-3 sm:p-4 overflow-y-auto"
        role="dialog"
        aria-modal="true"
        aria-labelledby="seat-result-title"
        onClick={(e) => {
          if (e.target === e.currentTarget) handleClose();
        }}
      >
        <div
          ref={modalCardRef}
          className="w-full max-w-md max-h-[90vh] overflow-y-auto overscroll-contain rounded-2xl border border-white/15 text-[#F5F2EA] p-6 sm:p-7 space-y-5 my-auto"
          style={{
            background:
              "linear-gradient(to bottom left, #442140 0%, #080438 20%, #080438 100%)",
          }}
        >
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-start gap-3">
              {isTakenConfirmed ? (
                <AlertCircle
                  className="w-6 h-6 text-[#A14F35] flex-shrink-0 mt-0.5"
                  strokeWidth={1.75}
                />
              ) : (
                <CheckCircle2
                  className="w-6 h-6 text-emerald-400 flex-shrink-0 mt-0.5"
                  strokeWidth={1.75}
                />
              )}

              <div className="space-y-2">
                <h2
                  id="seat-result-title"
                  className="font-heading text-lg font-bold text-[#F5F2EA] tracking-heading"
                >
                  {isTakenConfirmed
                    ? "This area is currently taken"
                    : "Thank you, we've received your details"}
                </h2>
                <p className="font-sans text-sm text-[#F5F2EA]/85 leading-relaxed">
                  {isTakenConfirmed
                    ? `We already work with a firm in your trade in ${displayPostcode}. We've added you to our waiting list and will contact you if it becomes available.`
                    : `We'll check availability for ${displayTrade} in ${displayPostcode} and contact you.`}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={handleClose}
              className="p-2 rounded-md border border-white/15 text-[#F5F2EA]/80 hover:text-[#F5F2EA] hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-[#E8B504] transition-colors cursor-pointer flex-shrink-0"
              aria-label="Close availability popup"
            >
              <X className="w-4 h-4" strokeWidth={1.5} />
            </button>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-white/15">
            <p className="text-xs text-[#F5F2EA]/80">
              Questions?{" "}
              <a
                href="mailto:saqibsaeed109895@gmail.com"
                className="text-[#E8B504] underline focus:outline-none focus:ring-2 focus:ring-[#E8B504] rounded"
              >
                saqibsaeed109895@gmail.com
              </a>
            </p>
            <button
              type="button"
              onClick={handleClose}
              className="px-6 py-2.5 bg-[#E8B504] hover:bg-[#E8B504]/90 text-[#02002A] text-sm font-bold rounded-md focus:outline-none focus:ring-2 focus:ring-[#F5F2EA] transition-colors cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-navy/60 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="lead-modal-title"
      aria-describedby="lead-modal-desc"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
    >
      <div
        ref={modalCardRef}
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto overscroll-contain border border-white/15 text-[#F5F2EA] rounded-2xl my-auto"
        style={{
          background:
            "linear-gradient(to bottom left, #442140 0%, #080438 22%, #080438 100%)",
        }}
      >
        {/* Top Header */}
        <div className="flex items-start justify-between gap-4 px-5 py-4 sm:px-6 sm:py-5 bg-transparent border-b border-white/10">
          <div>
            <p className="font-sans text-xs font-semibold text-[#E8B504] mb-1">
              Check Your Area
            </p>
            <h2
              id="lead-modal-title"
              className="font-heading text-xl sm:text-2xl font-bold text-[#F5F2EA] tracking-heading"
            >
              Is Your Area Available?
            </h2>
          </div>

          <button
            type="button"
            onClick={handleClose}
            className="p-2 border border-white/15 text-[#F5F2EA]/80 hover:text-[#F5F2EA] hover:bg-white/10 rounded-md focus:outline-none focus:ring-2 focus:ring-[#E8B504] transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-4 h-4" strokeWidth={1.5} />
          </button>
        </div>

        <div className="p-5 sm:p-8">
          {submittedData ? (
            <div className="py-2 space-y-5">
              <div className="flex items-start gap-3">
                <CheckCircle2
                  className="w-6 h-6 text-emerald-400 flex-shrink-0 mt-0.5"
                  strokeWidth={1.75}
                />
                <div className="space-y-2">
                  <h3 className="font-heading text-lg font-bold text-[#F5F2EA] tracking-heading">
                    Thank you, we&apos;ve received your details
                  </h3>
                  <p className="font-sans text-sm text-[#F5F2EA]/85 leading-relaxed">
                    We&apos;ll check availability for {submittedData.primaryTrade} in{" "}
                    {submittedData.targetPostcode.trim().replace(/\s+/g, " ").toUpperCase()} and contact you.
                  </p>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-white/15">
                <p className="text-xs text-[#F5F2EA]/80">
                  Questions?{" "}
                  <a
                    href="mailto:saqibsaeed109895@gmail.com"
                    className="text-[#E8B504] underline focus:outline-none focus:ring-2 focus:ring-[#E8B504] rounded"
                  >
                    saqibsaeed109895@gmail.com
                  </a>
                </p>
                <button
                  type="button"
                  onClick={handleClose}
                  className="px-6 py-2.5 bg-[#E8B504] hover:bg-[#E8B504]/90 text-[#02002A] text-sm font-bold rounded-md focus:outline-none focus:ring-2 focus:ring-[#F5F2EA] transition-colors cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
              <p
                id="lead-modal-desc"
                className="font-sans text-sm text-[#F5F2EA]/85 leading-relaxed"
              >
                We work with one bathroom firm and one loft conversion firm in each agreed area. Complete this short form to check whether yours is available.
              </p>

              {submitError && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 p-3.5 border border-[#A14F35] bg-[#A14F35]/20 text-[#F5F2EA] text-sm rounded-md"
                >
                  <AlertCircle className="w-4 h-4 text-[#E8B504] flex-shrink-0 mt-0.5" strokeWidth={1.5} />
                  <span>{submitError}</span>
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Full name */}
                <div className="space-y-1.5">
                  <label
                    htmlFor="fullName"
                    className="block font-sans text-sm font-medium text-[#F5F2EA]"
                  >
                    Full name
                  </label>
                  <input
                    id="fullName"
                    type="text"
                    autoComplete="name"
                    placeholder="e.g. James Whitfield"
                    aria-invalid={Boolean(errors.fullName)}
                    aria-describedby={errors.fullName ? "fullName-error" : undefined}
                    {...register("fullName")}
                    className={`${FIELD_BASE_CLASS} ${
                      errors.fullName ? "border-[#F5BD47]" : "border-white/20"
                    }`}
                  />
                  {errors.fullName && (
                    <p id="fullName-error" role="alert" className="text-xs text-[#F5BD47]">
                      {errors.fullName.message}
                    </p>
                  )}
                </div>

                {/* Company name */}
                <div className="space-y-1.5">
                  <label
                    htmlFor="companyName"
                    className="block font-sans text-sm font-medium text-[#F5F2EA]"
                  >
                    Company name
                  </label>
                  <input
                    id="companyName"
                    type="text"
                    autoComplete="organization"
                    placeholder="e.g. Whitfield Wetrooms Ltd"
                    aria-invalid={Boolean(errors.companyName)}
                    aria-describedby={errors.companyName ? "companyName-error" : undefined}
                    {...register("companyName")}
                    className={`${FIELD_BASE_CLASS} ${
                      errors.companyName ? "border-[#F5BD47]" : "border-white/20"
                    }`}
                  />
                  {errors.companyName && (
                    <p id="companyName-error" role="alert" className="text-xs text-[#F5BD47]">
                      {errors.companyName.message}
                    </p>
                  )}
                </div>

                {/* Your trade */}
                <div className="space-y-1.5">
                  <label
                    htmlFor="primaryTrade"
                    className="block font-sans text-sm font-medium text-[#F5F2EA]"
                  >
                    Your trade
                  </label>
                  <select
                    id="primaryTrade"
                    aria-invalid={Boolean(errors.primaryTrade)}
                    aria-describedby={errors.primaryTrade ? "primaryTrade-error" : undefined}
                    {...register("primaryTrade")}
                    className={`${FIELD_BASE_CLASS} ${
                      errors.primaryTrade ? "border-[#F5BD47]" : "border-white/20"
                    }`}
                  >
                    <option value="" className="bg-[#080438] text-[#F5F2EA]/75">
                      Select your trade
                    </option>
                    {TRADE_OPTIONS.map((trade) => (
                      <option key={trade} value={trade} className="bg-[#080438] text-[#F5F2EA]">
                        {trade}
                      </option>
                    ))}
                  </select>
                  {errors.primaryTrade && (
                    <p id="primaryTrade-error" role="alert" className="text-xs text-[#F5BD47]">
                      {errors.primaryTrade.message}
                    </p>
                  )}
                </div>

                {/* Main postcode you want to cover */}
                <div className="space-y-1.5">
                  <label
                    htmlFor="targetPostcode"
                    className="block font-sans text-sm font-medium text-[#F5F2EA]"
                  >
                    Main postcode you want to cover
                  </label>
                  <input
                    id="targetPostcode"
                    type="text"
                    autoComplete="postal-code"
                    placeholder="e.g. SW19, M20 or BS8"
                    aria-invalid={Boolean(errors.targetPostcode)}
                    aria-describedby={errors.targetPostcode ? "targetPostcode-error" : undefined}
                    {...register("targetPostcode")}
                    className={`${FIELD_BASE_CLASS} placeholder:normal-case uppercase ${
                      errors.targetPostcode ? "border-[#F5BD47]" : "border-white/20"
                    }`}
                  />
                  {errors.targetPostcode && (
                    <p id="targetPostcode-error" role="alert" className="text-xs text-[#F5BD47]">
                      {errors.targetPostcode.message}
                    </p>
                  )}
                </div>

                {/* How many projects can you take on each month? */}
                <div className="space-y-1.5 md:col-span-2">
                  <label
                    htmlFor="monthlyCapacity"
                    className="block font-sans text-sm font-medium text-[#F5F2EA]"
                  >
                    How many projects can you take on each month?
                  </label>
                  <select
                    id="monthlyCapacity"
                    aria-invalid={Boolean(errors.monthlyCapacity)}
                    aria-describedby={errors.monthlyCapacity ? "monthlyCapacity-error" : undefined}
                    {...register("monthlyCapacity")}
                    className={`${FIELD_BASE_CLASS} ${
                      errors.monthlyCapacity ? "border-[#F5BD47]" : "border-white/20"
                    }`}
                  >
                    <option value="" className="bg-[#080438] text-[#F5F2EA]/75">
                      Select capacity
                    </option>
                    {CAPACITY_OPTIONS.map((capacity) => (
                      <option
                        key={capacity}
                        value={capacity}
                        className="bg-[#080438] text-[#F5F2EA]"
                      >
                        {capacity}
                      </option>
                    ))}
                  </select>
                  {errors.monthlyCapacity && (
                    <p id="monthlyCapacity-error" role="alert" className="text-xs text-[#F5BD47]">
                      {errors.monthlyCapacity.message}
                    </p>
                  )}
                </div>

                {/* UK phone number */}
                <div className="space-y-1.5">
                  <label
                    htmlFor="ukPhone"
                    className="block font-sans text-sm font-medium text-[#F5F2EA]"
                  >
                    UK phone number
                  </label>
                  <input
                    id="ukPhone"
                    type="tel"
                    autoComplete="tel"
                    placeholder="e.g. 07700 900123"
                    aria-invalid={Boolean(errors.ukPhone)}
                    aria-describedby={errors.ukPhone ? "ukPhone-error" : undefined}
                    {...register("ukPhone")}
                    className={`${FIELD_BASE_CLASS} ${
                      errors.ukPhone ? "border-[#F5BD47]" : "border-white/20"
                    }`}
                  />
                  {errors.ukPhone && (
                    <p id="ukPhone-error" role="alert" className="text-xs text-[#F5BD47]">
                      {errors.ukPhone.message}
                    </p>
                  )}
                </div>

                {/* Email address */}
                <div className="space-y-1.5">
                  <label
                    htmlFor="workEmail"
                    className="block font-sans text-sm font-medium text-[#F5F2EA]"
                  >
                    Email address
                  </label>
                  <input
                    id="workEmail"
                    type="email"
                    autoComplete="email"
                    placeholder="e.g. james@whitfieldwetrooms.co.uk"
                    aria-invalid={Boolean(errors.workEmail)}
                    aria-describedby={errors.workEmail ? "workEmail-error" : undefined}
                    {...register("workEmail")}
                    className={`${FIELD_BASE_CLASS} ${
                      errors.workEmail ? "border-[#F5BD47]" : "border-white/20"
                    }`}
                  />
                  {errors.workEmail && (
                    <p id="workEmail-error" role="alert" className="text-xs text-[#F5BD47]">
                      {errors.workEmail.message}
                    </p>
                  )}
                </div>
              </div>

              <div className="pt-4 border-t border-white/15">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex w-full items-center justify-center rounded-md bg-[#F5BD47] px-6 py-3.5 text-sm font-bold text-[#080438] border-b-4 border-[#B8861B] border-t border-[#FCE09B] transition-all duration-150 ease-out hover:bg-[#F7C966] hover:-translate-y-0.5 active:translate-y-0.5 active:border-b-2 focus:outline-none focus:ring-2 focus:ring-[#F5F2EA] cursor-pointer gap-2 disabled:opacity-60 disabled:cursor-not-allowed disabled:translate-y-0"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" strokeWidth={1.75} />
                      <span>Checking Availability...</span>
                    </>
                  ) : (
                    <>
                      <span>Check Postcode Availability</span>
                      <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
                    </>
                  )}
                </button>

                <p className="mt-3 text-center font-sans text-xs sm:text-sm text-[#F5F2EA]/85 leading-relaxed">
                  We&apos;ll review your details and contact you about availability. See our{" "}
                  <Link
                    href="/privacy-policy"
                    onClick={handleClose}
                    className="text-[#E8B504] underline hover:text-[#F5F2EA] focus:outline-none focus:ring-2 focus:ring-[#E8B504] rounded"
                  >
                    Privacy Policy
                  </Link>
                  .
                </p>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
