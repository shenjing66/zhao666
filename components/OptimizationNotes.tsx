"use client";

import { CheckCircle2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface OptimizationNotesProps {
  notes: string[];
}

export default function OptimizationNotes({ notes }: OptimizationNotesProps) {
  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-base">AI 做了什么？</CardTitle>
      </CardHeader>
      <CardContent className="space-y-2.5">
        {notes.map((note, i) => (
          <div key={i} className="flex items-start gap-2.5 text-sm">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
            <span className="text-foreground/80">{note}</span>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
