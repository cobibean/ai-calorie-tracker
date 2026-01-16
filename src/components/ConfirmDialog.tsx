"use client";

import { useEffect, useRef } from "react";

interface ConfirmDialogProps {
  isOpen: boolean;
  title: string;
  message: string;
  confirmLabel: string;
  cancelLabel?: string;
  onConfirm: () => void;
  onCancel: () => void;
  variant?: "danger" | "default";
}

export default function ConfirmDialog({
  isOpen,
  title,
  message,
  confirmLabel,
  cancelLabel = "Cancel",
  onConfirm,
  onCancel,
  variant = "default",
}: ConfirmDialogProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const confirmButtonRef = useRef<HTMLButtonElement>(null);

  // Handle escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onCancel();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onCancel]);

  // Focus trap and initial focus
  useEffect(() => {
    if (isOpen && confirmButtonRef.current) {
      confirmButtonRef.current.focus();
    }
  }, [isOpen]);

  // Prevent body scroll when open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const handleOverlayClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onCancel();
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm
                 animate-in fade-in duration-200"
      onClick={handleOverlayClick}
      role="dialog"
      aria-modal="true"
      aria-labelledby="dialog-title"
      aria-describedby="dialog-message"
    >
      <div
        ref={dialogRef}
        className="w-full max-w-md bg-card border border-border rounded-2xl shadow-xl
                   animate-in zoom-in-95 slide-in-from-bottom-4 duration-200"
      >
        <div className="p-6">
          <h2 id="dialog-title" className="text-xl font-semibold text-foreground">
            {title}
          </h2>
          <p id="dialog-message" className="mt-2 text-muted">
            {message}
          </p>
        </div>

        <div className="flex gap-3 p-4 border-t border-border bg-muted-light/50 rounded-b-2xl">
          <button
            onClick={onCancel}
            className="flex-1 px-4 py-3 border border-border text-foreground font-medium rounded-xl
                       hover:bg-muted-light active:scale-[0.98]
                       transition-all duration-200"
          >
            {cancelLabel}
          </button>
          <button
            ref={confirmButtonRef}
            onClick={onConfirm}
            className={`flex-1 px-4 py-3 font-semibold rounded-xl
                       active:scale-[0.98] transition-all duration-200
                       ${
                         variant === "danger"
                           ? "bg-danger text-white hover:bg-danger/90"
                           : "bg-primary text-white hover:bg-primary-hover"
                       }`}
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
