"use client";

import { useCompletion } from "@ai-sdk/react";
import { useState } from "react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ResultDisplay } from "@/components/shared/result-display";
import { Loader2, Mail, Play } from "lucide-react";
import { cn } from "@/lib/utils";

export default function EmailPage() {
  const [recipient, setRecipient] = useState("");
  const [politeness, setPoliteness] = useState("polite");

  const { completion, input, handleInputChange, handleSubmit, isLoading, stop, setCompletion, setInput, error } =
    useCompletion({
      api: "/api/email",
      body: { recipient, politeness },
    });

  const handleClear = () => {
    setCompletion("");
    setInput("");
    setRecipient("");
    setPoliteness("polite");
  };

  return (
    <div>
      <div className="mb-8">
        <div className="mb-2 flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-md bg-tool-email/10">
            <Mail className="h-4 w-4 text-tool-email" />
          </div>
          <h1 className="font-serif text-2xl font-bold tracking-tight">
            メール作成
          </h1>
        </div>
        <p className="text-sm text-muted-foreground">
          要点を入力して、丁寧なビジネスメールを生成します
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_1.2fr]">
        <div className="rounded-lg border bg-card p-5">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="points" className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                目的・要点
              </Label>
              <Textarea
                id="points"
                placeholder="例: 来週の会議の日程変更をお願いしたい。火曜から木曜に変更希望。"
                rows={5}
                value={input}
                onChange={handleInputChange}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="recipient" className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                送信先（任意）
              </Label>
              <Input
                id="recipient"
                placeholder="例: 田中部長、取引先の鈴木様"
                value={recipient}
                onChange={(e) => setRecipient(e.target.value)}
                className="h-10"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="politeness" className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                丁寧さ
              </Label>
              <Select value={politeness} onValueChange={(v) => v && setPoliteness(v)}>
                <SelectTrigger id="politeness">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="casual">カジュアル</SelectItem>
                  <SelectItem value="polite">丁寧</SelectItem>
                  <SelectItem value="formal">フォーマル</SelectItem>
                  <SelectItem value="very-formal">非常にフォーマル</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <button
              type="submit"
              disabled={isLoading || !input.trim()}
              className={cn(
                "flex h-12 w-full items-center justify-center gap-2 rounded-lg text-base font-semibold text-white transition-all",
                "bg-[oklch(0.60_0.13_175)] hover:bg-[oklch(0.55_0.13_175)] active:translate-y-px",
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
          title="作成結果"
          completion={completion}
          isLoading={isLoading}
          onClear={handleClear}
          onStop={stop}
          accentClass="text-tool-email"
        />
      </div>
    </div>
  );
}
