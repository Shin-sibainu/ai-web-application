"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { PenLine, Mail, FileText, Feather } from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/blog", label: "ブログ記事", icon: PenLine },
  { href: "/email", label: "メール", icon: Mail },
  { href: "/summarize", label: "要約", icon: FileText },
];

export function Header() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="group flex items-center gap-2.5 transition-opacity hover:opacity-80"
        >
          <div className="flex h-8 w-8 items-center justify-center rounded-md bg-foreground">
            <Feather className="h-4 w-4 text-background" />
          </div>
          <span className="font-serif text-lg font-bold tracking-tight">
            筆 AI
          </span>
        </Link>

        <nav className="flex items-center gap-1 sm:gap-2">
          {navItems.map(({ href, label, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              data-active={pathname === href}
              className={cn(
                "nav-link-underline flex items-center gap-1.5 px-2 py-1.5 text-sm font-medium transition-colors sm:px-3",
                pathname === href
                  ? "text-foreground"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              <Icon className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">{label}</span>
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
