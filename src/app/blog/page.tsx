"use client";

import { useCompletion } from "@ai-sdk/react";
import { useState } from "react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ResultDisplay } from "@/components/shared/result-display";
import { Loader2, PenLine, Play } from "lucide-react";
import { cn } from "@/lib/utils";

export default function BlogPage() {
  const [tone, setTone] = useState("casual");
  const [length, setLength] = useState("medium");

  const { completion, input, handleInputChange, handleSubmit, isLoading, stop, setCompletion, setInput, error } =
    useCompletion({
      api: "/api/blog",
      body: { tone, length },
    });

  const handleClear = () => {
    setCompletion("");
    setInput("");
  };

  return (
    <div>
      <div className="mb-8">
        <div className="mb-2 flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-md bg-tool-blog/10">
            <PenLine className="h-4 w-4 text-tool-blog" />
          </div>
          <h1 className="font-serif text-2xl font-bold tracking-tight">
            ブログ記事生成
          </h1>
        </div>
        <p className="text-sm text-muted-foreground">
          テーマを入力して、構成の整ったブログ記事を生成します
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_1.2fr]">
        <div className="rounded-lg border bg-card p-5">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="theme" className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                テーマ
              </Label>
              <Input
                id="theme"
                placeholder="例: リモートワークの効率化テクニック"
                value={input}
                onChange={handleInputChange}
                required
                className="h-10"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="tone" className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  トーン
                </Label>
                <Select value={tone} onValueChange={(v) => v && setTone(v)}>
                  <SelectTrigger id="tone">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="casual">カジュアル</SelectItem>
                    <SelectItem value="formal">フォーマル</SelectItem>
                    <SelectItem value="humorous">ユーモラス</SelectItem>
                    <SelectItem value="professional">プロフェッショナル</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="length" className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  長さ
                </Label>
                <Select value={length} onValueChange={(v) => v && setLength(v)}>
                  <SelectTrigger id="length">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="short">短め</SelectItem>
                    <SelectItem value="medium">標準</SelectItem>
                    <SelectItem value="long">長め</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <button
              type="submit"
              disabled={isLoading || !input.trim()}
              className={cn(
                "flex h-12 w-full items-center justify-center gap-2 rounded-lg text-base font-semibold text-white transition-all",
                "bg-[oklch(0.55_0.17_38)] hover:bg-[oklch(0.50_0.17_38)] active:translate-y-px",
                "disabled:opacity-50 disabled:pointer-events-none"
              )}
            >
              {isLoading ? (
                <Loader2 className="h-5 w-5 animate-spin" />
              ) : (
                <Play className="h-5 w-5" />
              )}
              {isLoading ? "生成中..." : "実行"}
            </button>
            {error && (
              <p className="text-xs text-destructive">
                エラーが発生しました。APIキーを確認してください。
              </p>
            )}
          </form>
        </div>

        <ResultDisplay
          title="生成結果"
          completion={completion}
          isLoading={isLoading}
          onClear={handleClear}
          onStop={stop}
          accentClass="text-tool-blog"
        />
      </div>
    </div>
  );
}
