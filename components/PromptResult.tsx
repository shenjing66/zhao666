"use client";

import { useState } from "react";
import { Check, Copy, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface PromptResultProps {
  prompt: string;
  onReOptimize: () => void;
  reOptimizing: boolean;
}

export default function PromptResult({
  prompt,
  onReOptimize,
  reOptimizing,
}: PromptResultProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(prompt);
    } catch {
      // 降级：用 execCommand 复制
      const textarea = document.createElement("textarea");
      textarea.value = prompt;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Card className="border-primary/30">
      <CardHeader className="flex flex-row items-center justify-between pb-3">
        <CardTitle className="text-base">优化后的 Prompt</CardTitle>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={onReOptimize}
            disabled={reOptimizing}
          >
            <RefreshCw
              className={reOptimizing ? "h-3.5 w-3.5 animate-spin" : "h-3.5 w-3.5"}
            />
            重新优化
          </Button>
          <Button size="sm" onClick={handleCopy}>
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5" />
                已复制 ✓
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                复制
              </>
            )}
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <p className="whitespace-pre-wrap rounded-lg bg-secondary/40 p-4 text-sm leading-relaxed text-foreground">
          {prompt}
        </p>
      </CardContent>
    </Card>
  );
}
