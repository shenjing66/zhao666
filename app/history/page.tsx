import Link from "next/link";
import { History, Settings2 } from "lucide-react";
import type { PromptHistory } from "@/types/prompt";
import { createServerSupabase } from "@/lib/supabase-server";
import { isSupabaseConfigured } from "@/lib/supabase";
import HistoryList from "@/components/HistoryList";
import { Button } from "@/components/ui/button";

export const dynamic = "force-dynamic";

export default async function HistoryPage() {
  // Supabase 未配置
  if (!isSupabaseConfigured()) {
    return (
      <div className="mx-auto flex min-h-[50vh] w-full max-w-3xl flex-col items-center justify-center px-4 text-center">
        <Settings2 className="h-8 w-8 text-muted-foreground" />
        <h1 className="mt-4 text-xl font-semibold">Supabase 尚未配置</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          请先在 .env.local 中配置 Supabase 环境变量。
        </p>
      </div>
    );
  }

  const supabase = await createServerSupabase();
  if (!supabase) {
    return null;
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();

  // 未登录
  if (!user) {
    return (
      <div className="mx-auto flex min-h-[50vh] w-full max-w-3xl flex-col items-center justify-center px-4 text-center">
        <History className="h-8 w-8 text-muted-foreground" />
        <h1 className="mt-4 text-xl font-semibold">我的历史</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          登录后，你生成的 Prompt 会自动保存在这里。
        </p>
        <Button asChild className="mt-6">
          <Link href="/login">登录 / 注册</Link>
        </Button>
      </div>
    );
  }

  const { data } = await supabase
    .from("prompts")
    .select("*")
    .order("created_at", { ascending: false });

  const items = (data ?? []) as unknown as PromptHistory[];

  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-10">
      <h1 className="text-2xl font-semibold tracking-tight">我的历史</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        共 {items.length} 条记录
      </p>
      <div className="mt-6">
        <HistoryList items={items} />
      </div>
    </div>
  );
}
