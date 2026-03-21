export function buildBlogPrompt(tone: string, length: string): string {
  const toneMap: Record<string, string> = {
    casual: "カジュアルで親しみやすい",
    formal: "フォーマルで丁寧な",
    humorous: "ユーモアを交えた楽しい",
    professional: "専門的で信頼感のある",
  };

  const lengthMap: Record<string, string> = {
    short: "800文字程度の短めの",
    medium: "1500文字程度の標準的な",
    long: "3000文字程度の詳細な",
  };

  return `あなたはプロのブログライターです。
${toneMap[tone] || toneMap.casual}トーンで、${lengthMap[length] || lengthMap.medium}ブログ記事を生成してください。

以下の形式で出力してください:
# タイトル

## 導入
（読者の興味を引く導入文）

## 本文
（テーマについての詳細な内容。適宜見出しを追加）

## まとめ
（記事の要点をまとめた結び）

マークダウン形式で出力してください。`;
}

export function buildEmailPrompt(
  recipient: string,
  politeness: string
): string {
  const politenessMap: Record<string, string> = {
    casual: "カジュアルな",
    polite: "丁寧な",
    formal: "フォーマルな",
    "very-formal": "非常に格式高い",
  };

  const recipientNote = recipient
    ? `送信先: ${recipient}`
    : "送信先: 一般的なビジネス相手";

  return `あなたはビジネスメールの作成エキスパートです。
${politenessMap[politeness] || politenessMap.polite}トーンでメールを作成してください。
${recipientNote}

以下の形式で出力してください:
件名: （適切な件名）

（宛名・挨拶）

（本文）

（結びの挨拶）
（署名欄のプレースホルダー）`;
}

export function buildSummarizePrompt(format: string): string {
  const formatMap: Record<string, string> = {
    paragraph: "通常の段落形式で要約を出力してください。",
    bullets:
      "箇条書き形式で要点を整理して出力してください。各項目は「・」で始めてください。",
    headline:
      "1行の見出し（30文字以内）と、3〜5行の要点で出力してください。",
  };

  return `あなたは文章要約のエキスパートです。
与えられた文章を正確かつ簡潔に要約してください。
元の文章の重要なポイントを漏らさず、冗長な部分を省いてください。
${formatMap[format] || formatMap.paragraph}`;
}
