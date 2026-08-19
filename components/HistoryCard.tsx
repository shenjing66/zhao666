"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Check, ChevronDown, Copy, Trash2 } from "lucide-react";
import type { PromptHistory } from "@/types/prompt";
import { MODEL_LABELS, TYPE_LABELS } from "@/lib/constants";
import { createBrowserSupabase } from "@/lib/supabase";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface HistoryCardProps {
  item: PromptHistory;
}

export default function HistoryCard({ item }: HistoryCardProps) {
  const router = useRouter();
  const [expanded, setExpanded] = useState(false);
  const [copied, setCopied] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const title =
    item.original_text.length > 60
      ? item.original_text.slice(0, 60) + "…"
      : item.original_text;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(item.optimized_prompt);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = item.optimized_prompt;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDelete = async () => {
    if (!confirm("确定删除这条记录吗？此操作不可恢复。")) return;
    setDeleting(true);
    const supabase = createBrowserSupabase();
    if (supabase) {
      await supabase.from("prompts").delete().eq("id", item.id);
    }
    setDeleting(false);
    router.refresh();
  };

  return (
    <div className="rounded-xl border border-border bg-card shadow-sm transition-shadow hover:shadow">
      {/* 摘要区 */}
      <div className="flex items-center justify-between gap-3 p-4">
        <button
          className="min-w-0 flex-1 text-left"
          onClick={() => setExpanded((v) => !v)}
        >
          <p className="truncate text-sm font-medium text-foreground">
            {title}
          </p>
          <div className="mt-1.5 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
            <Badge variant="secondary">{TYPE_LABELS[item.target_type]}</Badge>
            <Badge variant="outline">
              {MODEL_LABELS[item.target_model] ?? item.target_model}
            </Badge>
            <span>
              {new Date(item.created_at).toLocaleString("zh-CN", {
                year: "numeric",
                month: "2-digit",
                day: "2-digit",
                hour: "2-digit",
                minute: "2-digit",
              })}
            </span>
          </div>
        </button>
        <div className="flex shrink-0 items-center gap-1">
          <Button variant="ghost" size="icon" onClick={handleCopy} title="复制">
            {copied ? (
              <Check className="h-4 w-4 text-emerald-500" />
            ) : (
              <Copy className="h-4 w-4" />
            )}
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={handleDelete}
            disabled={deleting}
            title="删除"
            className="text-muted-foreground hover:text-destructive"
          >
            <Trash2 className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setExpanded((v) => !v)}
            title="展开"
          >
            <ChevronDown
              className={cn(
                "h-4 w-4 transition-transform",
                expanded && "rotate-180"
              )}
            />
          </Button>
        </div>
      </div>

      {/* 详情区 */}
      {expanded && (
        <div className="space-y-4 border-t border-border/60 p-4">
          <div>
            <p className="mb-1.5 text-xs font-medium text-muted-foreground">
              原始想法
            </p>
            <p className="rounded-lg bg-secondary/40 p-3 text-sm leading-relaxed">
              {item.original_text}
            </p>
          </div>
          <div>
            <p className="mb-1.5 text-xs font-medium text-muted-foreground">
              优化后的 Prompt
            </p>
            <p className="whitespace-pre-wrap rounded-lg bg-secondary/40 p-3 text-sm leading-relaxed">
              {item.optimized_prompt}
            </p>
          </div>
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
      )}
    </div>
  );
}
