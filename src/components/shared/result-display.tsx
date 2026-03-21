"use client";

import { Button } from "@/components/ui/button";
import { Copy, Trash2, Square, Check } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

interface ResultDisplayProps {
  title: string;
  completion: string;
  isLoading: boolean;
  onClear: () => void;
  onStop: () => void;
  accentClass?: string;
}

export function ResultDisplay({
  title,
  completion,
  isLoading,
  onClear,
  onStop,
  accentClass = "text-foreground",
}: ResultDisplayProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (!completion) return;
    await navigator.clipboard.writeText(completion);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex h-full flex-col rounded-lg border bg-card">
      <div className="flex items-center justify-between border-b px-5 py-3">
        <h3 className={cn("font-serif text-base font-bold", accentClass)}>
          {title}
        </h3>
        <div className="flex gap-1">
          {isLoading && (
            <Button variant="ghost" size="icon-xs" onClick={onStop} title="停止">
              <Square className="h-3 w-3" />
            </Button>
          )}
          <Button
            variant="ghost"
            size="icon-xs"
            onClick={handleCopy}
            disabled={!completion}
            title="コピー"
          >
            {copied ? (
              <Check className="h-3 w-3 text-tool-email" />
            ) : (
              <Copy className="h-3 w-3" />
            )}
          </Button>
          <Button
            variant="ghost"
            size="icon-xs"
            onClick={onClear}
            disabled={!completion && !isLoading}
            title="クリア"
          >
            <Trash2 className="h-3 w-3" />
          </Button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-5 py-4">
        {completion ? (
          <div
            className={cn(
              "whitespace-pre-wrap text-sm leading-[1.8] tracking-wide",
              isLoading && "streaming-cursor"
            )}
          >
            {completion}
          </div>
        ) : (
          <div className="flex h-full min-h-[240px] flex-col items-center justify-center gap-2 text-center">
            {isLoading ? (
              <>
                <div className="flex gap-1">
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-muted-foreground/40 [animation-delay:0ms]" />
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-muted-foreground/40 [animation-delay:150ms]" />
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-muted-foreground/40 [animation-delay:300ms]" />
                </div>
                <p className="text-xs text-muted-foreground">生成中...</p>
              </>
            ) : (
              <p className="text-sm text-muted-foreground/60">
                結果がここに表示されます
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
