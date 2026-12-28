"use client";

import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

export function Accordion({ children, className }: { children: React.ReactNode; type?: string; collapsible?: boolean; className?: string }) {
  return <div className={className}>{children}</div>;
}

export function AccordionItem({ children, value }: { children: React.ReactNode; value?: string }) {
  return <details data-value={value} className="group">{children}</details>;
}

export function AccordionTrigger({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <summary className={cn("flex w-full cursor-pointer list-none items-center justify-between gap-4 py-6 text-right text-lg font-semibold text-[#142b3a] transition hover:text-[#356c8c]", className)}>
      {children}
      <ChevronDown className="h-5 w-5 shrink-0 text-[#5d91ae] transition-transform duration-300 group-open:rotate-180" />
    </summary>
  );
}

export function AccordionContent({ className, children }: { className?: string; children: React.ReactNode }) {
  return <div className={cn("pb-6 leading-8 text-black/65", className)}>{children}</div>;
}
