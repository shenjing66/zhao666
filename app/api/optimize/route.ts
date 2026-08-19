import { NextResponse } from "next/server";
import type { OptimizeRequest, TargetModel, TargetType } from "@/types/prompt";
import { generatePrompt } from "@/lib/ai";
import { ALLOWED_MODELS } from "@/lib/constants";

export const runtime = "nodejs";

const ALLOWED_TYPES: TargetType[] = ["image", "video", "text"];

function isValidModel(value: unknown): value is TargetModel {
  return typeof value === "string" && ALLOWED_MODELS.includes(value as TargetModel);
}

export async function POST(request: Request) {
  let body: OptimizeRequest;
  try {
    body = (await request.json()) as OptimizeRequest;
  } catch {
    return NextResponse.json(
      { success: false, error: "请输入你的想法。" },
      { status: 400 }
    );
  }

  // ---- 参数校验 ----
  const originalText =
    typeof body.originalText === "string" ? body.originalText.trim() : "";
  if (originalText.length < 1) {
    return NextResponse.json(
      { success: false, error: "请输入你的想法。" },
      { status: 400 }
    );
  }
  if (originalText.length > 2000) {
    return NextResponse.json(
      { success: false, error: "输入内容不能超过 2000 字。" },
      { status: 400 }
    );
  }
  if (!ALLOWED_TYPES.includes(body.targetType)) {
    return NextResponse.json(
      { success: false, error: "请选择正确的用途。" },
      { status: 400 }
    );
  }
  if (!isValidModel(body.targetModel)) {
    return NextResponse.json(
      { success: false, error: "请选择正确的目标 AI。" },
      { status: 400 }
    );
  }

  // ---- 调用 AI（Gemini 优先，失败自动切 Step）----
  try {
    const data = await generatePrompt(
      originalText,
      body.targetType,
      body.targetModel
    );
    return NextResponse.json({ success: true, data });
  } catch {
    // 不向用户暴露 API Key / 内部错误 / Provider 细节
    return NextResponse.json(
      { success: false, error: "AI 暂时没有响应，请稍后重试。" },
      { status: 500 }
    );
  }
}
