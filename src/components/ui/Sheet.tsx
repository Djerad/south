"use client";

import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "motion/react";
import { IconClose } from "@/components/icons/Icons";

interface SheetProps {
  open: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  /** desktop: dropdown panel anchored top-right vs centered dialog */
  desktopVariant?: "panel" | "dialog";
  footer?: React.ReactNode;
}

/**
 * Mobile: full page sheet sliding up from the bottom.
 * Desktop: a 360px dropdown panel, or a centred dialog.
 * Traps focus and closes on Escape, per the quality bar in CLAUDE.md.
 */
export function Sheet({ open, onClose, title, children, desktopVariant = "panel", footer }: SheetProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "Tab" && ref.current) {
        const focusable = ref.current.querySelectorAll<HTMLElement>(
          'button, a[href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    ref.current?.querySelector<HTMLElement>("button, input, a[href]")?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  if (typeof document === "undefined") return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50">
          <motion.div
            className="absolute inset-0 bg-ink/40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            onClick={onClose}
          />
          <motion.div
            ref={ref}
            role="dialog"
            aria-modal="true"
            aria-label={title}
            initial={
              desktopVariant === "panel"
                ? { y: 24, opacity: 0 }
                : { y: 16, opacity: 0, scale: 0.98 }
            }
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={desktopVariant === "panel" ? { y: 24, opacity: 0 } : { y: 16, opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className={
              desktopVariant === "panel"
                ? "absolute inset-x-0 bottom-0 bg-white flex flex-col max-h-[90dvh] lg:inset-x-auto lg:bottom-auto lg:top-16 lg:right-6 lg:w-[360px] lg:max-h-[80dvh] lg:border-0 lg:shadow-float"
                : "absolute inset-x-0 bottom-0 bg-white flex flex-col max-h-[90dvh] lg:inset-0 lg:m-auto lg:w-[480px] lg:h-fit lg:max-h-[85dvh] lg:border-0 lg:shadow-float"
            }
          >
            <div className="flex items-center justify-between px-4 lg:px-6 h-14 border-b border-line shrink-0">
              <h2 className="text-lg font-bold text-ink">{title}</h2>
              <button onClick={onClose} aria-label="Close" className="p-1">
                <IconClose className="w-5 h-5" />
              </button>
            </div>
            <div className="overflow-y-auto px-4 lg:px-6 py-4 flex-1">{children}</div>
            {footer && <div className="border-t border-line px-4 lg:px-6 py-4 shrink-0">{footer}</div>}
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body
  );
}
