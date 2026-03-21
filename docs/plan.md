# AI ライティングツール - 実装プラン

## 技術スタック

- Next.js 16 (App Router) + TypeScript + Tailwind CSS v4
- shadcn/ui (base-nova style, @base-ui/react)
- Vercel AI SDK v6 (`ai`, `@ai-sdk/react`, `@ai-sdk/google`)
- Gemini 2.5 Flash (無料枠)
- Noto Sans JP (next/font)

## 機能

1. **ダッシュボード** (`/`) - 3ツールカードのグリッド表示
2. **ブログ記事生成** (`/blog`) - テーマ + トーン + 長さ → マークダウン記事
3. **メール作成** (`/email`) - 要点 + 送信先 + 丁寧さ → ビジネスメール
4. **文章要約** (`/summarize`) - 文章(10,000字制限) + 出力形式 → 要約

## アーキテクチャ

- API Routes: `streamText` + `google('gemini-2.5-flash')` → `toTextStreamResponse()`
- Client: `useCompletion` フック（ストリーミング）
- 共通UI: 2カラム（入力/出力）、コピー/クリア/停止ボタン

## 実装状況

- [x] create-next-app + shadcn/ui + AI SDK インストール
- [x] Noto Sans JP フォント設定
- [x] 共通コンポーネント（Header, ResultDisplay, ToolCard）
- [x] システムプロンプト（lib/prompts.ts）
- [x] ブログ記事生成（API + ページ）
- [x] メール作成（API + ページ）
- [x] 文章要約（API + ページ）
- [x] ダッシュボード
- [x] ビルド成功確認
- [ ] APIキー設定（.env.local に GOOGLE_GENERATIVE_AI_API_KEY を設定）
- [ ] 動作確認（npm run dev）

## 注意事項

- Gemini無料枠: 10 RPM / 250 RPD
- `maxDuration = 60` で全API routeのタイムアウト防止
- APIキーはサーバーサイドのみ（クライアント非露出）
- shadcn/ui v4 は base-nova スタイルで `asChild` 非対応、`@base-ui/react` ベース
- AI SDK v6 は `toTextStreamResponse()` を使用（`toDataStreamResponse` は廃止）
