"use client";

import React, { createContext, useContext, useState, useCallback } from "react";

interface LeadModalContextValue {
  isOpen: boolean;
  presetPostcode: string;
  openLeadModal: (postcode?: string) => void;
  closeLeadModal: () => void;
}

const LeadModalContext = createContext<LeadModalContextValue | undefined>(undefined);

export function LeadModalProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [presetPostcode, setPresetPostcode] = useState("");

  const openLeadModal = useCallback((postcode?: string) => {
    setPresetPostcode(typeof postcode === "string" ? postcode : "");
    setIsOpen(true);
  }, []);

  const closeLeadModal = useCallback(() => {
    setIsOpen(false);
  }, []);

  return (
    <LeadModalContext.Provider
      value={{ isOpen, presetPostcode, openLeadModal, closeLeadModal }}
    >
      {children}
    </LeadModalContext.Provider>
  );
}

export function useLeadModal() {
  const context = useContext(LeadModalContext);
  if (!context) {
    throw new Error("useLeadModal must be used within a LeadModalProvider");
  }
  return context;
}
