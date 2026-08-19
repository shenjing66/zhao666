/** PromptFlow 核心类型定义 */

/** 用途类型 */
export type TargetType = "image" | "video" | "text";

/** 目标 AI 标识 */
export type TargetModel =
  // image
  | "midjourney"
  | "flux"
  | "stable-diffusion"
  | "chatgpt-image"
  | "jimeng"
  | "doubao"
  | "krea2"
  | "z-image"
  // video
  | "kling"
  | "veo"
  | "runway"
  | "jimeng-video"
  | "doubao-video"
  // text
  | "chatgpt"
  | "claude"
  | "gemini"
  | "kimi"
  | "deepseek"
  | "doubao-text";

/** AI 理解结果 */
export interface Understanding {
  purpose: string;
  subject: string;
  scene: string;
  style: string;
  key_requirements: string[];
}

/** AI 返回的优化结果 */
export interface OptimizeResult {
  understanding: Understanding;
  optimized_prompt: string;
  optimization_notes: string[];
}

/** API 请求体 */
export interface OptimizeRequest {
  originalText: string;
  targetType: TargetType;
  targetModel: TargetModel;
}

/** API 响应体 */
export interface OptimizeResponse {
  success: boolean;
  data?: OptimizeResult;
  error?: string;
}

/** 历史记录（对应 Supabase prompts 表） */
export interface PromptHistory {
  id: string;
  user_id: string;
  original_text: string;
  optimized_prompt: string;
  understanding: Understanding;
  target_type: TargetType;
  target_model: TargetModel;
  created_at: string;
}

/** 模型选项（给选择器用） */
export interface ModelOption {
  value: TargetModel;
  label: string;
}

/** 用途选项（给分段控件用） */
export interface TypeOption {
  value: TargetType;
  label: string;
}
