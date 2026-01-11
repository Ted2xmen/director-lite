"use client";

import { useState, ReactNode } from "react";

interface ConfirmActionProps {
  onConfirm: () => void;
  children: ReactNode;
  confirmLabel?: string;
  cancelLabel?: string;
}

export function ConfirmAction({
  onConfirm,
  children,
  confirmLabel = "Yes",
  cancelLabel = "No",
}: ConfirmActionProps) {
  const [showConfirm, setShowConfirm] = useState(false);

  if (showConfirm) {
    return (
      <div className="flex items-center gap-1">
        <button
          onClick={() => {
            onConfirm();
            setShowConfirm(false);
          }}
          className="text-xs uppercase tracking-wide text-primary hover:underline font-medium px-1"
        >
          {confirmLabel}
        </button>
        <button
          onClick={() => setShowConfirm(false)}
          className="text-xs uppercase tracking-wide text-foreground/50 hover:text-foreground px-1"
        >
          {cancelLabel}
        </button>
      </div>
    );
  }

  return (
    <div onClick={() => setShowConfirm(true)} className="cursor-pointer">
      {children}
    </div>
  );
}
