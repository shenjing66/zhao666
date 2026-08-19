"use client";

import type { TargetType } from "@/types/prompt";
import { TYPE_OPTIONS } from "@/lib/constants";
import { cn } from "@/lib/utils";

interface TypeSelectorProps {
  value: TargetType;
  onChange: (value: TargetType) => void;
}

export default function TypeSelector({ value, onChange }: TypeSelectorProps) {
  return (
    <div className="inline-flex w-full rounded-xl border border-border bg-secondary/50 p-1 sm:w-auto">
      {TYPE_OPTIONS.map((option) => (
        <button
          key={option.value}
          type="button"
          onClick={() => onChange(option.value)}
          className={cn(
            "flex-1 rounded-lg px-5 py-2 text-sm font-medium transition-colors sm:flex-none",
            value === option.value
              ? "bg-white text-foreground shadow-sm"
              : "text-muted-foreground hover:text-foreground"
          )}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
