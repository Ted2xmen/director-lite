"use client";

import { useState, useMemo } from "react";
import { SwissGrid, SwissGridItem } from "@/components/layout/swiss-grid";
import { ToolCard } from "@/components/tool-card";
import { PageLayout } from "@/components/page-layout";
import { CategoryFilter } from "@/components/category-filter";
import { useTools } from "@/hooks/use-tools";
import { config as appConfig } from "@/config";

export default function Home() {
  const { tools, categories, isLoaded } = useTools();
  const [filterCategory, setFilterCategory] = useState<string>("all");

  // Count tools per category
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    tools.forEach((tool) => {
      counts[tool.category] = (counts[tool.category] || 0) + 1;
    });
    return counts;
  }, [tools]);

  // Filter tools
  const filteredTools = useMemo(() => {
    if (filterCategory === "all") return tools;
    return tools.filter((tool) => tool.category === filterCategory);
  }, [tools, filterCategory]);

  // Group tools by category
  const toolsByCategory = useMemo(() => {
    return categories
      .map((category) => ({
        category,
        tools: filteredTools.filter((tool) => tool.category === category.id),
      }))
      .filter(({ tools }) => tools.length > 0)
      .sort((a, b) => {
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
    <PageLayout showFooter>
      {/* Hero */}
      <div className="mb-10 md:mb-14">
        <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-foreground mb-3">
          {appConfig.site.title}
        </h1>
        <p className="text-base md:text-lg text-foreground/60 max-w-xl">
          {appConfig.site.subtitle}
        </p>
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
        ) : filteredTools.length === 0 ? (
          <div className="flex items-center justify-center h-[300px]">
            <p className="text-foreground/50">No links in this category.</p>
          </div>
        ) : (
          toolsByCategory.map(({ category, tools: categoryTools }) => (
            <section key={category.id} className="mb-12 md:mb-16">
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
                {categoryTools.map((tool) => (
                  <SwissGridItem key={tool.id}>
                    <ToolCard tool={tool} />
                  </SwissGridItem>
                ))}
              </SwissGrid>
            </section>
          ))
        )}
      </div>
    </PageLayout>
  );
}
