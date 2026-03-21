"use client";

import Link from "next/link";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { PenLine, Mail, FileText, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

const toolConfig = {
  PenLine: {
    icon: PenLine,
    colorClass: "text-tool-blog",
    bgClass: "bg-tool-blog/10",
    borderClass: "border-t-tool-blog",
  },
  Mail: {
    icon: Mail,
    colorClass: "text-tool-email",
    bgClass: "bg-tool-email/10",
    borderClass: "border-t-tool-email",
  },
  FileText: {
    icon: FileText,
    colorClass: "text-tool-summarize",
    bgClass: "bg-tool-summarize/10",
    borderClass: "border-t-tool-summarize",
  },
} as const;

export type IconName = keyof typeof toolConfig;

interface ToolCardProps {
  href: string;
  title: string;
  description: string;
  icon: IconName;
  features: string[];
  index: number;
}

export function ToolCard({
  href,
  title,
  description,
  icon,
  features,
  index,
}: ToolCardProps) {
  const config = toolConfig[icon];
  const Icon = config.icon;

  return (
    <Link href={href} className="group block">
      <Card
        className={cn(
          "relative flex h-full flex-col border-t-2 transition-all duration-300",
          "hover:-translate-y-1 hover:shadow-lg hover:shadow-foreground/5",
          "animate-slide-up",
          config.borderClass
        )}
        style={{ animationDelay: `${index * 120}ms` }}
      >
        <CardHeader className="space-y-3 pb-4">
          <div
            className={cn(
              "flex h-11 w-11 items-center justify-center rounded-lg",
              config.bgClass
            )}
          >
            <Icon className={cn("h-5 w-5", config.colorClass)} />
          </div>
          <div>
            <CardTitle className="font-serif text-xl tracking-tight">
              {title}
            </CardTitle>
            <CardDescription className="mt-1.5 leading-relaxed">
              {description}
            </CardDescription>
          </div>
        </CardHeader>
        <CardContent className="flex flex-1 flex-col justify-between gap-5 pt-0">
          <ul className="space-y-1.5 text-sm text-muted-foreground">
            {features.map((feature) => (
              <li key={feature} className="flex items-start gap-2">
                <span className={cn("mt-1.5 h-1 w-1 shrink-0 rounded-full", config.bgClass.replace("/10", ""))} />
                {feature}
              </li>
            ))}
          </ul>
          <div
            className={cn(
              "flex items-center gap-1.5 text-sm font-medium transition-all",
              config.colorClass,
              "group-hover:gap-2.5"
            )}
          >
            使ってみる
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
