"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Moon, Sun, Search, Command } from "lucide-react";
import { useTheme } from "@/contexts/theme-context";
import { useState, useEffect } from "react";
import { SearchModal } from "./search-modal";

interface HeaderProps {
  title?: string;
}

export function Header({ title }: HeaderProps) {
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const navItems = [
    { href: "/", label: "Links" },
    { href: "/saved", label: "Saved" },
    { href: "/prompts", label: "Prompts" },
  ];

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setIsSearchOpen((prev) => !prev);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <>
      <header className="sticky top-0 z-40 bg-background/80 backdrop-blur-md border-b border-foreground/5">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          {/* Row 1: Logo + Nav + Theme */}
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Left: Logo */}
            <Link href="/" className="text-lg md:text-xl font-bold tracking-tight text-foreground shrink-0">
              {title || "Director"}
            </Link>

            {/* Center: Navigation Pills (Desktop) */}
            <nav className="hidden md:flex items-center bg-foreground/5 rounded-xl p-1">
              {navItems.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`px-4 py-1.5 text-xs font-medium uppercase tracking-wide rounded-lg transition-colors ${
                      isActive
                        ? "bg-foreground text-background"
                        : "text-foreground/60 hover:text-foreground"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            {/* Right: Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="flex items-center justify-center w-8 h-8 rounded-lg hover:bg-foreground/5 transition-colors text-foreground/60 hover:text-foreground shrink-0"
              aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
            >
              {theme === "light" ? (
                <Moon className="w-4 h-4" />
              ) : (
                <Sun className="w-4 h-4" />
              )}
            </button>
          </div>

          {/* Mobile Navigation */}
          <div className="md:hidden h-10 flex items-center">
            <nav className="flex items-center gap-1 overflow-x-auto scrollbar-hide">
              {navItems.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`px-3 py-1.5 text-xs font-medium uppercase tracking-wide rounded-lg whitespace-nowrap transition-colors ${
                      isActive
                        ? "bg-foreground text-background"
                        : "bg-foreground/5 text-foreground/60"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* Row 2: Search Bar - Centered */}
          <div className="flex justify-center pb-4">
            <button
              onClick={() => setIsSearchOpen(true)}
              className="flex items-center gap-3 w-full max-w-md h-10 px-4 rounded-xl bg-foreground/5 hover:bg-foreground/10 transition-colors text-foreground/50 hover:text-foreground/70"
            >
              <Search className="w-4 h-4 shrink-0" />
              <span className="flex-1 text-left text-sm">Search links and prompts...</span>
              <kbd className="hidden sm:flex items-center gap-1 px-2 py-1 text-xs bg-foreground/10 rounded text-foreground/40">
                <Command className="w-3 h-3" />K
              </kbd>
            </button>
          </div>
        </div>
      </header>

      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
      />
    </>
  );
}
