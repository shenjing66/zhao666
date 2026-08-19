"use client";

import type { PromptHistory } from "@/types/prompt";
import HistoryCard from "@/components/HistoryCard";

interface HistoryListProps {
  items: PromptHistory[];
}

export default function HistoryList({ items }: HistoryListProps) {
  if (items.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-border bg-card/50 px-6 py-12 text-center text-sm text-muted-foreground">
        还没有历史记录。去首页生成第一条 Prompt 吧。
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {items.map((item) => (
        <HistoryCard key={item.id} item={item} />
      ))}
    </div>
  );
}
