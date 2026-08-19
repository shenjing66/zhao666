# PromptFlow

把你的想法，变成 AI 听得懂的语言。

输入零散、口语化的想法，AI 自动理解意图、补全缺失信息，并输出可以直接复制给目标 AI 使用的 Prompt。

## 技术栈

- Next.js (App Router) + TypeScript + Tailwind CSS
- shadcn/ui
- Supabase（Auth + 数据库）
- Gemini API（主 AI Provider）
- Step API（备用 AI Provider，Gemini 失败自动切换）
- 部署：Vercel

## 本地启动

```bash
# 1. 安装依赖
npm install

# 2. 配置环境变量
cp .env.example .env.local
# 编辑 .env.local，填入 Supabase / Gemini / Step 的 Key

# 3. 初始化数据库
# 打开 Supabase Dashboard → SQL Editor，粘贴执行 supabase.sql

# 4. 启动
npm run dev
```

访问 http://localhost:3000

## 环境变量

| 变量 | 说明 |
| --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase 项目 URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase anon public key |
| `GEMINI_API_KEY` | Gemini API Key（主 Provider） |
| `STEP_API_KEY` | Step API Key（备用 Provider） |

可选：`GEMINI_MODEL`（默认 `gemini-2.0-flash`）、`STEP_MODEL`（默认 `step-2-16k`）。

## Supabase 设置

1. 创建项目后，在 **Authentication → Providers → Email** 确认邮箱登录已启用。
2. 在 **SQL Editor** 执行 `supabase.sql`（创建 `prompts` 表 + RLS 策略）。
3. 项目设置 → API 中复制 URL 和 anon key 填入 `.env.local`。

## 部署到 Vercel

1. 把项目推送到 GitHub 仓库。
2. Vercel → New Project → Import 该仓库（框架自动识别 Next.js）。
3. 在 Project Settings → Environment Variables 中添加 4 个环境变量（见上表）。
4. Deploy，完成。

> 可选：Vercel → Project Settings → Functions 中把 Function 区域选在离你近的地区（如 Singapore / Hong Kong），减少 AI API 延迟。

## 目录结构

```
app/
├── page.tsx            # 首页（Hero + 工作台）
├── login/page.tsx      # 登录 / 注册
├── history/page.tsx    # 历史记录
├── api/optimize/route.ts  # AI 优化接口
└── layout.tsx
components/
├── Header.tsx
├── Workspace.tsx       # 核心工作台（状态容器）
├── PromptInput.tsx
├── TypeSelector.tsx
├── ModelSelector.tsx
├── OptimizeButton.tsx
├── UnderstandingCard.tsx
├── PromptResult.tsx
├── OptimizationNotes.tsx
├── HistoryList.tsx
├── HistoryCard.tsx
└── ui/                 # shadcn/ui 组件
lib/
├── ai.ts               # 统一 AI 调用（Gemini → Step 回退）
├── gemini.ts
├── step.ts
├── compiler.ts         # Prompt 编译器（System Prompt 构造）
├── supabase.ts
└── constants.ts
types/prompt.ts         # 类型定义
```

## 已知限制（第一版）

- 目标 AI 仅实现 Midjourney / 可灵 / ChatGPT 的专属适配逻辑，其余模型使用通用适配（后续逐个增强）。
- 注册默认需要邮箱验证（Supabase 默认开启），未验证邮箱不能登录。
- 游客可以体验优化功能，但不保存历史。
