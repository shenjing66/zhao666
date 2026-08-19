-- ============================================================
-- PromptFlow · Supabase 初始化脚本
-- 使用方法：Supabase Dashboard → SQL Editor → New query → 粘贴执行
-- 包含：prompts 表 + RLS 策略（用户只能读写自己的数据）
-- ============================================================

-- 1. 创建 prompts 表
create table if not exists public.prompts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  original_text text not null,
  optimized_prompt text not null,
  understanding jsonb not null default '{}'::jsonb,
  target_type text not null check (target_type in ('image', 'video', 'text')),
  target_model text not null,
  created_at timestamptz not null default now()
);

-- 2. 索引：按用户 + 时间倒序查询
create index if not exists prompts_user_created_idx
  on public.prompts (user_id, created_at desc);

-- 3. 开启 RLS（行级安全）
alter table public.prompts enable row level security;

-- 4. RLS 策略
-- 用户只能查看自己的记录
drop policy if exists "Users can view own prompts" on public.prompts;
create policy "Users can view own prompts"
  on public.prompts for select
  using (auth.uid() = user_id);

-- 用户只能新增自己的记录
drop policy if exists "Users can insert own prompts" on public.prompts;
create policy "Users can insert own prompts"
  on public.prompts for insert
  with check (auth.uid() = user_id);

-- 用户只能删除自己的记录
drop policy if exists "Users can delete own prompts" on public.prompts;
create policy "Users can delete own prompts"
  on public.prompts for delete
  using (auth.uid() = user_id);

-- （可选）用户只能更新自己的记录
drop policy if exists "Users can update own prompts" on public.prompts;
create policy "Users can update own prompts"
  on public.prompts for update
  using (auth.uid() = user_id);
