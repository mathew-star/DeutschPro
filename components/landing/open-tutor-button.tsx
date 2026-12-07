"use client";

import type { ReactNode } from "react";
import { openTutor } from "@/components/public/tutor-events";

export function OpenTutorButton({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <button type="button" className={className} onClick={openTutor}>
      {children}
    </button>
  );
}
