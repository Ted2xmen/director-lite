"use client";

import { useState, useMemo } from "react";
import { SwissGrid, SwissGridItem } from "@/components/layout/swiss-grid";
import { PromptCard } from "@/components/prompt-card";
import { PromptForm } from "@/components/prompt-form";
import { PageLayout } from "@/components/page-layout";
import { CategoryFilter } from "@/components/category-filter";
import { usePrompts } from "@/hooks/use-prompts";
import { Prompt, DEFAULT_PROMPT_CATEGORIES } from "@/types";
import { Plus, RefreshCw } from "lucide-react";

export default function PromptsPage() {
  const { prompts, isLoaded, isLoading, addPrompt, updatePrompt, deletePrompt, refetch } =
    usePrompts();
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingPrompt, setEditingPrompt] = useState<Prompt | null>(null);
  const [filterCategory, setFilterCategory] = useState<string>("all");

  // Count prompts per category
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    prompts.forEach((prompt) => {
      counts[prompt.category] = (counts[prompt.category] || 0) + 1;
    });
    return counts;
  }, [prompts]);

  // Filter prompts
  const filteredPrompts = useMemo(() => {
    if (filterCategory === "all") return prompts;
    return prompts.filter((p) => p.category === filterCategory);
  }, [prompts, filterCategory]);

  // Group by category
  const promptsByCategory = useMemo(() => {
    return DEFAULT_PROMPT_CATEGORIES.map((category) => ({
      category,
      prompts: filteredPrompts.filter((p) => p.category === category.id),
    })).filter(({ prompts }) => prompts.length > 0);
  }, [filteredPrompts]);

  const handleSave = async (data: { title: string; content: string; category: string }) => {
    try {
      if (editingPrompt) {
        await updatePrompt(editingPrompt.id, data);
      } else {
        await addPrompt(data);
      }
      setEditingPrompt(null);
    } catch (error) {
      console.error("Error saving prompt:", error);
    }
  };

  const handleEdit = (prompt: Prompt) => {
    setEditingPrompt(prompt);
    setIsFormOpen(true);
  };

  const handleDelete = async (id: string) => {
    try {
      await deletePrompt(id);
    } catch (error) {
      console.error("Error deleting prompt:", error);
    }
  };

  const handleCloseForm = () => {
    setIsFormOpen(false);
    setEditingPrompt(null);
  };

  return (
    <PageLayout>
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold uppercase tracking-tight text-foreground mb-1">
            Prompts
          </h1>
          <div className="flex items-center gap-3">
            <p className="text-xs md:text-sm uppercase tracking-wide text-foreground/50">
              {isLoaded ? `${prompts.length} ${prompts.length === 1 ? "prompt" : "prompts"} saved` : "Loading..."}
            </p>
            <button
              onClick={refetch}
              disabled={isLoading}
              className="flex items-center gap-1 text-xs uppercase tracking-wide text-foreground/40 hover:text-foreground transition-colors disabled:opacity-50"
            >
              <RefreshCw className={`w-3 h-3 ${isLoading ? "animate-spin" : ""}`} />
            </button>
          </div>
        </div>
        <button
          onClick={() => setIsFormOpen(true)}
          disabled={isLoading}
          className="flex items-center gap-2 px-4 py-2 bg-foreground text-background rounded-lg text-xs uppercase tracking-wide font-medium hover:bg-foreground/90 transition-colors disabled:opacity-50"
        >
          <Plus className="w-4 h-4" />
          New Prompt
        </button>
      </div>

      {/* Category Filter - always rendered */}
      <CategoryFilter
        categories={DEFAULT_PROMPT_CATEGORIES}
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
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="h-32 bg-foreground/5 rounded"></div>
                <div className="h-32 bg-foreground/5 rounded"></div>
              </div>
            </div>
          </div>
        ) : prompts.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-[300px]">
            <p className="text-foreground/50 mb-2">
              No prompts yet. Each prompt is saved as a markdown file.
            </p>
            <p className="text-foreground/40 text-sm mb-6">
              Files are stored in <code className="bg-foreground/5 px-2 py-1 rounded">content/prompts/</code>
            </p>
            <button
              onClick={() => setIsFormOpen(true)}
              className="inline-flex items-center gap-2 px-6 py-3 bg-foreground text-background rounded-lg text-sm uppercase tracking-wide font-medium hover:bg-foreground/90 transition-colors"
            >
              <Plus className="w-4 h-4" />
              Create First Prompt
            </button>
          </div>
        ) : filteredPrompts.length === 0 ? (
          <div className="flex items-center justify-center h-[300px]">
            <p className="text-foreground/50">No prompts in this category.</p>
          </div>
        ) : (
          <div className="space-y-12 md:space-y-16">
            {promptsByCategory.map(({ category, prompts: categoryPrompts }) => (
              <section key={category.id}>
                <div className="mb-4 md:mb-6">
                  <h2 className="text-lg md:text-xl font-bold uppercase tracking-tight text-foreground">
                    {category.name}
                  </h2>
                </div>
                <SwissGrid columns={2}>
                  {categoryPrompts.map((prompt) => (
                    <SwissGridItem key={prompt.id}>
                      <PromptCard
                        prompt={prompt}
                        onDelete={handleDelete}
                        onEdit={handleEdit}
                      />
                    </SwissGridItem>
                  ))}
                </SwissGrid>
              </section>
            ))}
          </div>
        )}
      </div>

      <PromptForm
        isOpen={isFormOpen}
        onClose={handleCloseForm}
        onSave={handleSave}
        editingPrompt={editingPrompt}
      />
    </PageLayout>
  );
}
