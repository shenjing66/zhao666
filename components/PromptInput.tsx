"use client";

import { Textarea } from "@/components/ui/textarea";

const MAX_LENGTH = 2000;

interface PromptInputProps {
  value: string;
  onChange: (value: string) => void;
}

export default function PromptInput({ value, onChange }: PromptInputProps) {
  return (
    <div className="space-y-2">
      <Textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={'例如：「我想做一个高级感的香水广告，黑色背景，电影感，10秒左右，开头要非常抓人。」'}
        maxLength={MAX_LENGTH}
        className="min-h-[220px] resize-none rounded-xl bg-background py-3.5 text-[15px] leading-relaxed"
        aria-label="你的想法"
      />
      <div className="flex items-center justify-end text-xs text-muted-foreground">
        <span>
          {value.length} / {MAX_LENGTH}
        </span>
      </div>
    </div>
  );
}
