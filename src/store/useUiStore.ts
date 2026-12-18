"use client";

import { useEffect } from "react";
import { create } from "zustand";

export interface DraftRequest {
  productId: string;
  quantity: number;
  portId: string;
  shippingMethod: "roro" | "container" | "box";
  name: string;
  company: string;
  email: string;
  phone: string;
  message: string;
}

interface UiState {
  bottomBarHidden: boolean;
  setBottomBarHidden: (hidden: boolean) => void;
  draftRequest: DraftRequest | null;
  setDraftRequest: (draft: DraftRequest | null) => void;
  lastQuoteId: string | null;
  setLastQuoteId: (id: string | null) => void;
  adminMenuOpen: boolean;
  setAdminMenuOpen: (open: boolean) => void;
}

export const useUiStore = create<UiState>((set) => ({
  bottomBarHidden: false,
  setBottomBarHidden: (hidden) => set({ bottomBarHidden: hidden }),
  draftRequest: null,
  setDraftRequest: (draft) => set({ draftRequest: draft }),
  lastQuoteId: null,
  setLastQuoteId: (id) => set({ lastQuoteId: id }),
  adminMenuOpen: false,
  setAdminMenuOpen: (open) => set({ adminMenuOpen: open }),
}));

/** Hide the mobile bottom tab bar for as long as the calling page is mounted. */
export function useHideBottomBar() {
  const setBottomBarHidden = useUiStore((s) => s.setBottomBarHidden);
  useEffect(() => {
    setBottomBarHidden(true);
    return () => setBottomBarHidden(false);
  }, [setBottomBarHidden]);
}
