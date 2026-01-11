"use client";

import { useMemo, useState } from "react";
import { SwissGrid, SwissGridItem } from "@/components/layout/swiss-grid";
import { ToolCard } from "@/components/tool-card";
import { PageLayout } from "@/components/page-layout";
import { CategoryFilter } from "@/components/category-filter";
import { useBookmarks } from "@/hooks/use-bookmarks";
import { useTools } from "@/hooks/use-tools";
import { config as appConfig } from "@/config";
import { Tool, Category } from "@/types";
import Link from "next/link";
import { Trash2 } from "lucide-react";

export default function SavedPage() {
  const { bookmarkedIds, isLoaded: bookmarksLoaded, clearBookmarks } = useBookmarks();
  const { tools, categories, isLoaded: toolsLoaded } = useTools();
  const [showConfirm, setShowConfirm] = useState(false);
  const [filterCategory, setFilterCategory] = useState<string>("all");

  const isLoaded = bookmarksLoaded && toolsLoaded;

  const savedTools = useMemo(() => {
    if (!isLoaded) return [];
    return tools.filter((tool: Tool) => bookmarkedIds.includes(tool.id));
  }, [bookmarkedIds, isLoaded, tools]);

  // Count saved tools per category
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    savedTools.forEach((tool) => {
      counts[tool.category] = (counts[tool.category] || 0) + 1;
    });
    return counts;
  }, [savedTools]);

  // Filter saved tools
  const filteredTools = useMemo(() => {
    if (filterCategory === "all") return savedTools;
    return savedTools.filter((tool) => tool.category === filterCategory);
  }, [savedTools, filterCategory]);

  const savedToolsByCategory = useMemo(() => {
    return categories
      .map((category: Category) => ({
        category,
        tools: filteredTools.filter((tool: Tool) => tool.category === category.id),
      }))
      .filter(({ tools }: { tools: Tool[] }) => tools.length > 0)
      .sort((a: { category: Category }, b: { category: Category }) => {
        const order = appConfig.categoryOrder || [];
        const indexA = order.indexOf(a.category.id);
        const indexB = order.indexOf(b.category.id);

        if (indexA !== -1 && indexB !== -1) {
          return indexA - indexB;
        }
        if (indexA !== -1) return -1;
        if (indexB !== -1) return 1;
        return 0;
      });
  }, [categories, filteredTools]);

  return (
    <PageLayout>
      {/* Page Title */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold uppercase tracking-tight text-foreground mb-1">
            Saved
          </h1>
          <p className="text-xs md:text-sm uppercase tracking-wide text-foreground/50">
            {isLoaded ? `${savedTools.length} ${savedTools.length === 1 ? "link" : "links"} bookmarked` : "Loading..."}
          </p>
        </div>
        {isLoaded && savedTools.length > 0 && (
          <div>
            {showConfirm ? (
              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    clearBookmarks();
                    setShowConfirm(false);
                  }}
                  className="text-xs uppercase tracking-wide text-primary hover:underline font-medium"
                >
                  Confirm
                </button>
                <button
                  onClick={() => setShowConfirm(false)}
                  className="text-xs uppercase tracking-wide text-foreground/50 hover:text-foreground transition-colors"
                >
                  Cancel
                </button>
              </div>
            ) : (
              <button
                onClick={() => setShowConfirm(true)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs uppercase tracking-wide text-foreground/50 hover:text-foreground hover:bg-foreground/5 transition-colors"
              >
                <Trash2 className="w-3.5 h-3.5" />
                Clear all
              </button>
            )}
          </div>
        )}
      </div>

      {/* Category Filter - always rendered */}
      <CategoryFilter
        categories={categories}
        counts={categoryCounts}
        selected={filterCategory}
        onChange={setFilterCategory}
      />

      {/* Content */}
      <div className="min-h-[400px]">
        {!isLoaded ? (
          <div className="animate-pulse space-y-8">
            <div className="space-y-4">
              <div className="h-6 bg-foreground/5 rounded w-1/4"></div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="h-32 bg-foreground/5 rounded"></div>
                <div className="h-32 bg-foreground/5 rounded"></div>
                <div className="h-32 bg-foreground/5 rounded"></div>
              </div>
            </div>
          </div>
        ) : savedTools.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-[300px]">
            <p className="text-foreground/50 mb-4">
              No saved links yet. Start bookmarking from the Links page.
            </p>
            <Link
              href="/"
              className="text-sm uppercase tracking-wide text-primary hover:underline"
            >
              Browse Links →
            </Link>
          </div>
        ) : filteredTools.length === 0 ? (
          <div className="flex items-center justify-center h-[300px]">
            <p className="text-foreground/50">No saved links in this category.</p>
          </div>
        ) : (
          <div className="space-y-12 md:space-y-16">
            {savedToolsByCategory.map(
              ({ category, tools }: { category: Category; tools: Tool[] }) => (
                <section key={category.id}>
                  <div className="mb-4 md:mb-6">
                    <h2 className="text-lg md:text-xl font-bold uppercase tracking-tight text-foreground mb-1">
                      {category.name}
                    </h2>
                    {category.description && (
                      <p className="text-xs md:text-sm text-foreground/50">
                        {category.description}
                      </p>
                    )}
                  </div>
                  <SwissGrid columns={3}>
                    {tools.map((tool: Tool) => (
                      <SwissGridItem key={tool.id}>
                        <ToolCard tool={tool} />
                      </SwissGridItem>
                    ))}
                  </SwissGrid>
                </section>
              )
            )}
          </div>
        )}
      </div>
    </PageLayout>
  );
}
