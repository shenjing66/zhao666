import Workspace from "@/components/Workspace";

export default function Home() {
  return (
    <div className="mx-auto w-full max-w-5xl px-4">
      {/* Hero：紧凑，不占满首屏 */}
      <section className="py-10 text-center sm:py-12">
        <h1 className="mx-auto max-w-2xl text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
          把你的想法，变成{" "}
          <span className="text-brand-gradient">AI 听得懂的语言</span>
        </h1>
        <p className="mx-auto mt-3 max-w-xl text-pretty text-base text-muted-foreground sm:text-lg">
          输入零散想法，AI 自动理解、补全并优化成可以直接使用的 Prompt。
        </p>
      </section>

      {/* 核心工作台 */}
      <Workspace />
    </div>
  );
}
