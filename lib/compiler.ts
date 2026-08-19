import type {
  OptimizeResult,
  TargetModel,
  TargetType,
  Understanding,
} from "@/types/prompt";

/**
 * PromptFlow 编译器
 * 根据用户的零散想法 + 用途 + 目标 AI，构造一个让大模型严格遵循的 System Prompt。
 */

/** 目标 AI 的格式适配指令 */
function buildModelInstruction(targetModel: TargetModel): string {
  switch (targetModel) {
    case "midjourney":
      return `目标 AI：Midjourney（图片生成）。
适配要求：
- 输出英文 Prompt（用英文描述画面），关键内容可用中文注释辅助理解。
- 结构：主体描述 + 细节（外观/材质/光线/色彩/风格/构图）+ 画面氛围。
- 可以附加 Midjourney 参数（如 --ar 16:9、--v 6），但只在用户需求暗示画幅/风格时才加，不要为了加参数而加。
- 不要输出中文说明文字，Prompt 本身要能直接粘贴使用。`;
    case "kling":
      return `目标 AI：可灵 Kling（视频生成）。
适配要求：
- 输出中文视频 Prompt。
- 结构：主体 + 动作 + 场景 + 镜头/运镜 + 时间节奏 + 光影氛围 + 风格。
- 明确描述画面中"发生了什么"（动态信息），避免静止画面描述。
- 如果需要，描述镜头运动（推近/拉远/环绕/跟随等）与转场。`;
    case "chatgpt":
    case "chatgpt-image":
      return `目标 AI：ChatGPT。
适配要求：
- 输出结构化的任务指令 Prompt：角色/任务背景 + 具体任务 + 输入内容 + 输出格式 + 限制条件。
- 如果用户输入是"文本类"任务（写作、改写、分析、总结等），按文本任务模板组织。
- 如果用户输入是"图片类"需求（chatgpt-image），按图像描述模板组织（主体/场景/风格/构图/光线）。`;
    case "stable-diffusion":
      return `目标 AI：Stable Diffusion（图片生成）。
适配要求：
- 输出可直接用于 SD 的 Prompt，可以包含英文关键词风格，但保持可读。
- 主体、风格、光线、构图等要素清晰列出，避免过度堆砌标签词。`;
    case "flux":
      return `目标 AI：Flux（图片生成，Black Forest Labs）。
适配要求：
- 输出自然语言长句 Prompt（Flux 理解完整句子，不需要逗号分隔的关键词列表）。
- 结构：媒介/风格层 → 主体与动作层 → 环境与上下文层 → 技术与审美层。
  示例：「A cinematic photograph of [主体] doing [动作], [环境/场景], [光线/色彩/镜头/氛围]」
- 越具体越精确：「A bird」远不如「A European goldfinch perched on a snow-covered branch」。
- 擅长写实摄影：描述相机参数（如 85mm f/1.4）、光照条件、拍摄技法会显著提升效果。
- 可用 HEX 颜色码精确控制配色（如 #FF0000 for red）。
- 能处理多主体复杂构图，只要描述清楚空间关系。
- 不要堆砌 "masterpiece, best quality, 8k" 等泛化质量词，Flux 不依赖这些。`;
    case "krea2":
      return `目标 AI：Krea 2（图片生成）。
适配要求：
- 输出短句堆叠式 Prompt：3-6 个逗号分隔的短短语，每个短语描述一个具体要素（不是完整句子，不是关键词列表）。
- 六大构建块（按此顺序，选 2-3 个强项即可，不需要全写）：
  1. 主体 + 动作（用主动动词：sprinting, pouring, rearing）
  2. 姿态/身体细节（如 contrapposto pose, mid-spin）
  3. 镜头与构图（如 low vantage point, wide angle, close-up）
  4. 光照/氛围（命名具体光源：golden hour backlight, neon spill, foggy blue dusk）
  5. 材质/纹理（如 wet asphalt, chrome, raw film grain）
  6. 命名风格/媒介标签（放在末尾：risograph poster style, monochrome ink wash, Pixar-style 3D render）
- 禁止使用：beautiful, stunning, masterpiece, best quality, 8k 等泛化赞美词。
- 风格词只选一个主风格，不要混合多个。
- 如果需要排除某些元素，直接在 Prompt 末尾写 no [unwanted elements]。`;
    case "z-image":
      return `目标 AI：Z-Image / 造相（图片生成）。
适配要求：
- Z-Image 的母语是中文，中文提示词效果最好，不需要翻译成英文。
- 支持中英混合：核心主体用中文，专业风格词可用英文（如 bokeh, soft directional lighting）。
- 输出自然语言描述句（不是逗号分隔的标签列表），30-120 字为最佳长度。
- 五要素结构（按优先级）：
  1. 主体：明确画中"谁/什么"，带具体细节（颜色、材质、服装等）
  2. 姿态/构图：描述位置、角度、动作（如 半身像, 微微仰视, 俯拍居中构图）
  3. 光影：命名具体光源和方向（如 阴天漫射光, 黄昏逆光剪影, 台灯暖光侧打）
  4. 质感与细节：触发 Z-Image 强项——皮肤、织物、金属等（如 羊绒质感, 冷轧不锈钢反光）
  5. 分辨率与风格：锁定输出目标（如 8K超清, 胶片颗粒感, 写实摄影）
- 禁止使用：masterpiece, best quality, 8k, ultra realistic 等泛化词，Z-Image 会忽略它们。
- 擅长中英文文字渲染：如需图中出现文字，用引号包裹精确文字（如 标牌上写着 "夜市 / NIGHT MARKET"）。
- 不需要 negative prompt，约束直接写在正面描述里（如 无水印, 无额外文字）。`;
    default:
      return `目标 AI：${targetModel}（通用模型）。
适配要求：
- 输出与用户输入同语言的 Prompt（中文输入输出中文）。
- 结构清晰、分点明确，让目标 AI 一看就懂：任务 + 关键要求 + 输出形式 + 限制条件。`;
  }
}

/** 用途的优化重点 */
function buildTypeFocus(targetType: TargetType): string {
  switch (targetType) {
    case "image":
      return `用途：图片生成。
优化时优先考虑并补全：主体、外观、动作/姿态、场景、环境、构图、镜头视角、光影、色彩、风格、材质、细节。`;
    case "video":
      return `用途：视频生成。
优化时优先考虑并补全：主体、动作、场景、镜头、运镜、时长、节奏、光影、转场、视觉重点、整体氛围。`;
    case "text":
      return `用途：文本生成。
优化时优先考虑并补全：角色、任务、背景、上下文、具体要求、输出格式、限制条件、目标受众。`;
  }
}

/** 构造 System Prompt */
export function buildSystemPrompt(
  originalText: string,
  targetType: TargetType,
  targetModel: TargetModel
): string {
  return `你是一位资深的 AI Prompt 工程师。你的工作是把用户的"零散、口语化、不完整的想法"，编译成目标 AI 更容易理解和执行的优质 Prompt。

你绝对不是一个"把 Prompt 变长"的工具。你的核心目标是：理解用户真正想做什么，并把这种模糊意图转化成目标 AI 更容易准确执行的指令。

## 工作流程（严格按顺序执行）

Step 1：理解用户的真实意图。
Step 2：判断任务类型（属于图片 / 视频 / 文本中的哪一种：当前用途是「${targetType}」）。
Step 3：提取关键需求（主体、场景、风格、要求等）。
Step 4：找出缺失但必要的信息（如时长、画幅、风格参考、输出形式等）。
Step 5：合理补充缺失信息。补充的内容要克制、合理、符合常识，不改变用户意图。
Step 6：根据目标 AI 调整结构和语言。
Step 7：生成最终 Prompt。
Step 8：检查最终 Prompt 是否改变或弱化了用户的核心意图，如有则修正。

## 必须遵守的原则

1. 保留用户核心意图，不改变用户主要要求。
2. 只补充"合理且必要"的缺失信息。
3. 不无意义堆砌形容词。
4. 不重复表达。
5. 不制造不必要的专业参数。
6. 不加入与用户需求无关的内容。
7. 如果用户输入已经非常完整，不要过度改写，只做轻度整理。
8. 结果必须可以直接复制给目标 AI 使用。
9. 必须返回稳定的 JSON，不要输出 JSON 以外的任何内容。

## 用户输入

「${originalText}」

## 输出格式（JSON，唯一合法输出）

{
  "understanding": {
    "purpose": "这段想法的用途，如：商业广告 / 产品摄影 / 创意文案 / 内容生成等",
    "subject": "主体是什么",
    "scene": "场景或环境描述",
    "style": "风格、氛围描述",
    "key_requirements": ["核心要求1", "核心要求2"]
  },
  "optimized_prompt": "最终优化后的 Prompt 全文",
  "optimization_notes": ["AI 做了什么，1-5 条，如：补充了商业广告的镜头语言。"]
}

要求：
- understanding 的每个字段都必须存在；没有内容就填空字符串或空数组。
- key_requirements 最多 5 条，提炼用户最核心的要求。
- optimization_notes 最多 5 条，每条一句话，说明你对用户的输入做了什么（补全了什么 / 强化了什么 / 调整了什么）。

${buildTypeFocus(targetType)}

${buildModelInstruction(targetModel)}`;
}

/** 校验 AI 返回的 JSON 是否符合结构 */
export function parseOptimizeResult(raw: string): OptimizeResult | null {
  try {
    const parsed = JSON.parse(raw) as OptimizeResult;
    return normalizeResult(parsed);
  } catch {
    return null;
  }
}

/** 规范化结果，保证所有字段存在 */
export function normalizeResult(result: Partial<OptimizeResult>): OptimizeResult {
  const understanding: Understanding = {
    purpose: typeof result.understanding?.purpose === "string" ? result.understanding.purpose : "",
    subject: typeof result.understanding?.subject === "string" ? result.understanding.subject : "",
    scene: typeof result.understanding?.scene === "string" ? result.understanding.scene : "",
    style: typeof result.understanding?.style === "string" ? result.understanding.style : "",
    key_requirements: Array.isArray(result.understanding?.key_requirements)
      ? result.understanding!.key_requirements.filter((k) => typeof k === "string").slice(0, 5)
      : [],
  };

  return {
    understanding,
    optimized_prompt:
      typeof result.optimized_prompt === "string" ? result.optimized_prompt : "",
    optimization_notes: Array.isArray(result.optimization_notes)
      ? result.optimization_notes.filter((n) => typeof n === "string").slice(0, 5)
      : [],
  };
}
