"use client";

import { useEffect, useState, useRef, useMemo, useCallback } from "react";
import { Search, X, ExternalLink, Copy, Check } from "lucide-react";
import Fuse from "fuse.js";
import { Tool, Prompt } from "@/types";
import Link from "next/link";

type SearchItem = 
  | { type: "link"; data: Tool }
  | { type: "prompt"; data: Prompt };

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchItem[]>([]);
  const [tools, setTools] = useState<Tool[]>([]);
  const [prompts, setPrompts] = useState<Prompt[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const fetchedRef = useRef(false);

  // Fetch data when modal opens
  const fetchData = useCallback(async () => {
    if (fetchedRef.current) return;
    fetchedRef.current = true;
    setIsLoading(true);

    try {
      const [toolsRes, promptsRes] = await Promise.all([
        fetch("/api/tools"),
        fetch("/api/prompts"),
      ]);

      if (toolsRes.ok) {
        const toolsData = await toolsRes.json();
        setTools(toolsData.tools || []);
      }

      if (promptsRes.ok) {
        const promptsData = await promptsRes.json();
        setPrompts(promptsData || []);
      }
    } catch (error) {
      console.error("Error fetching search data:", error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    if (isOpen) {
      fetchData();
      if (inputRef.current) {
        inputRef.current.focus();
      }
    }
  }, [isOpen, fetchData]);

  // Create combined search items
  const searchItems = useMemo(() => {
    const items: { item: SearchItem; searchText: string }[] = [];

    tools.forEach((tool) => {
      items.push({
        item: { type: "link", data: tool },
        searchText: `${tool.name} ${tool.description} ${tool.tags?.join(" ") || ""}`,
      });
    });

    prompts.forEach((prompt) => {
      items.push({
        item: { type: "prompt", data: prompt },
        searchText: `${prompt.title} ${prompt.content} ${prompt.category}`,
      });
    });

    return items;
  }, [tools, prompts]);

  // Fuse search instance
  const fuse = useMemo(
    () =>
      new Fuse(searchItems, {
        keys: ["searchText"],
        threshold: 0.3,
        includeScore: true,
      }),
    [searchItems]
  );

  // Search effect
  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      return;
    }

    const searchResults = fuse.search(query);
    setResults(searchResults.map((result) => result.item.item));
  }, [query, fuse]);

  // Escape key handler
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  // Lock body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  // Reset state when modal closes
  useEffect(() => {
    if (!isOpen) {
      setQuery("");
      setResults([]);
    }
  }, [isOpen]);

  const handleCopyPrompt = async (prompt: Prompt) => {
    try {
      await navigator.clipboard.writeText(prompt.content);
      setCopiedId(prompt.id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch (error) {
      console.error("Failed to copy:", error);
    }
  };

  if (!isOpen) return null;

  const linkResults = results.filter((r): r is { type: "link"; data: Tool } => r.type === "link");
  const promptResults = results.filter((r): r is { type: "prompt"; data: Prompt } => r.type === "prompt");

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-[10vh] md:pt-[15vh] px-2 md:px-4 bg-background/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-background border border-foreground/10 rounded-xl shadow-lg max-h-[80vh] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input */}
        <div className="border-b border-foreground/10 p-3 md:p-4">
          <div className="flex items-center gap-2 md:gap-3">
            <Search className="w-4 h-4 md:w-5 md:h-5 text-foreground/40 flex-shrink-0" />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search links and prompts..."
              className="flex-1 bg-transparent outline-none text-foreground placeholder:text-foreground/40 text-sm md:text-base"
            />
            <button
              onClick={onClose}
              className="p-1.5 hover:bg-foreground/5 rounded-lg transition-colors flex-shrink-0"
              aria-label="Close search"
            >
              <X className="w-4 h-4 md:w-5 md:h-5 text-foreground/40" />
            </button>
          </div>
        </div>

        {/* Results */}
        <div className="flex-1 overflow-y-auto">
          {isLoading ? (
            <div className="p-8 text-center text-foreground/50">
              Loading...
            </div>
          ) : results.length === 0 && query.trim() ? (
            <div className="p-8 text-center text-foreground/50">
              No results found for "{query}"
            </div>
          ) : results.length === 0 ? (
            <div className="p-8 text-center text-foreground/50">
              Search across {tools.length} links and {prompts.length} prompts
            </div>
          ) : (
            <div>
              {/* Links Section */}
              {linkResults.length > 0 && (
                <div>
                  <div className="px-4 py-2 bg-foreground/5 text-xs uppercase tracking-wide text-foreground/50 font-medium flex items-center gap-2">
                    <ExternalLink className="w-3 h-3" />
                    Links ({linkResults.length})
                  </div>
                  <div className="divide-y divide-foreground/5">
                    {linkResults.map(({ data: tool }) => (
                      <Link
                        key={tool.id}
                        href={tool.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block p-4 hover:bg-foreground/5 transition-colors"
                        onClick={onClose}
                      >
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex-1 min-w-0">
                            <h3 className="text-sm font-bold uppercase text-foreground mb-1 truncate">
                              {tool.name}
                            </h3>
                            <p className="text-xs text-foreground/70 line-clamp-2">
                              {tool.description}
                            </p>
                          </div>
                          <span className="text-xs uppercase text-primary flex-shrink-0">
                            {tool.category}
                          </span>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {/* Prompts Section */}
              {promptResults.length > 0 && (
                <div>
                  <div className="px-4 py-2 bg-foreground/5 text-xs uppercase tracking-wide text-foreground/50 font-medium flex items-center gap-2">
                    <Copy className="w-3 h-3" />
                    Prompts ({promptResults.length})
                  </div>
                  <div className="divide-y divide-foreground/5">
                    {promptResults.map(({ data: prompt }) => (
                      <div
                        key={prompt.id}
                        className="p-4 hover:bg-foreground/5 transition-colors cursor-pointer"
                        onClick={() => handleCopyPrompt(prompt)}
                      >
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex-1 min-w-0">
                            <h3 className="text-sm font-bold uppercase text-foreground mb-1 truncate">
                              {prompt.title}
                            </h3>
                            <p className="text-xs text-foreground/70 line-clamp-2">
                              {prompt.content}
                            </p>
                          </div>
                          <div className="flex items-center gap-2 flex-shrink-0">
                            <span className="text-xs uppercase text-primary">
                              {prompt.category}
                            </span>
                            {copiedId === prompt.id ? (
                              <Check className="w-4 h-4 text-green-500" />
                            ) : (
                              <Copy className="w-4 h-4 text-foreground/40" />
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="border-t border-foreground/10 p-3 text-xs text-foreground/40 text-center flex items-center justify-center gap-4">
          <span>
            <kbd className="px-2 py-0.5 bg-foreground/5 border border-foreground/10 rounded-md">Esc</kbd> to close
          </span>
          <span className="text-foreground/20">•</span>
          <span>Click prompt to copy</span>
        </div>
      </div>
    </div>
  );
}
