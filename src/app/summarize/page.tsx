"use client";

import { useCompletion } from "@ai-sdk/react";
import { useState } from "react";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ResultDisplay } from "@/components/shared/result-display";
import { Loader2, FileText, Play } from "lucide-react";
import { cn } from "@/lib/utils";

export default function SummarizePage() {
  const [format, setFormat] = useState("paragraph");

  const { completion, input, handleInputChange, handleSubmit, isLoading, stop, setCompletion, setInput, error } =
    useCompletion({
      api: "/api/summarize",
      body: { format },
    });

  const handleClear = () => {
    setCompletion("");
    setInput("");
  };

  const charCount = input.length;
  const isOverLimit = charCount > 10000;
  const charRatio = Math.min(charCount / 10000, 1);

  return (
    <div>
      <div className="mb-8">
        <div className="mb-2 flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-md bg-tool-summarize/10">
            <FileText className="h-4 w-4 text-tool-summarize" />
          </div>
          <h1 className="font-serif text-2xl font-bold tracking-tight">
            文章要約
          </h1>
        </div>
        <p className="text-sm text-muted-foreground">
          長い文章の要点を、AIが的確に抽出して凝縮します
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_1.2fr]">
        <div className="rounded-lg border bg-card p-5">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="text" className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                要約したい文章
              </Label>
              <Textarea
                id="text"
                placeholder="要約したい文章を入力してください..."
                rows={12}
                value={input}
                onChange={handleInputChange}
                required
              />
              <div className="flex items-center justify-between">
                <p className={cn("text-xs", isOverLimit ? "text-destructive font-medium" : "text-muted-foreground")}>
                  {charCount.toLocaleString()} / 10,000
                </p>
                <div className="h-1 w-24 overflow-hidden rounded-full bg-muted">
                  <div
                    className={cn(
                      "h-full rounded-full transition-all duration-300",
                      isOverLimit ? "bg-destructive" : "bg-tool-summarize"
                    )}
                    style={{ width: `${charRatio * 100}%` }}
                  />
                </div>
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="format" className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                出力形式
              </Label>
              <Select value={format} onValueChange={(v) => v && setFormat(v)}>
                <SelectTrigger id="format">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="paragraph">段落形式</SelectItem>
                  <SelectItem value="bullets">箇条書き</SelectItem>
                  <SelectItem value="headline">見出し＋要点</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <button
              type="submit"
              disabled={isLoading || !input.trim() || isOverLimit}
              className={cn(
                "flex h-12 w-full items-center justify-center gap-2 rounded-lg text-base font-semibold text-white transition-all",
                "bg-[oklch(0.50_0.18_265)] hover:bg-[oklch(0.45_0.18_265)] active:translate-y-px",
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
          title="要約結果"
          completion={completion}
          isLoading={isLoading}
          onClear={handleClear}
          onStop={stop}
          accentClass="text-tool-summarize"
        />
      </div>
    </div>
  );
}
