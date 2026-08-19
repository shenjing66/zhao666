·PromptFlow MVP
·把零散想法优化成目标 AI 可直接使用的 Prompt。

·已实现
Next.js 16 单体全栈（App Router + TypeScript strict + Tailwind v4）
·核心闭环：输入想法 → 选用途/目标 AI → 一键优化 → AI 理解 + 优化后 Prompt + 优化说明 → 复制
AI Provider：Gemini 优先，Step 自动回退（step-3.7-flash）
·目标 AI 专属适配：Midjourney / 可灵 / ChatGPT / SD / Flux / Krea 2 / Z-Image，其余 Generic
·Supabase 邮箱密码登录 + Prompt 历史记录（RLS，仅本人可读写删）
·/api/optimize 输入校验，API Key 仅服务端，不泄露内部错误
·部署
Vercel 导入仓库，配置环境变量（见 .env.example）
Supabase 执行 supabase.sql 建表 + RLS
·已知限制
仅 7 个目标 AI 有专属适配，其余走 Generic
Gemini key 未填时靠 Step 兜底
