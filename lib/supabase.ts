import { createBrowserClient } from "@supabase/ssr";

/**
 * Supabase 浏览器端访问入口（用于登录、注册、退出、自动保存历史）。
 * 环境变量未配置时返回 null，页面据此优雅降级。
 */

function getSupabaseEnv() {
  return {
    url: process.env.NEXT_PUBLIC_SUPABASE_URL,
    anonKey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
  };
}

export function isSupabaseConfigured(): boolean {
  const { url, anonKey } = getSupabaseEnv();
  return Boolean(url && anonKey);
}

export function createBrowserSupabase() {
  const { url, anonKey } = getSupabaseEnv();
  if (!url || !anonKey) return null;
  return createBrowserClient(url, anonKey);
}
