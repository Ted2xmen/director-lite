"use client";

import { Prompt, DEFAULT_PROMPT_CATEGORIES } from "@/types";
import { Trash2, Pencil } from "lucide-react";
import { ConfirmAction, CopyButton } from "./ui";

interface PromptCardProps {
  prompt: Prompt;
  onDelete: (id: string) => void;
  onEdit: (prompt: Prompt) => void;
}

export function PromptCard({ prompt, onDelete, onEdit }: PromptCardProps) {
  const categoryName =
    DEFAULT_PROMPT_CATEGORIES.find((c) => c.id === prompt.category)?.name ||
    prompt.category;

  return (
    <div className="group relative flex flex-col h-full">
      <div className="flex-1">
        <div className="flex items-start justify-between gap-2 md:gap-4 mb-2">
          <h3 className="text-base md:text-lg font-bold uppercase tracking-tight text-foreground flex-1">
            {prompt.title}
          </h3>
          <div className="flex items-center gap-1">
            <button
              onClick={() => onEdit(prompt)}
              className="flex-shrink-0 p-1 hover:bg-foreground/5 transition-colors"
              aria-label="Edit prompt"
            >
              <Pencil className="w-4 h-4 text-foreground/40 hover:text-foreground transition-colors" />
            </button>
            <ConfirmAction onConfirm={() => onDelete(prompt.id)}>
              <button
                className="flex-shrink-0 p-1 hover:bg-foreground/5 transition-colors"
                aria-label="Delete prompt"
              >
                <Trash2 className="w-4 h-4 text-foreground/40 hover:text-primary transition-colors" />
              </button>
            </ConfirmAction>
          </div>
        </div>

        <div className="relative mb-3">
          <div className="bg-foreground/5 border border-foreground/10 rounded-lg p-3 pr-12 min-h-[80px] max-h-[200px] overflow-y-auto">
            <p className="text-sm text-foreground/80 whitespace-pre-wrap break-words font-mono">
              {prompt.content}
            </p>
          </div>
          <CopyButton text={prompt.content} className="absolute top-2 right-2" />
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs uppercase tracking-wide text-foreground/50">
            {categoryName}
          </span>
        </div>
      </div>
    </div>
  );
}
