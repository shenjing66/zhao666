"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { AlertCircle, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { createBrowserSupabase, isSupabaseConfigured } from "@/lib/supabase";
import { cn } from "@/lib/utils";

type Mode = "login" | "signup";

export default function LoginPage() {
  const router = useRouter();
  const [mode, setMode] = useState<Mode>("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  if (!isSupabaseConfigured()) {
    return (
      <div className="mx-auto flex min-h-[60vh] w-full max-w-md flex-col items-center justify-center px-4">
        <Card className="w-full">
          <CardContent className="pt-6">
            <div className="flex items-start gap-3">
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-500" />
              <div className="space-y-1 text-sm">
                <p className="font-medium">Supabase 尚未配置</p>
                <p className="text-muted-foreground">
                  请在 .env.local 中配置 NEXT_PUBLIC_SUPABASE_URL 和
                  NEXT_PUBLIC_SUPABASE_ANON_KEY，然后重启开发服务器。
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setError("请输入邮箱和密码。");
      return;
    }
    setLoading(true);
    setError(null);
    setNotice(null);

    const supabase = createBrowserSupabase();
    if (!supabase) {
      setError("Supabase 未配置。");
      setLoading(false);
      return;
    }

    if (mode === "login") {
      const { error: loginError } = await supabase.auth.signInWithPassword({
        email,
        password,
      });
      if (loginError) {
        setError("登录失败，请检查邮箱和密码。");
        setLoading(false);
        return;
      }
      router.push("/");
      router.refresh();
    } else {
      const { data, error: signUpError } = await supabase.auth.signUp({
        email,
        password,
      });
      if (signUpError) {
        setError("注册失败，请稍后重试或更换邮箱。");
        setLoading(false);
        return;
      }
      if (data.session) {
        // 已自动登录
        router.push("/");
        router.refresh();
      } else {
        setNotice("注册成功！请查收邮箱完成验证，然后登录。");
        setMode("login");
        setLoading(false);
      }
    }
  };

  return (
    <div className="mx-auto flex min-h-[70vh] w-full max-w-md flex-col items-center justify-center px-4 py-10">
      <Card className="w-full">
        <CardHeader className="text-center">
          <CardTitle className="text-xl">
            {mode === "login" ? "欢迎回来" : "创建账号"}
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            {mode === "login"
              ? "登录后，优化结果会自动保存到历史记录。"
              : "注册后，优化结果会自动保存到历史记录。"}
          </p>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">邮箱</Label>
              <Input
                id="email"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">密码</Label>
              <Input
                id="password"
                type="password"
                placeholder="至少 6 位"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete={mode === "login" ? "current-password" : "new-password"}
              />
            </div>

            {error && (
              <p className="text-sm text-destructive">{error}</p>
            )}
            {notice && <p className="text-sm text-emerald-600">{notice}</p>}

            <Button type="submit" className="w-full" disabled={loading}>
              {loading && <Loader2 className="h-4 w-4 animate-spin" />}
              {mode === "login" ? "登录" : "注册"}
            </Button>
          </form>

          <div className="mt-4 text-center text-sm text-muted-foreground">
            {mode === "login" ? "还没有账号？" : "已经有账号？"}
            <button
              className={cn("ml-1 font-medium text-primary hover:underline")}
              onClick={() => {
                setMode(mode === "login" ? "signup" : "login");
                setError(null);
                setNotice(null);
              }}
            >
              {mode === "login" ? "去注册" : "去登录"}
            </button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
