"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type {
  OptimizeResult,
  OptimizeResponse,
  TargetModel,
  TargetType,
} from "@/types/prompt";
import { DEFAULT_MODEL } from "@/lib/constants";
import { createBrowserSupabase } from "@/lib/supabase";
import PromptInput from "@/components/PromptInput";
import TypeSelector from "@/components/TypeSelector";
import ModelSelector from "@/components/ModelSelector";
import OptimizeButton from "@/components/OptimizeButton";
import UnderstandingCard from "@/components/UnderstandingCard";
import PromptResult from "@/components/PromptResult";
import OptimizationNotes from "@/components/OptimizationNotes";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

/** 首次 Demo 默认示例 */
const DEMO_INPUT =
  "我想做一个高级感的卤鸡蛋广告，10秒左右，第一秒一定要吸引人，画面不能廉价。";
const DEMO_TYPE: TargetType = "video";
const DEMO_MODEL: TargetModel = "kling";

const LOADING_STEPS = [
  "正在理解你的想法……",
  "正在补全缺失信息……",
  "正在优化 Prompt……",
  "正在整理结果……",
];

export default function Workspace() {
  const [input, setInput] = useState(DEMO_INPUT);
  const [type, setType] = useState<TargetType>(DEMO_TYPE);
  const [model, setModel] = useState<TargetModel>(DEMO_MODEL);
  const [loading, setLoading] = useState(false);
  const [loadingStep, setLoadingStep] = useState(0);
  const [result, setResult] = useState<OptimizeResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loggedIn, setLoggedIn] = useState(false);
  const [saved, setSaved] = useState(false);

  const stepTimer = useRef<ReturnType<typeof setInterval> | null>(null);

  // 检查登录状态
  useEffect(() => {
    const supabase = createBrowserSupabase();
    if (!supabase) {
      setLoggedIn(false);
      return;
    }
    supabase.auth.getUser().then(({ data }) => {
      setLoggedIn(Boolean(data.user));
    });
  }, []);

  // 切换用途时，切换到该用途的默认模型
  const handleTypeChange = (nextType: TargetType) => {
    setType(nextType);
    setModel(DEFAULT_MODEL[nextType]);
  };

  const stopStepTimer = () => {
    if (stepTimer.current) {
      clearInterval(stepTimer.current);
      stepTimer.current = null;
    }
  };

  const runOptimize = useCallback(
    async (text: string, targetType: TargetType, targetModel: TargetModel) => {
      if (!text.trim()) return;
      setLoading(true);
      setError(null);
      setResult(null);
      setSaved(false);
      setLoadingStep(0);

      // 启动 loading 文案流转（仅控制文案，不等待固定时间）
      stepTimer.current = setInterval(() => {
        setLoadingStep((s) => Math.min(s + 1, LOADING_STEPS.length - 1));
      }, 1400);

      try {
        const res = await fetch("/api/optimize", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            originalText: text,
            targetType,
            targetModel,
          }),
        });

        let json: OptimizeResponse | null = null;
        try {
          json = (await res.json()) as OptimizeResponse;
        } catch {
          json = null;
        }

        if (!res.ok || !json?.success || !json.data) {
          setError(
            res.status === 0 || !json
              ? "网络连接异常，请稍后重试。"
              : json?.error || "AI 暂时没有响应，请稍后重试。"
          );
          return;
        }

        setResult(json.data);

        // 登录用户自动保存历史
        const supabase = createBrowserSupabase();
        if (supabase) {
          const { data: userData } = await supabase.auth.getUser();
          if (userData.user) {
            const { error: saveError } = await supabase.from("prompts").insert({
              user_id: userData.user.id,
              original_text: text,
              optimized_prompt: json.data.optimized_prompt,
              understanding: json.data.understanding,
              target_type: targetType,
              target_model: targetModel,
            });
            setSaved(!saveError);
          }
        }
      } catch {
        setError("网络连接异常，请稍后重试。");
      } finally {
        stopStepTimer();
        setLoadingStep(LOADING_STEPS.length); // "完成"
        setTimeout(() => setLoading(false), 600);
      }
    },
    []
  );

  const handleOptimize = () => {
    runOptimize(input, type, model);
  };

  const handleReOptimize = () => {
    runOptimize(input, type, model);
  };

  const loadingText =
    loadingStep >= LOADING_STEPS.length ? "完成" : LOADING_STEPS[loadingStep];

  return (
    <div className="mx-auto w-full max-w-3xl space-y-6 px-4 pb-20">
      {/* 输入想法 */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">你的想法</CardTitle>
        </CardHeader>
        <CardContent>
          <PromptInput value={input} onChange={setInput} />
        </CardContent>
      </Card>

      {/* 用途 + 目标 AI */}
      <Card>
        <CardContent className="space-y-5 pt-6">
          <div className="space-y-2">
            <p className="text-sm font-medium">你准备把这个 Prompt 用在哪里？</p>
            <TypeSelector value={type} onChange={handleTypeChange} />
          </div>
          <div className="space-y-2">
            <p className="text-sm font-medium">目标 AI</p>
            <ModelSelector targetType={type} value={model} onChange={setModel} />
          </div>
        </CardContent>
      </Card>

      {/* 优化按钮 */}
      <OptimizeButton
        disabled={!input.trim()}
        loading={loading}
        loadingText={loadingText}
        onClick={handleOptimize}
      />

      {/* 错误提示 */}
      {error && (
        <div className="rounded-xl border border-destructive/30 bg-destructive/5 px-4 py-3 text-sm text-destructive">
          {error}
        </div>
      )}

      {/* 结果区 */}
      {result && (
        <div className="animate-fade-in space-y-4">
          <UnderstandingCard understanding={result.understanding} />
          <PromptResult
            prompt={result.optimized_prompt}
            onReOptimize={handleReOptimize}
            reOptimizing={loading}
          />
          <OptimizationNotes notes={result.optimization_notes} />
          <div className="flex items-center gap-2 px-1 text-xs text-muted-foreground">
            {loggedIn ? (
              saved ? (
                <>
                  <Badge variant="accent">已自动保存到历史记录</Badge>
                </>
              ) : (
                <span>已生成（保存失败，可稍后重试）</span>
              )
            ) : (
              <>
                <span>登录后可以保存你的 Prompt。</span>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
