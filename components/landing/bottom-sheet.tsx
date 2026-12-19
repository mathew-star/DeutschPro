"use client";

import { X } from "lucide-react";
import { SheetClose, SheetContent, SheetDescription, SheetTitle } from "@/components/ui/sheet";

/** The phone bottom sheet used by the tab bar and the install guide. Wrap it in a <Sheet>. */
export function BottomSheet({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <SheetContent side="bottom" showCloseButton={false} className="lp lp-bottom-sheet gap-0 border-0 p-0">
      <div className="lp-sheet">
        <div className="lp-sheet__grip" aria-hidden />
        <div className="lp-sheet__head">
          <SheetTitle className="lp-bottom-sheet__title">{title}</SheetTitle>
          <SheetDescription className="sr-only">{description}</SheetDescription>
          <SheetClose className="lp-sheet__close" aria-label="Close">
            <X size={18} aria-hidden />
          </SheetClose>
        </div>
        <div className="lp-sheet__body">{children}</div>
      </div>
    </SheetContent>
  );
}
