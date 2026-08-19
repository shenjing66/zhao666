"use client";

import type { TargetModel, TargetType } from "@/types/prompt";
import { MODEL_OPTIONS } from "@/lib/constants";
import { cn } from "@/lib/utils";

interface ModelSelectorProps {
  targetType: TargetType;
  value: TargetModel;
  onChange: (value: TargetModel) => void;
}

export default function ModelSelector({
  targetType,
  value,
  onChange,
}: ModelSelectorProps) {
  const models = MODEL_OPTIONS[targetType];

  return (
    <div className="flex flex-wrap gap-2">
      {models.map((model) => (
        <button
          key={model.value}
          type="button"
          onClick={() => onChange(model.value)}
          className={cn(
            "rounded-full border px-4 py-1.5 text-sm transition-colors",
            value === model.value
              ? "border-primary bg-primary text-primary-foreground shadow-sm"
              : "border-border bg-card text-muted-foreground hover:border-primary/50 hover:text-foreground"
          )}
        >
          {model.label}
        </button>
      ))}
    </div>
  );
}
