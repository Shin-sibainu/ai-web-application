import { ToolCard } from "@/components/dashboard/tool-card";

export default function Home() {
  return (
    <div>
      <section className="mb-14 pt-4 sm:pt-8">
        <p className="mb-3 text-sm font-medium tracking-widest text-muted-foreground uppercase">
          AI Writing Assistant
        </p>
        <h1 className="font-serif text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
          言葉を、
          <br className="sm:hidden" />
          もっと自由に。
        </h1>
        <p className="mt-4 max-w-lg text-base leading-relaxed text-muted-foreground sm:text-lg">
          AIの力で文章作成を加速。
          <br className="hidden sm:block" />
          ブログ、メール、要約 — あなたの書く時間を解放します。
        </p>
        <div className="mt-6 h-px w-16 bg-foreground/20" />
      </section>

      <section>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <ToolCard
            href="/blog"
            title="ブログ記事生成"
            description="テーマを入力するだけで、構成の整った記事を自動生成"
            icon="PenLine"
            index={0}
            features={[
              "マークダウン形式で出力",
              "4種のトーンを選択可能",
              "記事の長さを3段階で調整",
            ]}
          />
          <ToolCard
            href="/email"
            title="メール作成"
            description="要点を伝えるだけで、丁寧なビジネスメールに変換"
            icon="Mail"
            index={1}
            features={[
              "目的と要点から本文を生成",
              "丁寧さレベルを4段階で調整",
              "件名から結びまで一括作成",
            ]}
          />
          <ToolCard
            href="/summarize"
            title="文章要約"
            description="長い文章の要点を、AIが的確に抽出して凝縮"
            icon="FileText"
            index={2}
            features={[
              "最大10,000文字に対応",
              "3つの出力形式を選択",
              "重要ポイントを漏らさず抽出",
            ]}
          />
        </div>
      </section>
    </div>
  );
}
