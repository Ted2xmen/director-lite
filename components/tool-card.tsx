"use client";

import { Tool } from "@/types";
import { useBookmarks } from "@/hooks/use-bookmarks";
import { Star } from "lucide-react";
import Link from "next/link";

interface ToolCardProps {
  tool: Tool;
}

export function ToolCard({ tool }: ToolCardProps) {
  const { toggleBookmark, isBookmarked } = useBookmarks();
  const bookmarked = isBookmarked(tool.id);

  return (
    <div className="group relative flex flex-col h-full">
      <div className="flex-1">
        <div className="flex items-start justify-between gap-2 md:gap-4 mb-2">
          <Link
            href={tool.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1"
          >
            <h3 className="text-base md:text-lg font-bold uppercase tracking-tight text-foreground hover:text-primary transition-colors">
              {tool.name}
            </h3>
          </Link>
          <button
            onClick={(e) => {
              e.preventDefault();
              toggleBookmark(tool.id);
            }}
            className="flex-shrink-0 p-1 hover:bg-foreground/5 transition-colors"
            aria-label={bookmarked ? "Remove bookmark" : "Add bookmark"}
          >
            <Star
              className={`w-4 h-4 md:w-5 md:h-5 transition-colors ${
                bookmarked
                  ? "fill-primary text-primary"
                  : "text-foreground/40 hover:text-primary"
              }`}
            />
          </button>
        </div>
        <p className="text-xs md:text-sm text-foreground/70 leading-relaxed mb-2 md:mb-3">
          {tool.description}
        </p>
        {tool.tags && tool.tags.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {tool.tags.map((tag) => (
              <span
                key={tag}
                className="text-xs uppercase tracking-wide text-foreground/50"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
      <Link
        href={tool.url}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-4 text-xs uppercase tracking-wider text-primary font-medium hover:underline"
      >
        Visit →
      </Link>
    </div>
  );
}

