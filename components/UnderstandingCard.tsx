"use client";

import type { Understanding } from "@/types/prompt";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface UnderstandingCardProps {
  understanding: Understanding;
}

/** 展示 AI 对用户想法的理解 */
export default function UnderstandingCard({
  understanding,
}: UnderstandingCardProps) {
  const rows: { label: string; value: string }[] = [
    { label: "用途", value: understanding.purpose },
    { label: "主体", value: understanding.subject },
    { label: "场景", value: understanding.scene },
    { label: "风格", value: understanding.style },
  ];

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-base">
          <span className="h-2 w-2 rounded-full bg-brand-from" />
          AI 理解
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {rows.map((row) => (
          <div key={row.label} className="flex gap-3 text-sm">
            <span className="w-12 shrink-0 text-muted-foreground">
              {row.label}
            </span>
            <span className="min-w-0 flex-1 text-foreground">
              {row.value || "—"}
            </span>
          </div>
        ))}
        {understanding.key_requirements.length > 0 && (
          <div className="flex gap-3 text-sm">
            <span className="w-12 shrink-0 text-muted-foreground">
              核心要求
            </span>
            <div className="flex flex-1 flex-wrap gap-1.5">
              {understanding.key_requirements.map((req, i) => (
                <Badge key={i} variant="accent">
                  {req}
                </Badge>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
