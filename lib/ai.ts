import type { OptimizeResult, TargetModel, TargetType } from "@/types/prompt";
import { buildSystemPrompt, parseOptimizeResult } from "@/lib/compiler";
import { callGemini } from "@/lib/gemini";
import { callStep } from "@/lib/step";

/**
 * 统一 AI 生成入口。
 * 策略：优先 Gemini，失败自动切换 Step；都失败则抛错（由 API Route 转为友好提示）。
 */
export async function generatePrompt(
  originalText: string,
  targetType: TargetType,
  targetModel: TargetModel
): Promise<OptimizeResult> {
  const systemPrompt = buildSystemPrompt(originalText, targetType, targetModel);
  const userContent =
    "请按照要求输出 JSON 结果，不要输出任何其他内容。";

  let raw: string | null = null;
  let lastError: unknown = null;

  // 1. 优先 Gemini
  try {
    raw = await callGemini(systemPrompt, userContent);
  } catch (err) {
    lastError = err;
    console.error("[PromptFlow] Gemini failed, falling back to Step:", err);
  }

  // 2. Gemini 失败，尝试 Step
  if (raw === null) {
    try {
      raw = await callStep(systemPrompt, userContent);
    } catch (err) {
      lastError = err;
      console.error("[PromptFlow] Step also failed:", err);
    }
  }

  if (raw === null) {
    throw new Error("AI_PROVIDERS_FAILED", { cause: lastError });
  }

  // 3. 解析并校验 JSON
  const result = parseOptimizeResult(raw);
  if (!result || !result.optimized_prompt) {
    throw new Error("AI_INVALID_RESPONSE");
  }
  return result;
}
