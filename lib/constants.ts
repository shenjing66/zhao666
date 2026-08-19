import type {
  ModelOption,
  TargetModel,
  TargetType,
  TypeOption,
} from "@/types/prompt";

/** 用途选项 */
export const TYPE_OPTIONS: TypeOption[] = [
  { value: "image", label: "图片" },
  { value: "video", label: "视频" },
  { value: "text", label: "文本" },
];

/** 各用途对应的目标 AI 列表 */
export const MODEL_OPTIONS: Record<TargetType, ModelOption[]> = {
  image: [
    { value: "midjourney", label: "Midjourney" },
    { value: "flux", label: "Flux" },
    { value: "stable-diffusion", label: "Stable Diffusion" },
    { value: "chatgpt-image", label: "ChatGPT" },
    { value: "jimeng", label: "即梦" },
    { value: "doubao", label: "豆包" },
    { value: "krea2", label: "Krea" },
    { value: "z-image", label: "Z-Image" },
  ],
  video: [
    { value: "kling", label: "可灵" },
    { value: "veo", label: "Veo" },
    { value: "runway", label: "Runway" },
    { value: "jimeng-video", label: "即梦" },
    { value: "doubao-video", label: "豆包" },
  ],
  text: [
    { value: "chatgpt", label: "ChatGPT" },
    { value: "claude", label: "Claude" },
    { value: "gemini", label: "Gemini" },
    { value: "kimi", label: "Kimi" },
    { value: "deepseek", label: "DeepSeek" },
    { value: "doubao-text", label: "豆包" },
  ],
};

/** 各用途的默认目标 AI */
export const DEFAULT_MODEL: Record<TargetType, TargetModel> = {
  image: "midjourney",
  video: "kling",
  text: "chatgpt",
};

/** 目标 AI 的显示名 */
export const MODEL_LABELS: Record<TargetModel, string> = {
  midjourney: "Midjourney",
  flux: "Flux",
  "stable-diffusion": "Stable Diffusion",
  "chatgpt-image": "ChatGPT",
  jimeng: "即梦",
  doubao: "豆包",
  krea2: "Krea",
  "z-image": "Z-Image",
  kling: "可灵",
  veo: "Veo",
  runway: "Runway",
  "jimeng-video": "即梦",
  "doubao-video": "豆包",
  chatgpt: "ChatGPT",
  claude: "Claude",
  gemini: "Gemini",
  kimi: "Kimi",
  deepseek: "DeepSeek",
  "doubao-text": "豆包",
};

/** 用途显示名 */
export const TYPE_LABELS: Record<TargetType, string> = {
  image: "图片",
  video: "视频",
  text: "文本",
};

/** API 允许的目标 AI 白名单（与上面保持一致） */
export const ALLOWED_MODELS: TargetModel[] = [
  "midjourney",
  "flux",
  "stable-diffusion",
  "chatgpt-image",
  "jimeng",
  "doubao",
  "krea2",
  "z-image",
  "kling",
  "veo",
  "runway",
  "jimeng-video",
  "doubao-video",
  "chatgpt",
  "claude",
  "gemini",
  "kimi",
  "deepseek",
  "doubao-text",
];
