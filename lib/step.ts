/**
 * Step API（阶跃星辰）调用（服务器端专用，不要在前端使用）
 * Step API 兼容 OpenAI Chat Completions 格式。
 */

const STEP_ENDPOINT = "https://api.stepfun.com/v1/chat/completions";

export async function callStep(
  systemPrompt: string,
  userContent: string
): Promise<string> {
  const apiKey = process.env.STEP_API_KEY;
  if (!apiKey) {
    throw new Error("STEP_API_KEY is not configured");
  }

  const model = process.env.STEP_MODEL || "step-3.7-flash";

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 20000);

  try {
    const response = await fetch(STEP_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      signal: controller.signal,
      body: JSON.stringify({
        model,
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: userContent },
        ],
        temperature: 0.7,
        response_format: { type: "json_object" },
      }),
    });

    if (!response.ok) {
      throw new Error(`Step HTTP ${response.status}`);
    }

    const data = await response.json();
    const text: string | undefined = data?.choices?.[0]?.message?.content;

    if (!text) {
      throw new Error("Step returned empty response");
    }
    return text;
  } finally {
    clearTimeout(timer);
  }
}
