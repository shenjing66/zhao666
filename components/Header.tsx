"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { LogOut, Menu, Sparkles, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { createBrowserSupabase } from "@/lib/supabase";

export default function Header() {
  const pathname = usePathname();
  const [email, setEmail] = useState<string | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const supabase = createBrowserSupabase();
    if (!supabase) return;

    supabase.auth.getUser().then(({ data }) => {
      setEmail(data.user?.email ?? null);
    });
  }, []);

  const handleSignOut = async () => {
    const supabase = createBrowserSupabase();
    if (!supabase) return;
    await supabase.auth.signOut();
    setEmail(null);
    window.location.href = "/";
  };

  const navLink = (href: string, label: string) => (
    <Link
      href={href}
      className={cn(
        "text-sm text-muted-foreground transition-colors hover:text-foreground",
        pathname === href && "text-foreground font-medium"
      )}
      onClick={() => setMenuOpen(false)}
    >
      {label}
    </Link>
  );

  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5" onClick={() => setMenuOpen(false)}>
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-brand-gradient text-white">
            <Sparkles className="h-4 w-4" />
          </span>
          <span className="flex flex-col leading-none">
            <span className="text-sm font-semibold tracking-tight">PromptFlow</span>
            <span className="mt-0.5 text-[10px] text-muted-foreground">
              AI Prompt Compiler
            </span>
          </span>
        </Link>

        {/* Desktop 导航 */}
        <nav className="hidden items-center gap-6 md:flex">
          {navLink("/", "首页")}
          {navLink("/history", "历史记录")}
          <span className="mx-1 h-4 w-px bg-border" />
          {email ? (
            <div className="flex items-center gap-3">
              <span className="max-w-[180px] truncate text-xs text-muted-foreground">
                {email}
              </span>
              <Button variant="ghost" size="sm" onClick={handleSignOut}>
                <LogOut className="h-3.5 w-3.5" />
                退出登录
              </Button>
            </div>
          ) : (
            <Button asChild size="sm">
              <Link href="/login">登录 / 注册</Link>
            </Button>
          )}
        </nav>

        {/* Mobile 菜单按钮 */}
        <button
          className="flex h-9 w-9 items-center justify-center rounded-md text-muted-foreground hover:bg-accent md:hidden"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="菜单"
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile 菜单 */}
      {menuOpen && (
        <nav className="flex flex-col gap-4 border-t border-border/60 bg-background px-4 py-4 md:hidden">
          {navLink("/", "首页")}
          {navLink("/history", "历史记录")}
          {email ? (
            <Button variant="outline" size="sm" onClick={handleSignOut}>
              <LogOut className="h-3.5 w-3.5" />
              退出登录（{email}）
            </Button>
          ) : (
            <Button asChild size="sm" className="w-full">
              <Link href="/login" onClick={() => setMenuOpen(false)}>
                登录 / 注册
              </Link>
            </Button>
          )}
        </nav>
      )}
    </header>
  );
}
