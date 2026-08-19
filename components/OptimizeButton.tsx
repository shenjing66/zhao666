"use client";

import { Loader2, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

interface OptimizeButtonProps {
  disabled: boolean;
  loading: boolean;
  loadingText: string;
  onClick: () => void;
}

export default function OptimizeButton({
  disabled,
  loading,
  loadingText,
  onClick,
}: OptimizeButtonProps) {
  return (
    <Button
      variant="brand"
      size="lg"
      className="w-full text-base"
      disabled={disabled || loading}
      onClick={onClick}
    >
      {loading ? (
        <>
          <Loader2 className="h-4 w-4 animate-spin" />
          {loadingText}
        </>
      ) : (
        <>
          <Sparkles className="h-4 w-4" />
          优化 Prompt
        </>
      )}
    </Button>
  );
}
